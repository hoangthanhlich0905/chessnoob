import { Chess } from 'chess.js'
import type { OpeningMoveStep, OpeningVariation } from '@models/opening.types'
import type { Side } from '@models/chess.types'
import type { UnitDefinition } from '@models/track.types'
import { words } from '@engine/chess-core'
import { buildOpeningVisuals } from '../../visuals'

const sideNotes: Record<string, string> = {
  // === BLACK MOVES (Modern Defense) ===
  'black:g6': 'Phòng thủ Hiện đại (1…g6)! Tạm nhường trung tâm cho Trắng để mở đường fianchetto Tượng Rồng g7 bắn phá từ xa.',
  'black:Bg7': 'Đặt Tượng Rồng lên đường chéo vàng h8–a1 — linh hồn của Phòng thủ Hiện đại, ngắm thẳng d4 và cánh hậu Trắng!',
  'black:d6': 'Củng cố ô e5, mở đường cho Tượng c8 và giữ quyền chọn giữa …c5, …e5 hay …a6–…b5.',
  'black:a6': 'Chìa khóa Tiger’s Modern! Tránh đẩy …Nf6 sớm (để Trắng không có e5 đuổi nhịp) và chuẩn bị bão tốt cánh hậu …b5!',
  'black:b5': 'Phóng tốt b5 lấn đất cánh hậu, mở ổ Bb7 bắn thẳng trung tâm e4 và sẵn sàng đẩy …b4 đuổi Mã c3!',
  'black:b4': 'Đẩy tốt b4 đuổi Mã c3 khỏi trung tâm để làm lung lay hoàn toàn điểm bảo vệ của tốt e4!',
  'black:Bb7': 'Đặt Tượng thứ hai lên đường chéo dài a8–h1 — cặp Tượng đôi fianchetto kẹp chặt cả trung tâm Trắng!',
  'black:Nd7': 'Phát triển Mã d7 hỗ trợ cả hai đòn phá trung tâm …c5 và …e5 mà KHÔNG chặn đường chéo Tượng g7!',
  'black:c5': 'Cú đấm phá trung tâm kiểu Sicilia! Tấn công trực diện tốt d4 và mở đường chéo cho Tượng g7 bùng nổ!',
  'black:c6': 'Hệ Gurgenidze / khung linh hoạt: bảo vệ d5, chuẩn bị phản kích …d5 hoặc mở đường cho …b5 và …Qa5.',
  'black:d5': 'Phản công trực diện trung tâm theo kiểu Caro–Kann lai Hiện đại, thách thức ngay trung tâm e4–d4 của Trắng.',
  'black:e5': 'Cú đấm phá trung tâm kiểu Ấn Độ Vua — thách thức d4 và mở không gian cho quân Đen hoạt động!',
  'black:e6': 'Giữ cấu trúc chắc chắn kiểu Hà Mã (Hippo) kiểm soát d5–f5, chuẩn bị …Ne7 mà không tạo điểm yếu.',
  'black:b6': 'Thiết lập đôi Tượng fianchetto kiểu Pháo đài Hà Mã — kiên cố tuyệt đối và chờ thời phản công!',
  'black:h5': 'Chặn đứng bão tốt h4–h5 của Đòn 150! Khóa chặt cánh vua không cho Trắng mở cột h.',
  'black:h6': 'Củng cố g5 trong Pháo đài Hà Mã, tránh bị Tượng/Mã Trắng xâm nhập.',
  'black:f5': 'Đòn phản công táo bạo đánh thẳng trung tâm e4 và mở đường cho Tượng g7 cùng Xe f8!',
  'black:a5': 'Chặn đòn mở rộng cánh hậu a4–a5 của Trắng và giữ vững cấu trúc tốt.',
  'black:Nf6': 'Đưa Mã ra f6 đúng thời điểm (sau khi đã vô hiệu hóa đòn e5) để gây áp lực trực tiếp lên e4.',
  'black:Ne7': 'Đặt Mã e7 để KHÔNG chắn đường chéo Tượng g7 và sẵn sàng đẩy …f5 hoặc xoay sang c6/g6!',
  'black:Nh6': 'Xoay Mã qua h6–f5 (biến Gurgenidze) đánh thẳng vào điểm yếu d4 và giữ cột f mở!',
  'black:Nc6': 'Phát triển Mã c6 gây sức ép tối đa lên ô d4 phối hợp cùng Tượng g7!',
  'black:Nbc6': 'Phát triển Mã cánh hậu hỗ trợ đòn phá …d5/…f5 mà vẫn giữ thoáng cho Tượng g7.',
  'black:Na6': 'Mã a6 né chắn đường chéo Tượng g7 và sẵn sàng nhảy vào c7–b5 hoặc c5!',
  'black:Na5': 'Điều Mã a5 nhắm trực diện vào tốt yếu c4 của Trắng trong cấu trúc Benoni.',
  'black:Nce7': 'Rút Mã về e7 giữ trung tâm d5 vững chắc và chuẩn bị tung đòn phá …f5 quen thuộc!',
  'black:Nbd7': 'Phát triển Mã d7 giữ vững tốt e5 và tránh bị ghim trên đường chéo dài.',
  'black:Bg4': 'Ghim chặt Mã f3 vào Hậu (hoặc đổi lấy Mã) để cướp quyền kiểm soát ô trung tâm d4!',
  'black:Bxh6': 'Chớp ngay sai lầm! Vì Đen chưa đi …Nf6 nên Mã g8 vẫn canh h6 — sau Qxh6?? Đen ăn gọn Nxh6!',
  'black:Nxh6': 'Thu hoạch trọn một quân Hậu (hoặc Tượng)! Phần thưởng xứng đáng cho việc trì hoãn …Nf6 trong Phòng thủ Hiện đại!',
  'black:Bxc3+': 'Đổi Tượng lấy Mã c3 có chiếu (biến Pterodactyl / Benoni) làm vỡ nát cấu trúc tốt cánh hậu Trắng!',
  'black:Bxf3': 'Loại bỏ quân Mã f3 bảo vệ ô d4 — chuẩn bị cắm Mã vào d4 ngay nước tiếp theo!',
  'black:Qa5': 'Đòn Hậu Pterodactyl trứ danh! Ghim Mã c3 vào Vua e1 và tấn công kép tốt c5 lẫn e4!',
  'black:Qb6': 'Đưa Hậu lên b6 đánh ngay vào điểm yếu b2 do Tượng f4 bỏ lại trong Hệ thống London!',
  'black:Qxc5': 'Thu hồi tốt c5 bằng Hậu chủ động, giữ áp lực mạnh lên đường chéo a7–g1 và cánh hậu Trắng.',
  'black:Rc8': 'Đặt Xe lên cột c chuẩn bị tung đòn phá …c5 đánh sập thành Vua nhập thành xa O-O-O của Trắng!',
  'black:O-O': 'Nhập thành an toàn khi thành Vua đã vững chắc hoặc Trắng chưa kịp mở cột h.',
  'black:dxe4': 'Đổi tốt trung tâm e4 để mở đường phản công cho quân nhẹ Đen.',
  'black:cxd4': 'Đổi tốt cánh c5 lấy tốt trung tâm d4 — mở cột c cho Xe và dọn sạch đường chéo cho Tượng g7!',

  // === WHITE MOVES ===
  'white:e4': 'Trắng lập tức chiếm trung tâm e4 — Đen vui vẻ để Trắng dựng mục tiêu rồi phản kích sau.',
  'white:d4': 'Trắng dựng cặp tốt trung tâm cổ điển e4–d4 (hoặc mở đầu 1. d4).',
  'white:c4': 'Trắng mở rộng trung tâm 3 tốt (Hệ Averbakh / 1. c4) nhằm kẹp chặt không gian Đen.',
  'white:Nc3': 'Trắng phát triển Mã c3 bảo vệ e4 và kiểm soát d5 — ngã ba chính của Phòng thủ Hiện đại.',
  'white:Nf3': 'Trắng phát triển Mã cánh vua chắc chắn (biến Cổ điển hoặc 1. Nf3 Réti).',
  'white:Be3': 'Trắng mở màn Đòn Tấn công 150 — chuẩn bị Qd2, O-O-O và đẩy bão tốt h4–h5!',
  'white:Qd2': 'Trắng ghép pháo Tượng e3 + Hậu d2 nhằm đổi Tượng Rồng g7 bằng Bh6 và nhập thành xa.',
  'white:f3': 'Trắng củng cố chắc e4, chặn …Ng4 và chuẩn bị phóng bão tốt g4–h4!',
  'white:f4': 'Đòn Tấn công Áo (4. f4)! Trắng dựng trung tâm khổng lồ 3 tốt e4–d4–f4 định đẩy e5 nghiền nát Đen.',
  'white:h4': 'Trắng lao tốt h4 lên mở cột h đánh cánh vua ngay lập tức!',
  'white:g4': 'Trắng đánh đòn sắc g4 (Săn Hổ) muốn đẩy nhanh h4–h5 trước khi Đen kịp phản công cánh hậu.',
  'white:a4': 'Trắng cố chặn đòn mở rộng …b5 của Tiger’s Modern — Đen lập tức đẩy …b4 đuổi Mã c3!',
  'white:O-O-O': 'Trắng nhập thành xa — cuộc đua tấn công hai cánh ngược chiều chính thức bùng nổ!',
  'white:O-O': 'Trắng nhập thành gần an toàn trước khi chọn hướng đánh trung tâm.',
  'white:Be2': 'Trắng chọn hướng Cổ điển chắc chắn bảo vệ g4 và chuẩn bị nhập thành gần.',
  'white:Bd3': 'Trắng đặt Tượng d3 bảo vệ tốt e4 và nhắm sang cánh vua Đen.',
  'white:Bc4': 'Trắng đặt Tượng c4 nhắm thẳng điểm yếu f7 (kiểu Tấn công Ý chống Hiện đại).',
  'white:Bg5': 'Trắng đẩy Tượng g5 gây áp lực lên ô e7 và d8.',
  'white:Bf4': 'Trắng chọn Hệ thống London chắc chắn (2. Bf4) kiểm soát trung tâm e5.',
  'white:Bh6': 'Trắng vội vàng đưa Tượng lên h6 đổi Tượng g7 mà quên mất Mã g8 của Đen vẫn đang canh ô h6!',
  'white:Bd2': 'Trắng chắn nước chiếu/ghim …Qa5 bằng Tượng d2.',
  'white:Bb2': 'Trắng đặt Tượng b2 (biến 1. b3 Nimzo–Larsen) nhắm thẳng về phía cánh vua Đen.',
  'white:Bg2': 'Trắng fianchetto g3–Bg2 đối đầu trực tiếp với Tượng g7 trên đường chéo dài.',
  'white:g3': 'Trắng mở ổ fianchetto g3 để phòng thủ vững chắc và kiểm soát đường chéo h1–a8.',
  'white:b3': 'Trắng khai cuộc Nimzo–Larsen (1. b3) — Đen không đi …g6 vội mà chiếm ngay e5!',
  'white:e3': 'Trắng củng cố vững chắc tốt d4 (cấu trúc London/Colle).',
  'white:c3': 'Trắng dựng tam giác tốt c3–d4 chắc chắn giữ trung tâm.',
  'white:d3': 'Trắng giữ cấu trúc đóng chắc chắn (kiểu Khai cuộc Anh / Réti).',
  'white:h3': 'Trắng mở ô thoát cho Tượng f4 tránh bị …Nh5 đuổi hoặc ngăn …Bg4.',
  'white:e5': 'Trắng đẩy tốt e5 đóng trung tâm hoặc định đuổi quân Đen — tạo cơ hội cho Đen phản công …c5/…h5!',
  'white:d5': 'Trắng đóng chặt trung tâm d5 giành không gian — đúng lúc Đen tung đòn phản công cánh bằng …f5 hoặc …c5!',
  'white:Qe2': 'Trắng đưa Hậu lên e2 nối hai Xe và hỗ trợ đẩy e5.',
  'white:Qd4': 'Trắng đưa Hậu lên trung tâm d4 tấn công Xe h8 và tốt g7 sau khi Đen đổi …Bxc3+.',
  'white:Re1': 'Trắng đặt Xe cột e củng cố e4 và chuẩn bị rút Tượng về f1.',
  'white:Bf1': 'Trắng rút Tượng về f1 bảo vệ chắc chắn cánh vua trước khi mở cuộc đánh trung tâm.',
  'white:Nh3': 'Trắng phát triển Mã qua h3 để không chắn tốt f3 và chuẩn bị nhảy f4.',
  'white:Nge2': 'Trắng đưa Mã e2 hỗ trợ c3 và giữ đường cho tốt f3–g4.',
  'white:Nd1': 'Mã Trắng bị …b4 đuổi phải lùi về hàng 1 — chiến thắng nhịp cực đẹp cho cánh hậu Đen!',
  'white:dxc5': 'Trắng ăn tốt c5 mở đường cho biến Pterodactyl cực kỳ sôi động!',
  'white:bxc3': 'Trắng buộc ăn lại bằng tốt b để lại cặp tốt chồng c3–c5 làm mục tiêu cho Hậu Đen!',
  'white:Nxd4': 'Trắng ăn lại ở d4 bằng Mã, chuyển sang thế cờ mở gần giống Sicilia Rồng.',
  'white:Nxe4': 'Trắng ăn lại tốt e4 bằng Mã trung tâm (biến Gurgenidze).',
  'white:exd4': 'Trắng ăn lại ở d4 bằng tốt e để mở cột e nửa mở.',
  'white:Qxh6': 'Trắng tự động ăn lại Tượng h6 theo thói quen Pirc — quên mất Mã g8 Đen đang canh sẵn h6!',
  'white:Qxf3': 'Trắng ăn lại Tượng bằng Hậu nhưng để lộ ô trung tâm d4 cho Mã Đen nhảy vào!',
}

const exactNotes: Record<string, string> = {
  'black:Qd2 Nd7:Bxh6':
    'Bẫy kinh điển của Phòng thủ Hiện đại! Vì Đen CHƯA đi …Nf6, Mã g8 đang canh sẵn h6 — nếu Trắng ăn Qxh6?? sẽ mất trắng Hậu!',
  'black:Bh6 Bxh6:Nxh6':
    'Ăn trọn Hậu Trắng! Đây chính là lý do chí mạng giải thích vì sao Phòng thủ Hiện đại trì hoãn …Nf6 lâu hơn Phòng thủ Pirc.',
  'black:Qd2 b5:h5':
    'Nước chặn bão tốt sống còn! Sau 6. h4, Đen lập tức chơi 6…h5 khóa chết cột h để thoải mái công cánh hậu.',
  'black:c5 dxc5:Qa5':
    'Đòn Hậu Pterodactyl sắc bén! Vừa ghim Mã c3, vừa đe dọa lấy lại tốt c5 với nhịp phát triển tuyệt đẹp.',
  'black:c5 dxc5:Bxc3+':
    'Đổi Tượng lấy Mã c3 trước rồi mới tung …Qa5! Làm tan nát cấu trúc tốt cánh hậu của Trắng ngay nước 5.',
  'black:Nc3 c6:d5':
    'Cú đấm Gurgenidze! Tạm thời biến bàn cờ thành Phòng thủ Pháp/Caro–Kann nhưng Tượng Đen đã đứng sẵn trên ô vàng g7!',
  'black:d4 Bg7:a6':
    'Bước vào hệ Tiger’s Modern nổi tiếng của GM Tiger Hillarp Persson: chuẩn bị …b5 đánh úp cánh hậu Trắng!',
  'black:f4 a6:b5':
    'Không hề nao núng trước trung tâm 3 tốt Áo! Đen lập tức tung …b5–…Bb7–…c5 đánh sập gốc tốt d4–e4.',
  'black:b3:e5':
    'Lưu ý cực quan trọng! Gặp 1. b3 đừng đi máy móc 1…g6 (vì 2. Bb2 sẽ đè đường chéo dài). Hãy chiếm ngay 1…e5!',
}

const alternatives: Record<string, string[]> = {
  e4: ['g6', 'c5', 'e5', 'e6', 'c6'],
  d4: ['g6', 'Nf6', 'd5'],
  c4: ['g6', 'e5', 'c5', 'Nf6'],
  'e4 g6 d4 Bg7 Nc3': ['d6', 'c6', 'c5'],
  'e4 g6 d4 Bg7 Nc3 d6 Be3': ['a6', 'c6', 'Nf6'],
  'e4 g6 d4 Bg7 Nc3 d6 f4': ['a6', 'c5', 'Nf6'],
  'e4 g6 d4 Bg7 c4 d6 Nc3': ['Nc6', 'e5', 'Nd7'],
}

const traps: Record<string, [string, string, string]> = {
  'e4 g6 d4 Bg7 Nc3 d6 Be3 a6 Qd2': [
    'Nf6',
    'Nếu vội …Nf6 ở đây (rồi nhập thành sớm), Trắng đi Bh6 đổi mất Tượng Rồng g7 và mở cột h rất nhanh. Đẩy ngay …b5 phản công cánh hậu trước!',
    'Bh6 Bxh6 Qxh6',
  ],
  'e4 g6 d4 Bg7 Nc3 d6 Be3 a6 Qd2 b5 h4': [
    'Nf6',
    'Bỏ mặc tốt h4 lao lên h5 sẽ mở toang cột h vào thành Vua! Chặn ngay bằng …h5 để khóa cánh vua.',
    'h5 Nxh5 Rxh5',
  ],
  'e4 g6 d4 Bg7 Nc3 c5 dxc5': [
    'Bxc3+',
    'Đổi …Bxc3+ cũng là một biến phụ hay (sẽ học ở bài cạm bẫy), nhưng ở bài Pterodactyl chính hãy tung …Qa5 trước để giữ cặp Tượng!',
    'bxc3 Qa5 Qd4',
  ],
}

export function modernSteps(seq: string[], goal: string): OpeningMoveStep[] {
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
      actor: mover === 'black' ? 'user' : 'opponent',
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

export function modernChapter(
  id: string,
  title: string,
  rows: Row[],
): UnitDefinition {
  const prefix = 'modern-b-'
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
          side: 'black',
          summaryPlan: body,
          moves: modernSteps(words(line), body),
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
