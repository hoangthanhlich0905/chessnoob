import type { UnlockRule, Clause } from '@models/unlock.types'
const rules: Record<string, UnlockRule> = {}
const pct = (track: string, percent: number): Clause => ({ track, percent })
const u = (unit: string): Clause => ({ unit })
const need = (id: string, ...all: Clause[]) => (rules[id] = { all })
function chain(prefix: string, keys: string) {
  const ids = keys.split(' ').map((k) => prefix + '-' + k)
  for (let i = 1; i < ids.length; i++) need(ids[i], u(ids[i - 1]))
}
chain('mental-os', 'safety read count forcing defend signals clock')
chain('opening-principles', 'pillars castle tempo gambit transpose bridge')
const mind = (p: number) => pct('mental-os', p),
  open = (p: number) => pct('opening-principles', p),
  tac = (p: number) => pct('tactics', p),
  pawn = (p: number) => pct('pawn-structures', p),
  calc = (p: number) => pct('calculation', p),
  pos = (p: number) => pct('positional', p),
  end = pct('endgames', 50)
const basics = 'mates basic combo surprise'
  .split(' ')
  .map((n) => u('tactics-' + n))
need('tactics-intuition', ...basics, mind(50))
need('tactics-wood', ...basics, u('tactics-save'))
need('pawn-structures', open(60), mind(40))
need('positional', pawn(50), mind(60), open(50))
need(
  'positional-convert',
  ...'imbalance dynamic reroute outpost bishops exchange prevent attack opposite exchange-sac'
    .split(' ')
    .map((n) => u('positional-' + n)),
  end,
)
for (const s of ['candidates', 'order', 'eliminate', 'quiet', 'blind'])
  need('calculation-' + s, tac(50), mind(50))
for (const s of ['break', 'lucena'])
  need(
    'endgames-' + s,
    u('endgames-mate'),
    u('endgames-king'),
    tac(40),
    pawn(30),
  )
for (const s of ['vancura', 'minor', 'ocb', 'bn', 'queen', 'two'])
  need('endgames-' + s, u('endgames-lucena'), calc(50), pos(50))
const masters = [pawn(60), pos(60), calc(60), end]
for (const s of ['attack', 'press', 'counter', 'finish'])
  need('master-games-' + s, ...masters)
rules['master-games-italian'] = {
  any: [u('italian-w-traps'), u('italian-b-polerio')],
}
chain(
  'italian-w',
  'foundation pianissimo sharp classical two-knights traps gambits sidelines mastery',
)
chain('italian-b', 'overview slow classical polerio gambits mastery')
for (const id of ['italian-w-sharp', 'italian-b-classical'])
  rules[id].all!.push(tac(40))
for (const id of ['italian-w-gambits', 'italian-b-gambits'])
  rules[id].all!.push(open(50))
for (const id of ['italian-w-mastery', 'italian-b-mastery'])
  rules[id].all!.push(pawn(40))
export default rules
