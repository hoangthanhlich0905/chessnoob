import { mkdirSync, writeFileSync } from 'node:fs'
export function scaffold(open) {
  const args = Object.fromEntries(
    process.argv.slice(2).map((x) => x.slice(2).split('=')),
  )
  if (
    !/^[a-z][a-z0-9-]+$/.test(args.id || '') ||
    (open && !['black', 'white'].includes(args.side))
  )
    throw Error(
      'Dùng --id=ten-moi và --side=white hoặc --side=black khi thêm khai cuộc.',
    )
  const base = open ? 'openings/' + args.side : 'tracks',
    id = args.id,
    dir = 'src/content/' + base + '/' + id
  mkdirSync(dir)
  writeFileSync(
    dir + '/index.ts',
    "import first from './unit-01'\nexport default [first]\n",
  )
  const lesson = {
    id: id + '-first-lesson',
    title: 'Bài mở đầu',
    body: '',
    activities: [],
    ...(open
      ? {
          lines: [
            {
              id: id + '-first-line',
              side: args.side,
              title: 'Biến chính',
              frequency: 'core',
              summaryPlan: '',
              moves: [],
            },
          ],
        }
      : {}),
  }
  writeFileSync(
    dir + '/unit-01.ts',
    "import type {UnitDefinition} from '@models/track.types'\nexport default " +
      JSON.stringify(
        { id: id + '-first', title: 'Chương đầu', lessons: [lesson] },
        null,
        2,
      ) +
      ' satisfies UnitDefinition\n',
  )
  console.log('Điền dữ liệu trong ' + dir + ' rồi thêm vào registry.ts')
  console.log(
    "{id:'" +
      id +
      "',name:'" +
      id +
      "',group:'" +
      (open ? 'Khai cuộc' : 'Chuyên sâu') +
      "',icon:'book',axis:1," +
      (open ? "side:'" + args.side + "'," : '') +
      "load:()=>import('./" +
      (open ? args.side + '/' : '') +
      id +
      "')}",
  )
}
