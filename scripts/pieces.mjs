// Original ChessNoob set. Each drawing is in a 100-unit square.
import { mkdirSync, writeFileSync } from 'node:fs'
const roles = ['king', 'queen', 'rook', 'bishop', 'knight', 'pawn']
const themes = ['porcelain', 'lacquer', 'ink']
function piece(role, white, style) {
  const flat = style === 'ink',
    gold = style === 'lacquer'
  const [hi, mid, shade, line, etch] = white
    ? gold
      ? ['#fffceb', '#ffeac1', '#daaa64', '#342627', '#553b29']
      : ['#fffefa', '#fffdf3', '#c4c3bc', '#172235', '#1e2939']
    : gold
      ? ['#594239', '#2d1f22', '#161215', '#161215', '#eabc72']
      : ['#425367', '#1b283c', '#101827', '#0b1423', '#e3e7e1']
  const light = white ? '#fff' : '#687789'
  const path = (d, fill = 'url(#body)', w = 3.5, stroke = line) =>
    '<path d="' +
    d +
    '" fill="' +
    fill +
    '" stroke="' +
    stroke +
    '" stroke-width="' +
    w +
    '"/>'
  const stroke = (d, w = 2.75, c = etch) => path(d, 'none', w, c)
  const circle = (x, y, r, fill = 'url(#body)', w = 3.4) =>
    '<circle cx="' +
    x +
    '" cy="' +
    y +
    '" r="' +
    r +
    '" fill="' +
    fill +
    '" stroke="' +
    line +
    '" stroke-width="' +
    w +
    '"/>'
  const detail = (d) => (flat ? '' : path(d, shade, 0))
  const bulb = (h, n = 11) =>
    path(
      'M' +
        (50 - n) +
        ' ' +
        h +
        'Q41 63 25 74L75 74Q59 63 ' +
        (50 + n) +
        ' ' +
        h +
        'Z',
    )
  const foot = () =>
    path(
      'M24 73Q50 69 76 73Q79 74 79 78L85 84Q88 91 82 91H18Q12 91 15 84L21 78Q21 74 24 73Z',
    ) +
    stroke('M23 79 Q50 76 77 79', 2.4) +
    (!flat ? stroke('M20 86H80', 2.5, white ? '#e4d9be' : '#465368') : '')
  const collar = (y, w) =>
    path(
      'M' +
        (50 - w) +
        ' ' +
        y +
        'q-4 4 0 8q' +
        w +
        ' -3 ' +
        2 * w +
        ' 0q4-4 0-8q-' +
        w +
        ' -3 -' +
        2 * w +
        ' 0Z',
      gold ? (white ? '#e8b65b' : '#b07d36') : 'url(#body)',
      3.2,
    )
  let drawing = ''
  if (role === 'pawn')
    drawing =
      path('M41 46C42 59 39 66 31 73L69 73C61 66 58 59 59 46Z') +
      circle(50, 34, 16) +
      collar(48, 14) +
      path(
        'M31 72Q50 69 69 72Q72 72 73 77Q81 82 79 89H21Q19 82 27 77Q28 72 31 72Z',
      ) +
      stroke('M29 78Q50 75 71 78', 2.6)
  if (role === 'rook')
    drawing =
      path(
        'M21 16H32V26H43V16H57V26H68V16H79V35L69 43L68 64L76 73H24L32 64L31 43L21 35Z',
      ) +
      stroke('M22 35H78 M32 43H68 M33 64H67', 2.8) +
      foot()
  if (role === 'king')
    drawing =
      bulb(48, 15) +
      path('M47 8H53V15H60V21H53V31H47V21H40V15H47Z', 'url(#body)', 3) +
      path(
        'M29 55C19 47 11 32 24 28Q34 24 43 35Q42 27 50 24Q58 27 57 35Q66 24 76 28C89 32 81 47 71 55Z',
      ) +
      stroke('M41 34Q49 43 50 51Q51 43 59 34', 2.9) +
      collar(53, 22) +
      foot()
  if (role === 'queen')
    drawing =
      bulb(47, 15) +
      path(
        'M28 55L13 29L34 40L29 20L44 37L50 14L56 37L71 20L66 40L87 29L72 55Z',
      ) +
      stroke('M30 49Q50 43 70 49', 2.8) +
      [
        [13, 28],
        [29, 19],
        [50, 13],
        [71, 19],
        [87, 28],
      ]
        .map(([x, y]) => circle(x, y, 4.5, white ? hi : mid, 2.8))
        .join('') +
      collar(54, 21) +
      foot()
  if (role === 'bishop')
    drawing =
      bulb(48, 13) +
      circle(50, 13, 5.5) +
      path('M36 54C20 38 41 26 50 18C59 26 80 38 64 54Z') +
      stroke('M62 28L49 42', 4) +
      collar(52, 19) +
      foot()
  if (role === 'knight')
    drawing =
      path(
        'M31 72C33 60 47 57 51 44L29 56Q23 60 16 53L12 46Q12 43 15 40L33 23L35 11L44 17Q54 12 63 18C80 26 81 43 85 56L78 54Q84 65 79 74Z',
      ) +
      detail(
        'M47 20Q64 16 74 40C71 36 69 34 66 33Q75 48 73 69L59 69Q65 36 47 20',
      ) +
      stroke('M46 19 Q64 26 64 47Q64 59 56 68', 3) +
      stroke('M32 37L40 32M21 46l2 -1M31 49Q44 44 51 40M36 23L42 26', 3.1) +
      foot()
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="body" x1="0" y1="0" x2="1" y2=".25"><stop stop-color="' +
    (flat ? mid : hi) +
    '"/><stop offset=".46" stop-color="' +
    mid +
    '"/><stop offset=".76" stop-color="' +
    (flat ? mid : shade) +
    '"/><stop offset="1" stop-color="' +
    (flat ? mid : mid) +
    '"/></linearGradient></defs><g stroke-linejoin="round" stroke-linecap="round">' +
    drawing +
    (role === 'pawn' && !flat ? stroke('M40 31Q41 26 46 24', 2.7, light) : '') +
    '</g></svg>'
  )
}
let css = ''
for (const style of themes) {
  mkdirSync('public/pieces/' + style, { recursive: true })
  for (const side of ['white', 'black'])
    for (const role of roles) {
      const url = 'pieces/' + style + '/' + side + '-' + role + '.svg'
      writeFileSync('public/' + url, piece(role, side === 'white', style))
      css +=
        '[data-set="' +
        style +
        '"] .cg-wrap piece.' +
        role +
        '.' +
        side +
        '{background-image:url(/' +
        url +
        ')}\n'
    }
}
writeFileSync('src/shared/styles/pieces.css', css)
