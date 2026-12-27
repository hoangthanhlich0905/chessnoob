import {
  useId,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import { Chess } from 'chess.js'
import { position } from '@engine/chess-core'
import type { Art, Diagram } from '@content/guides/stories'
const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const lag = (i: number) => ({ '--i': i }) as CSSProperties
const noise = (n: number) =>
  (((Math.sin(47.621 * n + 97) * 412.91) % 1) + 1) % 1
const star = 'M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10'
function ridge(level: number) {
  return (
    range(201)
      .map((i) => {
        const x = i * 8
        const y =
          233 +
          level * 45 +
          (Math.sin(i * 0.061 + level) +
            0.4 * Math.sin(i * 0.143 + 3 * level) +
            0.46 * Math.cos(i * 0.3 + level) +
            0.13 * Math.cos(i * 0.676) +
            0.16 * noise(i)) *
            64
        return (i ? 'L' : 'M') + x + ' ' + Math.round(y)
      })
      .join('') + 'V600H0Z'
  )
}
const hills = range(4).map(ridge)
export function Landscape() {
  return (
    <div className="nightSky" aria-hidden="true">
      <svg
        viewBox="0 0 1600 940"
        preserveAspectRatio="none"
        className="skyStars"
      >
        {range(115).map((i) => (
          <circle
            key={i}
            cx={noise(i * 33) * 1600}
            cy={noise(i * 41) * 790}
            r={0.4 + noise(i * 99) * 1.2}
            fill="#ffdfa6"
            opacity={0.25 + noise(i + 19) * 0.6}
          />
        ))}
        {range(14).map((i) => (
          <path
            key={i}
            d={star}
            transform={
              'translate(' +
              noise(i * 33) * 1600 +
              ' ' +
              noise(i * 41) * 640 +
              ') scale(.59)'
            }
            fill="#ffe5bb"
            className="starPulse"
            style={lag(i)}
          />
        ))}
      </svg>
      <svg className="ranges" viewBox="0 0 1600 600" preserveAspectRatio="none">
        {hills.map((d, i) => (
          <path
            key={i}
            d={d}
            fill={['#41607a', '#2d4d67', '#18364f', '#0e253e'][i]}
            className="ridge"
            style={lag(i)}
          />
        ))}
      </svg>
      <div className="grain" />
    </div>
  )
}
function Flock() {
  return (
    <g className="flock" fill="#ffedcf">
      {[
        [74, 174, 0.9],
        [116, 153, 0.57],
        [86, 125, 0.42],
        [497, 116, 1.1],
        [536, 82, 0.57],
        [559, 145, 0.65],
      ].map(([x, y, s], i) => (
        <g
          transform={'translate(' + x + ' ' + y + ') scale(' + s + ')'}
          key={i}
        >
          <path
            className="bird"
            style={lag(i)}
            d="M-28 -7 Q-10 -7 -2 1 Q6 -10 24 -12 Q7 -5 2 5 L-5 6 Q-10 0 -28 -7Z"
          />
        </g>
      ))}
    </g>
  )
}
function Knight({ uid: u }: { uid: string }) {
  const mane =
    'M267 132C307 72 399 89 451 146C493 192 470 256 509 310L478 303Q495 333 531 358Q507 367 461 349L477 405L295 397L351 265L325 168Z'
  return (
    <g className="monument">
      <defs>
        <linearGradient id={u + 'iv'}>
          <stop stopColor="#fff4d5" />
          <stop offset=".48" stopColor="#efca92" />
          <stop offset=".76" stopColor="#f9e1ae" />
          <stop offset="1" stopColor="#ca9960" />
        </linearGradient>
        <linearGradient id={u + 'gold'} x2="0.2" y2="1">
          <stop stopColor="#fff5d9" />
          <stop offset=".65" stopColor="#f4d69c" />
          <stop offset="1" stopColor="#b88452" />
        </linearGradient>
        <pattern
          id={u + 'etch'}
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(34)"
        >
          <path d="M0 0V5" stroke="#232d38" strokeWidth="1.5" />
        </pattern>
      </defs>
      <g className="floorTiles">
        {range(5).map((j) => {
          const w = [22, 29, 41, 59, 88, 135],
            y = [420, 433, 452, 481, 525, 591]
          return (
            <g key={j} style={lag(j)} className="tileRow">
              {range(28).map((i) => {
                const x = i - 14
                return (
                  <path
                    key={i}
                    d={
                      'M' +
                      (322 + x * w[j]) +
                      ' ' +
                      y[j] +
                      'h' +
                      w[j] +
                      'L' +
                      (322 + (x + 1) * w[j + 1]) +
                      ' ' +
                      y[j + 1] +
                      'h-' +
                      w[j + 1] +
                      'Z'
                    }
                    fill={(i + j) % 2 ? '#f4d5a2' : '#142c46'}
                    stroke="#10253e"
                    strokeWidth="1.2"
                  />
                )
              })}
            </g>
          )
        })}
        <ellipse
          cx="346"
          cy="477"
          rx="213"
          ry="40"
          fill="#07172c"
          opacity=".62"
        />
      </g>
      <g className="statue">
        <g stroke="#12253a" strokeWidth="4" strokeLinejoin="round">
          <path d={mane} fill="#11293f" stroke="#efcf93" strokeWidth="3" />
          <g fill="none" stroke="#dfb67a" strokeWidth="1.7">
            {range(10).map((i) => (
              <path
                key={i}
                d={
                  'M' +
                  (267 + i * 6) +
                  ' ' +
                  (137 + i * 6) +
                  'C' +
                  (339 + i * 4) +
                  ' ' +
                  (47 + i * 15) +
                  ' ' +
                  (472 - i * 5) +
                  ' ' +
                  (108 + i * 20) +
                  ' ' +
                  (472 - i * 4) +
                  ' ' +
                  (214 + i * 15) +
                  'Q' +
                  (477 - i * 4) +
                  ' ' +
                  (277 + i * 9) +
                  ' ' +
                  (495 - i * 4) +
                  ' ' +
                  (297 + i * 10)
                }
              />
            ))}
          </g>
          <path
            fill={'url(#' + u + 'iv)'}
            d="M198 418 C208 355 292 334 304 242 L249 267 Q209 287 176 321 Q157 335 134 309 L118 287 Q112 271 131 253 L203 178 Q210 153 234 144 L232 84 Q262 97 275 123 L301 95 L300 129 Q341 134 373 176 C426 248 412 354 468 414Z"
          />
          <path
            d="M225 157 L210 188L135 267L130 284L153 301L227 230L296 189L310 157L277 132L264 135L242 105L245 148Z"
            fill="#fff3cf"
            stroke="none"
          />
          <path
            fill={'url(#' + u + 'gold)'}
            d="M235 399Q249 363 294 325Q370 253 326 176Q387 255 341 346L310 390Z"
            stroke="none"
          />
          <path
            d="M252 146L243 108L265 138L254 132ZM284 133L295 113L294 134Z"
            fill="#0f253b"
            stroke="none"
          />
          <path
            d="M300 130Q358 142 386 234Q410 340 457 406L348 399Q388 344 370 243Q350 164 300 130"
            fill="#1c394f"
            stroke="none"
          />
          <path
            d="M157 322 L187 288Q226 243 281 222L308 195Q310 219 294 236L242 262L176 321Z"
            fill={'url(#' + u + 'etch)'}
            stroke="none"
          />
          <path
            d="M151 297Q172 277 191 276L174 290M132 276Q145 261 153 270L143 280Z M209 197Q226 171 255 174L234 192L217 192Z"
            fill="#13283f"
            strokeWidth="2"
          />
          <circle cx="229" cy="183" r="3.2" fill="#ffdfaa" stroke="none" />
          <g strokeWidth="2" fill="none" strokeLinecap="round">
            <path d="M206 190Q218 162 264 165M255 176Q245 195 223 196M210 211L164 261M165 309Q188 292 212 260M309 181Q317 226 283 251M307 230Q313 290 265 337" />
            <path d="M323 165C406 264 357 365 321 386M315 168C375 231 348 325 261 390" />
            {range(9).map((i) => (
              <path
                key={i}
                strokeWidth="1.3"
                d={
                  'M' +
                  (217 + i * 5) +
                  ' 401 C' +
                  (234 + i * 4) +
                  ' 350 ' +
                  (336 + i * 5) +
                  ' 298 ' +
                  (314 + i * 2) +
                  ' 205'
                }
              />
            ))}
            {range(7).map((i) => (
              <path
                key={i}
                stroke="#ddbe88"
                strokeWidth="1.4"
                d={
                  'M' +
                  (352 + i * 4) +
                  ' ' +
                  (185 + i * 15) +
                  ' Q' +
                  (400 + i * 2) +
                  ' 295 ' +
                  (364 + i * 14) +
                  ' 391'
                }
              />
            ))}
          </g>
          <path
            d="M188 396Q318 378 467 396Q490 408 470 424L480 438Q508 445 502 470C487 501 174 501 154 470Q148 450 177 438L187 421Q169 407 188 396Z"
            fill={'url(#' + u + 'iv)'}
          />
          <path
            fill="#162a3c"
            d="M185 418Q321 433 471 419L479 438Q329 462 178 438Z"
          />
          <path
            d="M181 406Q318 423 479 406M158 455Q323 483 498 455M155 462Q330 493 501 462"
            fill="none"
            strokeWidth="2.5"
          />
          <path
            d="M183 433Q343 452 474 433"
            stroke="#ddb879"
            fill="none"
            strokeWidth="1.5"
          />
        </g>
      </g>
    </g>
  )
}
type Unit = { id: string; name: string; sq: string }
function positions(art: Diagram) {
  const c = new Chess(art.position ? position(art.position) : undefined)
  const snapshots: { men: Unit[]; from?: string; to?: string; san?: string }[] =
    []
  let men: Unit[] = c
    .board()
    .flat()
    .flatMap((v) =>
      v
        ? [
            {
              sq: v.square,
              id: v.square,
              name:
                (v.color === 'w' ? 'white' : 'black') +
                '-' +
                {
                  k: 'king',
                  q: 'queen',
                  r: 'rook',
                  b: 'bishop',
                  n: 'knight',
                  p: 'pawn',
                }[v.type],
            },
          ]
        : [],
    )
  snapshots.push({ men })
  for (const san of art.moves) {
    const m = c.move(san)
    men = men
      .filter((p) => p.sq !== m.to)
      .map((p) =>
        p.sq === m.from
          ? { ...p, sq: m.to }
          : m.isKingsideCastle() && p.sq === 'h' + m.from[1]
            ? { ...p, sq: 'f' + m.from[1] }
            : p,
      )
    snapshots.push({
      men,
      from: m.from,
      to: m.to,
      san: m.before.split(' ')[5] + (m.color === 'b' ? '… ' : '. ') + san,
    })
  }
  return snapshots
}
function ChessScene({
  art,
  run,
  reduced,
  u,
}: {
  art: Diagram
  run: boolean
  reduced: boolean
  u: string
}) {
  const frames = useMemo(() => positions(art), [art])
  const [n, set] = useState(0),
    elapsed = useRef(0)
  // A change of perspective pauses on the same position for one extra beat.
  const flip = art.changeSide,
    steps = frames.length + (flip ? 1 : 0)
  const v = reduced ? steps - 1 : n
  const switched = !!flip && v > flip.after,
    turning = !!flip && v === flip.after + 1
  const black = switched ? art.side !== 'black' : art.side === 'black'
  const last = v === steps - 1,
    { men, from, to, san } = frames[switched ? v - 1 : v]
  const label = last
    ? art.label
    : flip && v === flip.after
      ? flip.label
      : san && !turning
        ? san
        : black
          ? 'Góc nhìn bên Đen'
          : 'Góc nhìn bên Trắng'
  useEffect(() => {
    if (!run || reduced) return
    const duration = last
      ? 3300
      : n === 0
        ? 1320
        : n === flip?.after
          ? 1750
          : turning
            ? 1160
            : 940
    const started = performance.now()
    let fired = false
    const timer = setTimeout(
      () => {
        fired = true
        elapsed.current = 0
        set((n + 1) % steps)
      },
      Math.max(0, duration - elapsed.current),
    )
    return () => {
      clearTimeout(timer)
      if (!fired) elapsed.current += performance.now() - started
    }
  }, [run, reduced, n, steps, last, turning, flip])
  const point = (s: string) => {
    const x = s.charCodeAt(0) - 97,
      y = 8 - Number(s[1])
    return black ? [7 - x, 7 - y] : [x, y]
  }
  const xy = (s: string) => point(s).map((i) => i * 54 + 27)
  const targets = last
    ? art.targets
    : flip && v === flip.after
      ? flip.targets
      : []
  return (
    <g className="boardArt">
      <defs>
        <marker
          id={u + 'tip'}
          markerWidth="3.8"
          markerHeight="3.8"
          orient="auto"
          refX="3.6"
          refY="1.9"
        >
          <path d="M0 0L3.8 1.9L0 3.8L.85 1.9Z" fill="#d94e2e" />
        </marker>
      </defs>
      <g transform="translate(104 66)">
        <g
          className={
            (switched ? 'viewSwitch ' : '') + (v === 0 ? 'noSlide' : '')
          }
          key={String(switched)}
        >
          <rect
            x="-33"
            y="-13"
            width="480"
            height="489"
            rx="17"
            fill="#08172a"
            stroke="#dfb374"
            strokeWidth="2"
          />
          <rect x="-9" y="-8" width="450" height="450" rx="10" fill="#f0ce9b" />
          <g fontSize="12" fontWeight="750" textAnchor="middle" fill="#fff0ce">
            {range(8).map((i) => (
              <g key={i}>
                <text x={-22} y={i * 54 + 31}>
                  {black ? i + 1 : 8 - i}
                </text>
                <text x={i * 54 + 27} y="469">
                  {(black ? 'hgfedcba' : 'abcdefgh')[i]}
                </text>
              </g>
            ))}
          </g>
          {range(64).map((i) => (
            <rect
              key={i}
              x={(i % 8) * 54}
              y={Math.floor(i / 8) * 54}
              width="54.4"
              height="54.4"
              fill={((i % 8) + Math.floor(i / 8)) % 2 ? '#7b98a3' : '#fff1d3'}
            />
          ))}
          {[from, to].map(
            (s, i) =>
              s && (
                <rect
                  key={i}
                  x={point(s)[0] * 54}
                  y={point(s)[1] * 54}
                  width="54"
                  height="54"
                  fill="#ffbd43"
                  opacity={i ? 0.86 : 0.58}
                />
              ),
          )}
          {men.map((p) => (
            <g
              key={p.id}
              style={{
                transform:
                  'translate(' +
                  point(p.sq)[0] * 54 +
                  'px,' +
                  point(p.sq)[1] * 54 +
                  'px)',
              }}
              className="motionMan"
            >
              <image
                width="54"
                height="54"
                href={
                  import.meta.env.BASE_URL +
                  'pieces/porcelain/' +
                  p.name +
                  '.svg'
                }
              />
            </g>
          ))}
          {to &&
            targets?.map((s) => {
              const [x, y] = xy(to),
                [tx, ty] = xy(s),
                len = Math.hypot(tx - x, ty - y)
              const dx = (tx - x) / len,
                dy = (ty - y) / len
              return (
                <g key={s + to} className="targetLines">
                  <circle
                    cx={tx}
                    cy={ty}
                    r="25.5"
                    stroke="#d94e2e"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    d={
                      'M' +
                      (x + dx * 21) +
                      ' ' +
                      (y + dy * 21) +
                      'L' +
                      (tx - dx * 24) +
                      ' ' +
                      (ty - dy * 24)
                    }
                    markerEnd={'url(#' + u + 'tip)'}
                    fill="none"
                    stroke="#d94e2e"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </g>
              )
            })}
        </g>
      </g>
      <g transform="translate(320 570)">
        <rect
          x="-194"
          y="-23"
          width="388"
          height="48"
          rx="24"
          fill="#0d243a"
          stroke="#e4bd84"
        />
        <text
          key={v}
          className="motionLabel"
          fontSize="19"
          fontWeight="720"
          textAnchor="middle"
          fill="#ffe3ab"
          y="7"
        >
          {label}
        </text>
      </g>
    </g>
  )
}
function Dial() {
  // A single local origin for the face, hands and hour marks, at the centre of the sun.
  return (
    <g transform="translate(320 265)">
      <g className="dial">
        <circle r="181" fill="#0c243b" stroke="#ffdda1" strokeWidth="6" />
        <circle r="172" fill="none" stroke="#b99565" />
        <circle r="138" fill="none" stroke="#b99565" opacity=".45" />
        {range(60).map((i) => (
          <path
            key={i}
            d={i % 5 ? 'M0 -163v7' : 'M0 -165L4 -154L0 -142L-4 -154Z'}
            fill="#ffdda1"
            stroke={i % 5 ? '#a9bbca' : '#ffdda1'}
            strokeWidth={i % 5 ? 2 : 1}
            transform={'rotate(' + 6 * i + ')'}
          />
        ))}
        <g
          fill="#ffe5b6"
          fontFamily="var(--title)"
          fontSize="25"
          textAnchor="middle"
        >
          <text y="-106">XII</text>
          <text x="114" y="9">
            III
          </text>
          <text y="123">VI</text>
          <text x="-114" y="9">
            IX
          </text>
        </g>
        <g stroke="#b99565" fill="none" opacity=".44">
          <circle r="64" />
          <circle r="70" strokeDasharray="1 5" strokeWidth="3" />
        </g>
        <path
          d="M0 9L-8 -68L0 -91L8 -68Z"
          fill="#ffe6b8"
          transform="rotate(-54)"
        />
        <path
          d="M0 9L-6 -103L0 -132L6 -103Z"
          fill="#ffe6b8"
          transform="rotate(42)"
        />
        <g className="dialHand" fill="#ff8952">
          <path d="M-2 42V-147L2 -147V42Z" />
          <circle cy="43" r="6" />
        </g>
        <circle r="11" fill="#ffdda1" stroke="#0c243b" strokeWidth="3" />
        <circle r="4" fill="#b83920" />
      </g>
    </g>
  )
}
function ReviewPapers() {
  return (
    <g transform="translate(320 288)">
      {[-1, 1, 0].map((x, i) => (
        <g
          key={x}
          transform={
            'rotate(' +
            x * 19 +
            ') translate(' +
            x * 113 +
            ' ' +
            (x ? 10 : -10) +
            ')'
          }
        >
          <g className="paperFly" style={lag(i)}>
            <rect
              x="-123"
              y="-172"
              width="246"
              height="344"
              rx="17"
              fill={['#91acb9', '#e37a50', '#fce9c3'][i]}
              stroke="#0f2439"
              strokeWidth="5"
            />
            <rect
              x="-110"
              y="-158"
              width="220"
              height="316"
              rx="11"
              stroke="#253951"
              fill="none"
              strokeWidth="2"
            />
            <path
              d="M-63 -118H63M-62 116H62"
              stroke="#253951"
              strokeWidth="2"
            />
            {[-1, 1].map((y) => (
              <path
                key={y}
                d={star}
                fill="#263c50"
                transform={'translate(' + y * 86 + ' ' + y * 122 + ')'}
              />
            ))}
            <image
              x="-94"
              y="-95"
              width="188"
              height="188"
              href={
                import.meta.env.BASE_URL +
                'pieces/porcelain/' +
                ['black-bishop', 'white-rook', 'black-knight'][i] +
                '.svg'
              }
            />
          </g>
        </g>
      ))}
      <g className="badgeTick">
        <circle
          cx="111"
          cy="138"
          r="51"
          fill="#2a775f"
          stroke="#ffedcd"
          strokeWidth="6"
        />
        <path
          className="checkStroke"
          d="M91 139L105 153L133 122"
          stroke="#ffedcd"
          strokeWidth="9"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </g>
  )
}
function Compass() {
  const pt = (i: number, r: number) => [
    320 + Math.sin((i * Math.PI) / 4) * r,
    302 - Math.cos((i * Math.PI) / 4) * r,
  ]
  return (
    <g className="compass">
      <circle
        cx="320"
        cy="302"
        r="232"
        fill="#0c2740"
        stroke="#d4b681"
        strokeWidth="2"
      />
      {[44, 87, 130, 173].map((r) => (
        <polygon
          key={r}
          points={range(8)
            .map((i) => pt(i, r).join(','))
            .join(' ')}
          stroke="#7390a0"
          strokeWidth="1.7"
          fill="none"
        />
      ))}
      {range(8).map((i) => (
        <g key={i}>
          <path d={'M320 302L' + pt(i, 173).join(' ')} stroke="#829baa" />
          <image
            x={pt(i, 204)[0] - 19}
            y={pt(i, 204)[1] - 19}
            width="38"
            height="38"
            href={
              import.meta.env.BASE_URL +
              'pieces/porcelain/white-' +
              [
                'rook',
                'bishop',
                'knight',
                'pawn',
                'queen',
                'rook',
                'king',
                'bishop',
              ][i] +
              '.svg'
            }
          />
        </g>
      ))}
      <g className="growGraph">
        <polygon
          points={[111, 145, 98, 156, 89, 123, 165, 128]
            .map((r, i) => pt(i, r).join(','))
            .join(' ')}
          stroke="#ffb377"
          strokeWidth="4"
          fill="#ef744a"
          fillOpacity=".6"
        />
        {[111, 145, 98, 156, 89, 123, 165, 128].map((r, i) => (
          <circle
            key={i}
            cx={pt(i, r)[0]}
            cy={pt(i, r)[1]}
            r="7"
            fill="#fff3c8"
          />
        ))}
      </g>
    </g>
  )
}
function Route() {
  return (
    <g className="pathScene">
      <path
        d="M124 420Q158 292 304 340T483 179"
        stroke="#152b3d"
        strokeWidth="24"
        fill="none"
      />
      <path
        d="M124 420Q158 292 304 340T483 179"
        className="routeStroke"
        stroke="#ffe7b8"
        strokeWidth="9"
        fill="none"
        strokeLinecap="round"
      />
      {[
        [124, 420],
        [292, 335],
        [483, 179],
      ].map(([x, y], i) => (
        <g key={i} className="milestone" style={lag(i)}>
          <circle
            cx={x}
            cy={y}
            r="71"
            fill="#fae2b2"
            stroke="#1d3444"
            strokeWidth="6"
          />
          <image
            x={x - 55}
            y={y - 53}
            width="110"
            height="110"
            href={
              import.meta.env.BASE_URL +
              'pieces/porcelain/black-' +
              ['pawn', 'knight', 'king'][i] +
              '.svg'
            }
          />
        </g>
      ))}
    </g>
  )
}
export function Artwork({
  art,
  run,
  reduced,
}: {
  art: Art
  run: boolean
  reduced: boolean
}) {
  const u = 's' + useId().replace(/[^a-z0-9]/gi, '')
  return (
    <svg
      className={'storyArt ' + (typeof art === 'string' ? art : 'diagram')}
      aria-hidden="true"
      viewBox={art === 'clock' ? '0 -35 640 600' : '0 0 640 600'}
    >
      <defs>
        <linearGradient id={u + 'sun'} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#ff9761" />
          <stop offset=".45" stopColor="#ec6037" />
          <stop offset="1" stopColor="#a43029" />
        </linearGradient>
        <radialGradient id={u + 'glow'}>
          <stop stopColor="#ef7b48" stopOpacity=".38" />
          <stop offset="1" stopColor="#ed602b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="320" cy="275" r="319" fill={'url(#' + u + 'glow)'} />
      <circle
        className="sunRise"
        fill={'url(#' + u + 'sun)'}
        cx="320"
        cy="265"
        r="198"
      />
      <g stroke="#fcd193" fill="none">
        <circle
          className="orbitDraw"
          cx="320"
          cy="265"
          r="217"
          strokeWidth="1.8"
        />
        <circle
          cx="320"
          cy="265"
          r="241"
          opacity=".64"
          strokeDasharray="1 5"
          strokeWidth="3"
        />
        <g className="revolve">
          <circle cx="320" cy="265" r="251" strokeWidth="1" opacity=".5" />
          {[36, 86, 160, 194, 259, 331].map((n, i) => (
            <g transform={'rotate(' + n + ' 320 265)'} key={i}>
              <circle cx="320" cy="14" r={i % 2 ? 5 : 3} fill="#ffe9bf" />
              {i % 2 === 0 && (
                <path
                  transform="translate(320 14) scale(1.7)"
                  d={star}
                  fill="#ffecbc"
                />
              )}
            </g>
          ))}
        </g>
      </g>
      <g className="skyStreaks" fill="#ffdfa9">
        <path
          opacity=".89"
          d="M17 237Q134 235 190 215L171 226L245 223Q162 241 17 237Z M470 314Q546 301 614 304L578 310L634 313Z"
        />
        <path
          opacity=".53"
          d="M42 307Q132 292 221 287L185 293L255 291ZM382 163Q536 139 602 151L570 152L588 155Z"
        />
      </g>
      <Flock />
      {art === 'knight' ? (
        <Knight uid={u} />
      ) : art === 'clock' ? (
        <Dial />
      ) : art === 'review' ? (
        <ReviewPapers />
      ) : art === 'radar' ? (
        <Compass />
      ) : art === 'path' ? (
        <Route />
      ) : (
        <ChessScene art={art} u={u} run={run} reduced={reduced} />
      )}
    </svg>
  )
}
