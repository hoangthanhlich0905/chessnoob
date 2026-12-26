import { parsePgn, type Node, type PgnNodeData } from 'chessops/pgn'
import { Chess } from 'chess.js'
import type { PersonalPack, OpeningMoveStep } from '@models/opening.types'
import type { Track } from '@models/track.types'
import { turn } from './chess-core'
import { inferOpeningVisuals } from '@content/openings/visuals'
export function imported(pack: PersonalPack): Track {
  const { id, title, side, pgn } = pack
  if (pgn.length > 500000) throw Error('Hãy chia nhỏ tệp PGN.')
  const units: Track['units'] = []
  let count = 0
  for (const game of parsePgn(pgn)) {
    const startFen = new Chess(game.headers.get('FEN')).fen()
    const lessons: Track['units'][number]['lessons'] = []
    function walk(
      node: Node<PgnNodeData>,
      fen: string,
      moves: OpeningMoveStep[],
    ) {
      if (++count > 10000 || moves.length > 500)
        throw Error('Quá nhiều nước trong một gói.')
      const options = node.children.map(
        (n) => new Chess(fen).move(n.data.san).san,
      )
      for (const [index, child] of node.children.entries()) {
        const before = new Chess(fen),
          c = new Chess(fen),
          move = c.move(child.data.san),
          san = move.san
        const goal =
          [
            ...(child.data.startingComments ?? []),
            ...(child.data.comments ?? []),
          ].join(' ') || 'Theo biến bạn đã lưu.'
        walk(child, c.fen(), [
          ...moves,
          {
            san,
            goal,
            thinking: goal,
            visuals: inferOpeningVisuals(before, c, move, goal),
            actor: turn(fen) === side ? 'user' : 'opponent',
            acceptableAlternatives: options
              .filter((_, j) => j !== index)
              .map((san) => ({ san, note: 'Có trong một nhánh khác.' })),
          },
        ])
      }
      if (!node.children.length && moves.some((m) => m.actor === 'user')) {
        const name = moves
            .slice(-5)
            .map((m) => m.san)
            .join(' '),
          key =
            id +
            '-' +
            startFen.replace(/\W/g, '') +
            '-' +
            moves.map((m) => m.san).join('-')
        lessons.push({
          id: key,
          title: name,
          body: game.comments?.join(' ') || title,
          activities: [],
          lines: [
            {
              id: key + '-pgn',
              side,
              title: name,
              moves,
              startFen,
              summaryPlan: title,
              frequency: 'standard',
            },
          ],
        })
      }
    }
    walk(game.moves, startFen, [])
    if (lessons.length)
      units.push({
        id: lessons[0].id + '-group',
        title: game.headers.get('Event')?.replace(/^[?]$/, '') || title,
        lessons,
      })
  }
  if (!units.length) throw Error('Không tìm thấy biến có nước đi của bạn.')
  return {
    id,
    name: title,
    side,
    icon: 'king',
    group: 'Cá nhân',
    units,
    axis: 1,
    load: async () => ({ default: units }),
  }
}
