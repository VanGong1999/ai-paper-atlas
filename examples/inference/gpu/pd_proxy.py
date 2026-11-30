#!/usr/bin/env python3
"""Local teaching proxy for the vLLM 0.8.5 PyNcclConnector example.

Prefill first, then decode using the same prompt. Standard library only.
No authentication, admission control or production failover. Bind loopback.
"""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import urllib.error
import urllib.request


class Handler(BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'

    def do_GET(self):
        if self.path == '/health':
            self.send_response(200)
            self.send_header('Content-Length', '2')
            self.end_headers()
            self.wfile.write(b'ok')
        else:
            self.send_error(404)

    def do_POST(self):
        if self.path != '/v1/completions':
            self.send_error(404)
            return
        length = int(self.headers.get('Content-Length', '0'))
        if not 0 < length <= 2 * 1024 * 1024:
            self.send_error(413)
            return
        headers_sent = False
        try:
            body = json.loads(self.rfile.read(length))
            prefill = {**body, 'max_tokens': 1, 'stream': False}
            prefill.pop('stream_options', None)
            request = urllib.request.Request('http://127.0.0.1:8100/v1/completions', data=json.dumps(prefill).encode(), headers={'Content-Type': 'application/json'})
            with urllib.request.urlopen(request, timeout=120) as response:
                response.read()
            request = urllib.request.Request('http://127.0.0.1:8200/v1/completions', data=json.dumps(body).encode(), headers={'Content-Type': 'application/json'})
            with urllib.request.urlopen(request, timeout=120) as response:
                self.send_response(200)
                self.send_header('Content-Type', response.headers.get('Content-Type', 'application/json'))
                self.send_header('Connection', 'close')
                self.end_headers()
                headers_sent = True
                if body.get('stream'):
                    for line in response:
                        self.wfile.write(line)
                        self.wfile.flush()
                else:
                    self.wfile.write(response.read())
        except (ValueError, OSError, urllib.error.URLError) as error:
            if not headers_sent:
                self.send_error(502, str(error))
        finally:
            self.close_connection = True


if __name__ == '__main__':
    ThreadingHTTPServer(('127.0.0.1', 8000), Handler).serve_forever()
