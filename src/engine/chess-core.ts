import { Chess, DEFAULT_POSITION } from 'chess.js'
export const start = DEFAULT_POSITION
export const words = (s: string) => s.trim().split(/\s+/).filter(Boolean)
export function play(line: string | string[], fen?: string) {
  const c = new Chess(fen)
  for (const san of typeof line === 'string' ? words(line) : line) c.move(san)
  return c
}
export const position = (line: string) =>
  line.includes('/') ? line : play(line).fen()
export const turn = (fen: string): 'white' | 'black' =>
  fen.split(' ')[1] === 'w' ? 'white' : 'black'
export const pieceNames = {
  p: 'tốt',
  n: 'mã',
  b: 'tượng',
  q: 'hậu',
  r: 'xe',
  k: 'vua',
}
export function arrow(
  fen: string,
  san: string,
  color = 'green',
): [string, string, string] {
  const m = new Chess(fen).move(san)
  return [m.from, m.to, color]
}
