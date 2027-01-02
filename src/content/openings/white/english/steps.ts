import { Chess } from 'chess.js'
import type { OpeningMoveStep, OpeningVariation } from '@models/opening.types'
import type { Side } from '@models/chess.types'
import type { UnitDefinition } from '@models/track.types'
import { words } from '@engine/chess-core'
import { buildOpeningVisuals } from '../../visuals'

const sideNotes: Record<string, string> = {
  // === WHITE MOVES (English Opening) ===
  'white:c4': 'Khai cuộc Anh! Kiểm soát ô trung tâm d5 từ cánh hậu mà chưa vội lộ vị trí tốt d hay tốt e.',
  'white:Nc3': 'Phát triển Mã c3 gia cố quyền kiểm soát ô d5 và e4 — quân chủ lực của Khai cuộc Anh.',
  'white:Nf3': 'Phát triển Mã cánh vua kiểm soát trung tâm d4–e5 và chuẩn bị nhập thành sớm.',
  'white:g3': 'Mở ổ fianchetto cho Tượng sáng lên g2 — khẩu pháo đường chéo dài xuyên suốt ván đấu.',
  'white:Bg2': 'Đặt Tượng lên đường chéo vàng h1–a8, khống chế chặt d5 và gây áp lực dài hạn lên cánh hậu Đen.',
  'white:d3': 'Củng cố trung tâm chắc chắn, kiểm soát e4 và mở đường chéo cho Tượng c1.',
  'white:d4': 'Đẩy tốt trung tâm đúng thời điểm để phá đối xứng hoặc mở cột cho toàn bộ quân Trắng.',
  'white:e4': 'Dựng khung tam giác sắt Botvinnik (c4–d3–e4) hoặc đánh chiếm trung tâm ngay (Mikénas–Carls).',
  'white:e3': 'Giữ trung tâm linh hoạt, mở đường cho Tượng f1/Mã e2 và chuẩn bị đẩy d4.',
  'white:Nge2': 'Phát triển Mã qua e2 để KHÔNG chắn đường chéo Tượng g2 và sẵn sàng đẩy f4 hoặc nhảy d5!',
  'white:O-O': 'Đưa Vua vào thành an toàn bên cạnh pháo đài fianchetto g3–Bg2 cực kỳ kiên cố.',
  'white:Rb1': 'Rời khỏi đường chéo a8–h1 của Tượng Đen và chuẩn bị đẩy bão tốt cánh hậu b2–b4!',
  'white:a3': 'Ngăn …Bb4/…Nb4 và chuẩn bị đòn mở rộng cánh hậu kinh điển b2–b4.',
  'white:b3': 'Chuẩn bị fianchetto Tượng cánh hậu lên b2 hoặc củng cố chắc chắn tốt c4.',
  'white:b4': 'Mở chiến dịch tấn công cánh hậu đặc trưng của Khai cuộc Anh — lấn đất và đuổi quân Đen!',
  'white:Be3': 'Phát triển Tượng c1 kiểm soát d4–c5 và sẵn sàng đổi Tượng đen khi có lợi.',
  'white:Bb2': 'Đặt Tượng thứ hai lên đường chéo dài a1–h8, tạo cặp Tượng bắn chéo cực mạnh.',
  'white:Bd3': 'Đưa Tượng lên d3 nhắm thẳng cánh vua và củng cố chắc chắn tốt trung tâm e4.',
  'white:Be2': 'Phát triển Tượng chắc chắn, tránh bị ghim và chuẩn bị nhập thành sớm.',
  'white:Bg5': 'Ghim chặt quân Đen trên đường chéo h4–d8, tạo áp lực chiến thuật trực diện vào d5 và f6.',
  'white:Bh6#': 'Chiếu bí kinh điển Khai cuộc Anh! Sau pha thí Hậu Qxd4!! và Nf6+, Tượng h6 khóa chết Vua Đen!',
  'white:Qc2': 'Đặt Hậu c2 bảo vệ Mã c3 tránh bị đôi tốt (khi Đen đi …Bb4) và kiểm soát cột c nửa mở.',
  'white:Qd3': 'Đặt Hậu ở d3 né đường chéo Tượng g7, nhường d1 cho Xe và kiểm soát đường ngang hàng 3.',
  'white:Rd1': 'Đưa Xe ra cột d mở tạo sức ép trực diện lên tốt lạc hậu d6 của Đen.',
  'white:Nd5': 'Cắm Mã vào tiền đồn vàng d5 — trái tim chiến lược của toàn bộ Khai cuộc Anh!',
  'white:Nd4': 'Rút Mã về trung tâm d4 tránh bị tốt e4 đuổi, sẵn sàng sang c2 hoặc b5.',
  'white:Nc2': 'Lùi Mã về c2 giữ vững trung tâm và chuẩn bị đuổi Tượng b4 bằng a3.',
  'white:Ng5': 'Phóng Mã g5 tấn công thẳng tốt e4 vừa tiến quá sớm của Đen.',
  'white:Ndb5': 'Nhảy Mã b5 uy hiếp d6 và c7, khai thác điểm yếu trung tâm khi Hậu Đen ra b6 sớm.',
  'white:Ne4': 'Cắm Mã vào ô trung tâm e4, vừa mở lại đường chéo Tượng g2 vừa nhắm vào c5/d6!',
  'white:Nd2': 'Xoay Mã d2 mở thông đường chéo Tượng g2 và sẵn sàng chuyển sang c4 hoặc e4.',
  'white:h3': 'Phòng ngừa …Bg4/…Ng4 và chuẩn bị cho kế hoạch đẩy f4 bên cánh vua.',
  'white:f3': 'Đánh trực diện vào tốt nhô e4 để phá tan trung tâm và mở cột f cho Xe!',
  'white:f4': 'Đòn phá cánh vua kinh điển của Hệ Botvinnik — mở cột f tấn công thành Vua Đen!',
  'white:e5': 'Đẩy tốt e5 đuổi Mã f6 mất nhịp ngay khai cuộc và cướp không gian trung tâm!',
  'white:d5': 'Đóng chặt trung tâm để giành không gian lớn và mở chiến dịch tấn công cánh hậu.',
  'white:cxd5': 'Đổi tốt c4 lấy tốt d5 — Trắng đổi tốt cánh lấy tốt trung tâm Đen và mở cột c cho Xe!',
  'white:bxc3': 'Ăn lại bằng tốt b để kéo thêm tốt về trung tâm (hỗ trợ d4) và mở cột b cho Xe!',
  'white:Qxc3': 'Ăn lại bằng Hậu giữ cấu trúc tốt cánh hậu nguyên vẹn và tạo áp lực trên đường chéo a1–h8.',
  'white:Qxd4': 'Ăn lại bằng Hậu chiếm lĩnh trung tâm (hoặc tung đòn thí Hậu sắc bén khi Đen mắc bẫy!).',
  'white:Nxd4': 'Ăn lại ở d4 bằng Mã, đặt Mã ở trung tâm kiểm soát toàn bàn cờ.',
  'white:exf6': 'Ăn Mã f6 trong biến Mikénas–Carls để phá cấu trúc tốt và tranh chấp không gian trung tâm.',
  'white:exd4': 'Ăn lại ở d4 bằng tốt e để mở cột e nửa mở và dựng thế đối xứng thuận lợi cho cặp Tượng Trắng!',
  'white:exd5': 'Ăn tốt d5 mở trung tâm khi Đen đẩy sớm, sẵn sàng giữ nhịp chủ động.',
  'white:exf5': 'Ăn tốt f5 giải tỏa áp lực cánh vua và chuẩn bị phản kích trung tâm bằng f4/d4.',
  'white:Nf6+': 'Chiếu chĩa Vua Đen vào góc f8 — dọn đường cho nước Bh6# chiếu bí không thể đỡ!',
  'white:Nxd5': 'Ăn lại bằng Mã chiếm ô d5 mạnh và kiểm soát cả hai cánh.',
  'white:Bxd4': 'Ăn lại ở d4 bằng Tượng giữ sức ép đường chéo dài.',

  // === BLACK RESPONSES ===
  'black:e5': 'Đen chọn Sicilia Đảo ngược — chiếm ngay trung tâm e5 và thách thức cấu trúc cánh của Trắng.',
  'black:c5': 'Đen chọn Khai cuộc Anh Đối xứng — sao chép cấu trúc để tranh ô d4 với Trắng.',
  'black:Nf6': 'Đen phát triển Mã linh hoạt, chưa vội chốt cấu trúc tốt (có thể chuyển sang Ấn Độ Vua, Nimzo hoặc Đối xứng).',
  'black:e6': 'Đen chọn biến Agincourt chắc chắn, chuẩn bị đẩy …d5 hoặc đưa Tượng sang b4.',
  'black:c6': 'Đen chọn Anglo–Slav chắc chắn, chuẩn bị dựng tường …d5.',
  'black:g6': 'Đen fianchetto ngay (Rắn Lớn / Phòng thủ Hiện đại) để đối đầu trên đường chéo dài.',
  'black:f5': 'Đen chọn Phòng thủ Hà Lan, tranh giành ô e4 từ cánh vua.',
  'black:b6': 'Đen chơi Phòng thủ Anh (1…b6) chuẩn bị đặt Tượng b7 nhắm thẳng e4 và g2.',
  'black:Nc6': 'Đen phát triển Mã bảo vệ e5/c5 và kiểm soát chặt ô d4.',
  'black:d5': 'Đen phản kích trực diện trung tâm, tìm cách mở ván đấu sớm.',
  'black:d6': 'Đen củng cố vững chắc tốt e5 và mở đường cho Tượng c8.',
  'black:Bg7': 'Đen hoàn tất fianchetto đặt Tượng rồng g7 đối đầu trực tiếp với Tượng g2 của Trắng.',
  'black:Be7': 'Đen phát triển Tượng cánh vua chắc chắn để chuẩn bị nhập thành an toàn.',
  'black:Bb4': 'Đen ghim Mã c3, tìm cách làm đôi tốt c hoặc gây áp lực lên trung tâm.',
  'black:Bc5': 'Đen phát triển Tượng tích cực nhắm xuống ô f2 và kiểm soát d4.',
  'black:Be6': 'Đen phát triển Tượng c8 kiểm soát c4/d5 và liên kết hai Xe.',
  'black:Bb7': 'Đen đặt Tượng lên đường chéo dài a8–h1 gây sức ép lên trung tâm Trắng.',
  'black:Bd6': 'Đen đặt Tượng d6 bảo vệ e5 và hướng về cánh vua Trắng.',
  'black:O-O': 'Đen nhập thành an toàn và chuẩn bị đẩy tốt phản công.',
  'black:Nb6': 'Mã Đen rút về b6 để tránh bị đổi và giữ áp lực gián tiếp lên c4.',
  'black:Nc7': 'Mã Đen lui về c7 (biến Rubinstein) để tránh bị đổi nhưng hơi chậm nhịp phát triển.',
  'black:Nge7': 'Đen đưa Mã qua e7 để tránh chắn Tượng g7 và chuẩn bị đẩy …f5 hoặc …d5.',
  'black:Ne7': 'Đen xoay Mã sang e7 củng cố trung tâm và tránh bị ghim.',
  'black:Nbd7': 'Đen phát triển Mã d7 giữ vững cấu trúc tốt (thế Nhím hoặc Slav).',
  'black:Nh5': 'Đen đẩy Mã sang biên để dọn đường cho tốt …f5 phản công cánh vua.',
  'black:Ng8': 'Mã Đen buộc phải lùi về ô xuất phát g8 sau cú đẩy e5 đầy uy lực của Mikénas–Carls!',
  'black:Na5': 'Đen đẩy Mã ra biên nhắm vào tốt c4.',
  'black:Qe7': 'Đen đưa Hậu lên e7 kiểm soát e5 và chuẩn bị mở trung tâm bằng …d5.',
  'black:Qb6': 'Đen đưa Hậu lên b6 gây áp lực lên tốt b2 và Mã d4.',
  'black:Qd7': 'Đen nối hai Xe và chuẩn bị đẩy Tượng sang h3 đổi Tượng g2.',
  'black:Re8': 'Đen đặt Xe sau tốt e để chuẩn bị đẩy …e4 tấn công.',
  'black:Rb8': 'Đen đưa Xe ra cột b chuẩn bị phản công bằng …b5.',
  'black:a5': 'Đen chặn trước đòn b4 của Trắng bên cánh hậu.',
  'black:a6': 'Đen chuẩn bị …b5 mở rộng không gian cánh hậu (đặc trưng thế Nhím).',
  'black:f6': 'Đen dựng rào chắc chắn bảo vệ tốt e5 và ngăn Ng5.',
  'black:e4': 'Đen đẩy e4 đuổi Mã f3 để tranh giành không gian trung tâm.',
  'black:d4': 'Đen đẩy d4 cắt ngang trung tâm trong biến Mikénas–Carls sắc bén.',
  'black:cxd4': 'Đen đổi tốt c lấy d4 để mở đường chéo cho Tượng g7.',
  'black:exd4': 'Đen ăn tốt d4 mở trung tâm — coi chừng Mã Trắng nhảy Nd5!',
  'black:exd5': 'Đen ăn lại tốt d5 để cân bằng vật chất.',
  'black:cxd5': 'Đen ăn lại bằng tốt c giữ trung tâm.',
  'black:gxf5': 'Đen ăn lại bằng tốt g mở cột g nhưng làm hở thành Vua!',
  'black:Nxd5': 'Đen ăn lại bằng Mã vào ô trung tâm d5.',
  'black:Nxd4': 'Đen ăn đổi Mã tại d4 để giảm áp lực trung tâm.',
  'black:Nxc3': 'Đen đổi Mã ở c3 để tránh bị mất nhịp trước Bg2.',
  'black:Bxc3': 'Đen đổi Tượng lấy Mã c3 nhằm làm hỏng cấu trúc tốt cánh hậu Trắng.',
  'black:Bxd4': 'Đen ham ăn Mã d4 bằng Tượng — mắc thẳng bẫy thí Hậu Qxd4!! chiếu bí của Trắng!',
  'black:dxc3': 'Đen ăn Mã c3 trong biến Mikénas–Carls, mở đường cho cuộc chiến cực sắc.',
  'black:Qxf6': 'Đen ăn lại tốt f6 bằng Hậu nhưng để Trắng chiếm trọn trung tâm bằng d4.',
  'black:Kf8': 'Vua Đen buộc chạy f8 (hết ô khác!) và lập tức dính nước Bh6# chiếu bí!',
}

const exactNotes: Record<string, string> = {
  'white:Bg5 Nge7:Nxd4':
    'Chớp ngay thời cơ! Nếu Đen ham ăn …Bxd4?? sẽ dính tuyệt kỹ thí Hậu Qxd4!! Nxd4 Nf6+ Kf8 Bh6#!',
  'white:Nxd4 Bxd4:Qxd4':
    'TUYỆT KỸ THÍ HẬU KHAI CUỘC ANH! Nếu …Nxd4 thì Nf6+ Kf8 Bh6# chiếu bí không thể đỡ!',
  'white:Bg2 Bg7:e4':
    'Đóng dấu Hệ thống Botvinnik (c4–d3–e4 + Bg2)! Khống chế vĩnh viễn ô d5 và mở hai hướng đánh b4 hoặc f4.',
  'white:O-O O-O:d4':
    'Đòn phá đối xứng chuẩn GM! Mở trung tâm đúng lúc để giành ưu thế không gian và cột mở trước Đen.',
  'white:Nc3 e6:e4':
    'Đòn Mikénas–Carls sắc bén! Từ chối Nimzo–Ấn Độ và lập tức chiếm trọn trung tâm bằng e4.',
  'white:Nxd5 Bg2:Nb6': 'Đen rút Mã b6 né đổi quân (biến Rồng Đảo ngược).',
  'white:f5 exf5:gxf5': 'Đen ăn lại bằng tốt g nhưng làm hở thành Vua cánh vua.',
}

const alternatives: Record<string, string[]> = {
  '': ['c4', 'e4', 'd4', 'Nf3'],
  'c4 e5': ['Nc3', 'g3', 'Nf3'],
  'c4 c5': ['Nc3', 'Nf3', 'g3'],
  'c4 Nf6': ['Nc3', 'Nf3', 'g3'],
  'c4 e5 Nc3 Nf6': ['Nf3', 'g3', 'e3'],
  'c4 e5 Nc3 Nf6 Nf3 Nc6': ['g3', 'e3', 'd4'],
  'c4 e5 Nc3 Nc6 g3 g6 Bg2 Bg7': ['d3', 'e4', 'Rb1', 'Nf3'],
  'c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7': ['Nf3', 'e4', 'e3', 'Rb1'],
}

const traps: Record<string, [string, string, string]> = {
  'c4 e5 Nc3 Nf6 g3 d5': [
    'Nxd5',
    'Ăn ngay bằng Mã trước sẽ bị Đen đổi Nxd5 rồi tung Qxd5! chĩa thẳng Xe góc h1!',
    'Nxd5 cxd5 Qxd5',
  ],
  'c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bb4 Bg2 O-O O-O e4': [
    'Nd4',
    'Rút Mã vào d4 lúc này biếu không quân Mã cho …Nxd4! Hãy nhảy Ng5 tấn công thẳng tốt e4.',
    'Nxd4',
  ],
  'c4 e5 Nc3 Nc6 Nf3 g6 d4 exd4 Nd5 Bg7 Bg5 Nge7': [
    'Nf6+',
    'Đừng vội chiếu Nf6+ sớm khi chưa ăn Nxd4! Đen đổi Bxf6 Bxf6 sẽ thoát bẫy thí Hậu.',
    'Bxf6 Bxf6 O-O',
  ],
}

export function englishSteps(seq: string[], goal: string): OpeningMoveStep[] {
  const board = new Chess()
  return seq.map((san, i) => {
    const key = seq.slice(0, i).join(' '),
      prev2 = seq.slice(Math.max(0, i - 2), i).join(' '),
      mover: Side = i % 2 ? 'black' : 'white',
      trap = traps[key]
    const target = san.match(/[a-h][1-8]/)?.[0]
    const thinking =
      exactNotes[`${mover}:${prev2}:${san}`] ??
      sideNotes[`${mover}:${san}`] ??
      goal
    const before = new Chess(board.fen())
    const move = board.move(san)
    const after = new Chess(board.fen())
    const visuals = buildOpeningVisuals({
      before,
      after,
      move,
      mover,
      prev2,
      goal: thinking,
    })
    return {
      san,
      actor: mover === 'white' ? 'user' : 'opponent',
      goal: thinking,
      thinking: goal,
      hintText: target
        ? 'Tìm nước hướng đến ' + target + '.'
        : 'Đưa vua về nơi an toàn.',
      visuals,
      acceptableAlternatives: alternatives[key]
        ?.filter((a) => a !== san)
        .map((a) => ({
          san: a,
          note: sideNotes[`${mover}:${a}`] ?? 'Một cách triển khai hợp lý khác.',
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

export function englishChapter(
  id: string,
  title: string,
  rows: Row[],
): UnitDefinition {
  const prefix = 'english-w-'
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
          side: 'white',
          summaryPlan: body,
          moves: englishSteps(words(line), body),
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
