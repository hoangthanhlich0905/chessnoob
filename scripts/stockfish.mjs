import { copyFileSync, mkdirSync, readdirSync } from 'node:fs'
const dir = 'node_modules/stockfish/src'
mkdirSync('public/stockfish', { recursive: true })
for (const f of readdirSync(dir).filter(
  (f) => f.includes('lite-single-') && /\.(js|wasm)$/.test(f),
))
  copyFileSync(dir + '/' + f, 'public/stockfish/' + f)
