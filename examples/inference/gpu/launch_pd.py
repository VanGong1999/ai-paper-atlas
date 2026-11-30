#!/usr/bin/env python3
"""Own-process-only launcher for optional two-GPU vLLM 0.8.5 PD teaching.

Versioned mechanism reference:
https://github.com/vllm-project/vllm/blob/v0.8.5/examples/online_serving/disaggregated_prefill.sh
"""
import argparse
import os
from pathlib import Path
import signal
import subprocess
import sys
import time
import urllib.request

MODEL = 'Qwen/Qwen3-0.6B'
REVISION = 'c1899de289a04d12100db370d81485cdf75e47ca'


def child_environments(parent):
    visible = parent.get('CUDA_VISIBLE_DEVICES')
    devices = ['0', '1'] if visible is None else [device.strip() for device in visible.split(',') if device.strip()]
    if len(devices) < 2 or len(set(devices)) != len(devices) or '-1' in devices:
        raise ValueError('P/D teaching requires at least two distinct visible GPUs; preserve their ordinal or UUID allocation.')
    return [{**parent, 'CUDA_VISIBLE_DEVICES': device, 'VLLM_USE_V1': '0', 'VLLM_HOST_IP': '127.0.0.1'} for device in devices[:2]]


def stop_children(children):
    for child in children:
        try:
            # Workers can outlive an exited parent; the owned process group is the cleanup boundary.
            os.killpg(child.pid, signal.SIGTERM)
        except ProcessLookupError:
            pass
    for child in children:
        try:
            child.wait(timeout=10)
        except subprocess.TimeoutExpired:
            try:
                os.killpg(child.pid, signal.SIGKILL)
            except ProcessLookupError:
                pass
            child.wait()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--model', default=MODEL)
    parser.add_argument('--revision', default=REVISION)
    parser.add_argument('--logs', type=Path, default=Path('pd-logs'))
    args = parser.parse_args()
    try:
        environments = child_environments(os.environ)
    except ValueError as error:
        parser.error(str(error))
    args.logs.mkdir(exist_ok=True)
    children, handles = [], []
    try:
        for env, (port, role, rank) in zip(environments, [('8100','kv_producer',0),('8200','kv_consumer',1)]):
            config = '{"kv_connector":"PyNcclConnector","kv_role":"%s","kv_rank":%d,"kv_parallel_size":2}' % (role, rank)
            command = ['vllm','serve',args.model,'--revision',args.revision,'--tokenizer-revision',args.revision,
                       '--dtype','float16','--port',port,'--host','127.0.0.1','--max-model-len','2048',
                       '--gpu-memory-utilization','0.8','--enforce-eager','--kv-transfer-config',config]
            log = (args.logs / f'{role}.log').open('w')
            handles.append(log)
            children.append(subprocess.Popen(command, env=env, stdout=log, stderr=subprocess.STDOUT, start_new_session=True))
        deadline = time.monotonic() + 600
        waiting = {'8100','8200'}
        while waiting:
            if any(child.poll() is not None for child in children):
                raise RuntimeError(f'An engine exited. Read {args.logs} for the version-specific cause.')
            if time.monotonic() > deadline:
                raise TimeoutError(f'Engine readiness timeout. Read {args.logs}.')
            for port in list(waiting):
                try:
                    with urllib.request.urlopen(f'http://127.0.0.1:{port}/health', timeout=1) as response:
                        if response.status == 200:
                            waiting.remove(port)
                except OSError:
                    pass
            if waiting:
                time.sleep(1)
        children.append(subprocess.Popen([sys.executable,str(Path(__file__).with_name('pd_proxy.py'))], start_new_session=True))
        print('PD teaching proxy: http://127.0.0.1:8000/v1 ; Ctrl+C stops only these child process groups.', flush=True)
        while all(child.poll() is None for child in children):
            time.sleep(1)
        raise RuntimeError(f'Child exited. Inspect {args.logs}.')
    except KeyboardInterrupt:
        print('Stopping owned child processes.')
    finally:
        stop_children(children)
        for handle in handles:
            handle.close()


if __name__ == '__main__':
    main()
