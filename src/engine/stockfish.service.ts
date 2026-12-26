import { Chess } from 'chess.js'
const path =
  import.meta.env.BASE_URL + 'stockfish/stockfish-17.1-lite-single-03e3232.'
export const cached = async () =>
  typeof caches !== 'undefined' &&
  (
    await Promise.all(['js', 'wasm'].map((ext) => caches.match(path + ext)))
  ).every(Boolean)
export async function download() {
  const cache = await caches.open('chessnoob-stockfish')
  await cache.addAll([path + 'js', path + 'wasm'])
}
let worker: Worker | undefined, cancel: (() => void) | undefined
export function stop() {
  cancel?.()
  worker?.postMessage('stop')
  worker?.terminate()
  worker = undefined
}
if (typeof document !== 'undefined')
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop()
  })
export function best(fen: string): Promise<{ san: string; score: number }> {
  stop()
  return new Promise((resolve, reject) => {
    const w = (worker = new Worker(path + 'js'))
    const timer = setTimeout(() => stop(), 12000)
    let score = 0
    cancel = () => {
      clearTimeout(timer)
      cancel = undefined
      reject(Error('Máy chưa sẵn sàng. Hãy kiểm tra kết nối rồi thử lại.'))
    }
    w.onerror = (e) => {
      e.preventDefault()
      stop()
    }
    w.onmessage = (e) => {
      const str = String(e.data),
        cp = str.match(/score (cp|mate) (-?\d+)/)
      if (cp) score = cp[1] === 'mate' ? Math.sign(+cp[2]) * 10000 : +cp[2]
      if (str === 'uciok') {
        w.postMessage('setoption name Hash value 16')
        w.postMessage('isready')
      }
      if (str === 'readyok') {
        w.postMessage('position fen ' + fen)
        w.postMessage('go movetime 500')
      }
      if (str.startsWith('bestmove')) {
        try {
          const san = new Chess(fen).move(str.split(' ')[1]).san
          clearTimeout(timer)
          cancel = undefined
          resolve({ san, score })
        } finally {
          stop()
        }
      }
    }
    w.postMessage('uci')
  })
}
