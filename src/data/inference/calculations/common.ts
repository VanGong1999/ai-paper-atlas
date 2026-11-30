import type { LabResult } from '../types.ts'

export type LabInputs = Record<string, number>
export type Calculator = (p: LabInputs, step: number) => LabResult

export const MiB = 2 ** 20
const numberFormat = new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 4 })
export const number = (value: number) => numberFormat.format(value)
export const metric = (label: string, value: number, unit: string, detail?: string) => ({ label, value, unit, detail })
export const bar = (label: string, value: number) => ({ label, value })
export const row = (label: string, ...cells: string[]) => ({ label, cells })
export const ms = (label: string, start: number, duration: number, kind: string) => ({ label: label + ' · ms', start, duration, kind })
export const kvPerToken = (layers: number, heads: number, headDim: number, bytes: number) => 2 * layers * heads * headDim * bytes
