import test from 'node:test'
import assert from 'node:assert/strict'
import { kernelsLessons } from '../src/data/inference/curriculum/kernels.ts'
import { applicationsLessons } from '../src/data/inference/curriculum/applications.ts'

const beginner = new Map([...kernelsLessons, ...applicationsLessons].map(l => [
  l.id, l.sections.filter(s => s.level === 'beginner').flatMap(s => s.paragraphs).join('\n')
]))

test('the same 16-bit input rounds to the nearest grid point of each format', () => {
  const input = 1 + 3 / 1024
  const text = beginner.get('precision')
  for (const [format, fractionBits] of [['FP16', 10], ['BF16', 7]]) {
    const scale = 2 ** fractionBits
    const rounded = Math.round(input * scale) / scale
    assert.ok(text.includes(format + ' 写回 ' + rounded + '。'), format)
  }
})

test('reconstructed values reflect the scales actually chosen for each group', () => {
  const weights = [0.31, 0.7, 8, 14]
  const rec = values => {
    const scale = Math.max(...values.map(Math.abs)) / 7
    return values.map(value => Number((scale * Math.round(value / scale)).toFixed(3)))
  }
  const single = rec(weights)
  const grouped = [...rec(weights.slice(0, 2)), ...rec(weights.slice(2))]
  const text = beginner.get('quantization')
  assert.ok(text.includes('一组重建为 [' + single.join(', ') + ']'))
  assert.ok(text.includes('两组重建为 [' + grouped.join(', ') + ']'))
})

test('the miniature image replaces its marker with grouped grid rows plus boundary positions', () => {
  const grid = 8 / 2 * (12 / 2)
  const visual = grid / 2 ** 2
  const positions = (5 - 1) + visual + 2
  const text = beginner.get('vision-language')
  assert.ok(text.includes(grid + ' 个图块'))
  assert.ok(text.includes(visual + ' 个视觉位置'))
  assert.ok(text.includes('合计 ' + positions + ' 个语言模型输入位置'))
})

test('aligned media streams consume a shared deadline according to the longest concurrent encoder', () => {
  const frameMs = 1000 / 25
  const samples = 16000 * 20 / 1000
  const finish = frameMs + Math.max(6, 14) + 7 + 10
  const text = beginner.get('realtime')
  assert.ok(text.includes(samples + ' 个采样点'))
  assert.ok(text.includes('在 ' + finish + ' ms 完成'))
  assert.ok(text.includes('余量为 ' + (2 * frameMs - finish) + ' ms'))
  assert.ok(text.includes('迟到 ' + (finish + (19 - 7) - 2 * frameMs) + ' ms'))
})
