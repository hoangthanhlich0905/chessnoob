import type { OpeningMoveStep, OpeningVariation } from '@models/opening.types'
import type { Side } from '@models/chess.types'
import type { UnitDefinition } from '@models/track.types'
import { words } from '@engine/chess-core'
const notes: Record<string, string> = {
  e4: 'Chiếm trung tâm và mở đường chéo cho tượng f1.',
  e5: 'Giành phần đất ở trung tâm và khống chế d4.',
  Nf3: 'Phát triển mã, kiểm soát d4 và nhắm tốt e5.',
  Nc6: 'Đưa mã vào cuộc, giữ e5 và kiểm soát d4.',
  Bc4: 'Đặt tượng lên đường chéo a2–g8 để gây sức ép lên f7.',
  Bc5: 'Tượng khống chế d4, đồng thời ngắm xuống f2.',
  Nf6: 'Đưa mã ra với nhịp tấn công vào e4.',
  c3: 'Dọn đường cho tốt d tiến hai ô và có chỗ lui tượng ở c2.',
  d3: 'Gia cố e4 và giải phóng tượng c1.',
  d6: 'Củng cố e5 và mở đường cho tượng c8.',
  d4: 'Thách thức trung tâm, buộc đối thủ quyết định cách giữ thế tốt.',
  d5: 'Phản kích vào trung tâm, tìm cách mở đường cho quân phía sau.',
  a6: 'Dành ô a7 cho tượng khi Trắng đẩy tốt cánh hậu.',
  a4: 'Hạn chế …b5 và dành đường lui cho tượng.',
  Bb3: 'Đưa tượng khỏi tầm đuổi của tốt mà vẫn hướng vào f7.',
  Ba7: 'Giữ đường chéo dài, tránh bị đuổi thêm một nhịp.',
  h3: 'Kiểm soát g4, giảm nguy cơ mã bị ghim.',
  h6: 'Kiểm soát g5 và cho vua một ô thoát.',
  Ng5: 'Phối hợp mã và tượng vào điểm yếu f7.',
  Na5: 'Đuổi tượng khỏi đường chéo nguy hiểm thay vì vội lấy lại tốt.',
  Re1: 'Đặt xe sau tốt e để chuẩn bị mở trung tâm.',
  b4: 'Đẩy tốt lấy nhịp, dẫn dụ tượng rời trung tâm.',
  Nbd2: 'Đưa mã tới d2, chuẩn bị chuyển sang cánh vua.',
  Nf1: 'Xoay mã qua f1 để đến g3 hoặc e3.',
  Ng3: 'Từ g3 mã có thể nhảy vào f5.',
  Qb3: 'Tạo áp lực đồng thời lên b7 và đường chéo hướng tới f7.',
  'O-O': 'Đưa vua vào nơi an toàn và nối xe với trung tâm.',
}
const alternatives: Record<string, string[]> = {
  '': ['e4', 'd4', 'Nf3', 'c4'],
  e4: ['e5', 'c5', 'e6', 'c6', 'd5'],
  'e4 e5': ['Nf3', 'Nc3', 'Bc4'],
  'e4 e5 Nf3': ['Nc6', 'Nf6', 'd6'],
  'e4 e5 Nf3 Nc6': ['Bc4', 'Bb5', 'd4', 'Nc3'],
  'e4 e5 Nf3 Nc6 Bc4': ['Bc5', 'Nf6'],
  'e4 e5 Nf3 Nc6 Bc4 Bc5': ['c3', 'd3', 'O-O', 'Nc3', 'b4'],
  'e4 e5 Nf3 Nc6 Bc4 Nf6': ['d3', 'Ng5', 'd4'],
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6': ['d3', 'd4'],
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6': ['Bb3', 'a4', 'h3', 'a3'],
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6 a4': ['Ba7', 'a5', 'O-O'],
  'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6': [
    'Be2',
    'Bd3',
    'Qf3',
  ],
}
const traps: Record<string, [string, string, string]> = {
  'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 Ng4 h3 h5': [
    'hxg4',
    'Bẫy cần câu mở cột h cho xe. Khi mã f3 lùi, hậu Đen vào h4 với đòn tấn công trực diện.',
    'hxg4 Nh2 Qh4',
  ],

  'e4 e5 Nf3': [
    'f6',
    'Tốt f rời vị trí làm lộ vua. Mã có thể thí ở e5 để hậu vào h5.',
    'Nxe5 fxe5 Qh5+',
  ],
  'e4 e5 Nf3 Nc6': [
    'Nxe5',
    'Tốt e5 được mã c6 bảo vệ. Đổi mã lấy một tốt khiến Trắng thiệt quân.',
    'Nxe5 d4 Ng6',
  ],
  'e4 e5 Nf3 Nc6 Bc4 Nf6': [
    'Nc3',
    'Bỏ qua đòn chĩa tốt. Đen đổi mã lấy tốt trước rồi tấn công cả hai quân.',
    'Nxe4 Nxe4 d5',
  ],
  'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5': [
    'Nxd5',
    'Mã d5 dễ bị kéo khỏi vị trí khi vua phải ra f7.',
    'Nxf7 Kxf7 Qf3+',
  ],
  'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5': [
    'Nxf7',
    'Mải chĩa hậu và xe, bạn quên rằng đối thủ có thể chiếu trước.',
    'Bxf2+ Kxf2 Nxe4+',
  ],
  'e4 e5 Nf3 Nc6 Bc4 Nd4': [
    'Nxe5',
    'Hậu đen phản kích vào g2 và mã e5.',
    'Qg5 Nxf7 Qxg2',
  ],
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Nxc3 bxc3 Bxc3 Qb3':
    [
      'Bxa1',
      'Xe góc là mồi nhử. Tượng trắng phá lá chắn của vua.',
      'Bxf7+ Kf8 Bg5',
    ],
}
export function steps(
  seq: string[],
  side: Side,
  goal: string,
): OpeningMoveStep[] {
  return seq.map((san, i) => {
    const key = seq.slice(0, i).join(' '),
      trap = traps[key]
    const target = san.match(/[a-h][1-8]/)?.[0]
    const thinking =
      i > 20 && san !== 'O-O'
        ? san.includes('#')
          ? 'Chiếu bí. Vua không còn cách nào thoát.'
          : san.includes('+')
            ? 'Dùng nước chiếu để giành thêm một nhịp.'
            : san.includes('x')
              ? 'Bắt quân ở ' + target + ' và tính nước bắt trả.'
              : 'Xét vai trò của ô ' + target + ' trong kế hoạch này.'
        : (notes[san] ??
          (san.includes('+')
            ? 'Chiếu buộc đối thủ xử lý an toàn của vua trước.'
            : san.includes('x')
              ? 'Ăn ở ' +
                target +
                '. Kiểm lại quân nào có thể bắt trả và đường vừa mở.'
              : goal))
    return {
      san,
      actor: (i % 2 ? 'black' : 'white') === side ? 'user' : 'opponent',
      goal: thinking,
      thinking: goal,
      hintText: target
        ? 'Tìm nước hướng đến ' + target + '.'
        : 'Đưa vua về nơi an toàn.',
      acceptableAlternatives: alternatives[key]
        ?.filter((a) => a !== san)
        .map((a) => ({
          san: a,
          note: notes[a] ?? 'Đây là một cách chơi khác.',
        })),
      commonMistakes:
        trap && trap[0] !== san
          ? [
              {
                wrongSan: trap[0],
                whyWrong: trap[1],
                refutationLine: words(trap[2]),
              },
            ]
          : [],
    }
  })
}
type Row = [
  string,
  string,
  string,
  string,
  ('core' | 'standard' | 'deep')?,
  number?,
]
export function chapter(
  side: Side,
  id: string,
  title: string,
  rows: Row[],
): UnitDefinition {
  const prefix = side === 'white' ? 'italian-w-' : 'italian-b-'
  return {
    id: prefix + id,
    title,
    lessons: rows.map(
      ([slug, name, body, raw, frequency = 'core', challenge]) => {
        const lines = raw.split('|').map((line): OpeningVariation => ({
          id:
            prefix +
            slug +
            '-' +
            line.replace(/[^A-Za-z0-9]/g, '').toLowerCase(),
          title: name,
          frequency,
          side,
          summaryPlan: body,
          moves: steps(words('e4 e5 Nf3 Nc6 Bc4 ' + line), side, body),
        }))
        return {
          id: prefix + slug,
          title: name,
          body,
          lines,
          challenge,
          activities: [],
        }
      },
    ),
  }
}
