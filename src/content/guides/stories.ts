import type { Track } from '@models/track.types'
export type Diagram = {
  position: string
  moves: string[]
  side?: 'black' | 'white'
  targets?: string[]
  label: string
  changeSide?: { after: number; label: string; targets: string[] }
}
export type Art = 'knight' | 'clock' | 'review' | 'radar' | 'path' | Diagram
export type Frame = { kicker: string; title: string; body: string; art: Art }
const board = (
  position: string,
  moves: string,
  label: string,
  targets: string[] = [],
  side: Diagram['side'] = 'white',
): Diagram => ({ position, moves: moves.split(' '), label, targets, side })
const fork = board('4k3/8/8/8/1N6/8/8/4K3 w - - 0 1', 'Nc6', 'Mã lên c6', [
  'e7',
  'd8',
])
const pair = board(
  '3q3k/8/8/4N3/8/8/8/6K1 w - - 0 1',
  'Nf7+',
  'Một nước, hai mục tiêu',
  ['d8', 'h8'],
)
const italian = board('', 'e4 e5 Nf3 Nc6 Bc4', 'Tượng c4 nhắm vào f7', ['f7'])
const bothSides: Diagram = {
  ...board('', 'e4 e5 Nf3 Nc6 Bc4 Bc5', 'Tượng đen nhắm vào f2', ['f2']),
  changeSide: { after: 5, label: italian.label, targets: ['f7'] },
}
const response = board(
  'e4 e5 Nf3 Nc6 Bc4',
  'Bc5 c3 Nf6',
  'Đen gây sức ép lên e4',
  ['e4'],
  'black',
)
const mate = board(
  '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1',
  'Ra8#',
  'Xe lên a8 · Chiếu bí',
  ['g8'],
)
const center = board('', 'e4 e5 Nf3 Nc6', 'Mã c6 bảo vệ tốt e5', ['e5'])
const defend = board(
  'e4 e5 Nf3 Nc6',
  'Nxe5 Nxe5',
  'Ăn tốt, mất mã',
  [],
  'black',
)
const pressure = board(
  'e4 e5 Bc4 Nc6 Qh5',
  'Nf6 Qxf7#',
  'Hậu và tượng phối hợp',
  ['e8'],
)
const shelter = board('e4 e5 Nf3 Nc6 Bc4 Bc5', 'O-O', 'Vua về g1, xe sang f1')
const blockade = board(
  '6k1/pp3ppp/5n2/8/3P4/8/PP3PPP/6K1 b - - 0 1',
  'Nd5',
  'Mã chặn trước tốt d4',
  [],
  'black',
)
const duo = board(
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6',
  'd4 exd4 cxd4',
  'Hai tốt cùng giữ trung tâm',
  ['c5', 'e5'],
)
const leap = board(
  '7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1',
  'b6 axb6 c6 bxc6 a6',
  'Đường tới ô phong cấp',
  ['a7'],
)
const bridge = board(
  '2K5/2P2k2/8/8/8/8/r7/3R4 w - - 0 1',
  'Rd4',
  'Xe chuẩn bị che chiếu',
)
const opera = board(
  'e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6',
  'Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#',
  'Morphy · Paris, 1858',
  ['e8'],
)
const quiet = board(
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6 Bb3 Ba7 Re1 O-O',
  'h3',
  'Tốt h3 kiểm soát g4',
  ['g4'],
)
const chase = board(
  'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5',
  'd5 exd5 Na5',
  'Mã a5 đuổi tượng',
  ['c4'],
  'black',
)
const twin = board(
  '6rk/6pp/8/4N3/8/8/8/6K1 w - - 0 1',
  'Nf7#',
  'Chiếu bí ngạt',
  ['h8'],
)
const scene = (
  kicker: string,
  title: string,
  body: string,
  art: Art,
): Frame => ({ kicker, title, body, art })
export const welcomeStory: Frame[] = [
  scene(
    'Chào mừng đến với',
    'ChessNoob',
    'Luyện cờ vua miễn phí cho người đã biết chơi và muốn bứt phá Elo — từ tư duy thực chiến, khai cuộc đến tàn cuộc.',
    'knight',
  ),
  scene(
    'Luyện tư duy',
    'Nhìn trước một nước',
    'Mã trắng nhảy lên f7, vừa chiếu vua vừa dọa bắt hậu. Đen phải cứu vua trước, nên Trắng có thể ăn hậu ở nước sau.',
    pair,
  ),
  scene(
    'Kho khai cuộc',
    'Chơi từ cả hai phía',
    'Trắng đưa tượng lên c4 nhắm vào f7. Khi bàn cờ xoay lại, hãy nhìn cách Đen đáp trả bằng tượng c5. Bạn có thể luyện riêng từng bên.',
    bothSides,
  ),
  scene(
    'Đấu trường giải đề',
    'Tìm nước kết thúc',
    'Vua đen bị ba tốt chặn đường. Chỉ cần một nước xe để chiếu bí. Khi làm đề, bạn sẽ tự đi quân rồi xem lại từng câu sai.',
    mate,
  ),
  scene(
    'Ôn tập',
    'Nhớ lâu hơn',
    'Những thế cờ bạn còn lúng túng sẽ trở lại sớm hơn. Mỗi ngày, mở Ôn tập để biết mình cần luyện lại những gì.',
    'review',
  ),
  scene(
    'Hồ sơ kỳ thủ',
    'Thấy mình tiến bộ',
    'Biểu đồ tám kỹ năng cho bạn thấy phần nào đã vững và phần nào cần luyện thêm để phá vỡ điểm nghẽn trình độ.',
    'radar',
  ),
  scene(
    'Lưu ý trước khi bắt đầu',
    'Dành cho người đã biết chơi cờ',
    'ChessNoob giúp người đã biết chơi bứt phá Elo bài bản. Nếu bạn mới bắt đầu từ số 0 và chưa biết bàn cờ hay cách đi quân, hãy làm quen trước qua Duolingo hoặc YouTube rồi quay lại đây nhé.',
    'path',
  ),
]
type Intro = [string, string, Art, string, string, Art, string, string, Art]
const courses: Record<string, Intro> = {
  basics: [
    'Từ ô cờ đầu tiên',
    'Làm quen sáu loại quân, cách bắt quân và cách giữ vua an toàn. Chạm quân rồi chạm ô đích, hoặc kéo thả quân.',
    'knight',
    'Thử đẩy một tốt',
    'Ở vị trí ban đầu, tốt có thể tiến hai ô nếu đường trống. Chạm tốt e2, rồi chạm e4 như trên hình.',
    board('', 'e4', 'Tốt từ e2 đến e4'),
    'Tới lượt bạn',
    'Đi theo mũi tên ở hai bài đầu. Sau đó, thử tự tìm nước đi. Nếu cần, bật Gợi ý nước đi. Mỗi bước đều được lưu.',
    'path',
  ],
  mindset: [
    'Giữ đầu óc tỉnh táo',
    'Tập nhận ra lúc nào bạn đang đi quá nhanh, khi nào nên nghỉ và cách học từ một ván vừa thua.',
    'clock',
    'Sau một ván thua',
    'Đừng vội đánh ván tiếp. Tự tìm hai bước ngoặt, rồi mới đối chiếu với máy. Chẳng hạn, tốt e5 này đã có mã c6 bảo vệ.',
    defend,
    'Xây một thói quen',
    'Đọc tình huống, tự chọn cách xử lý rồi lật thẻ để so sánh. Chọn mức nhớ thật của mình để nhận lịch ôn phù hợp.',
    'review',
  ],
  'mental-os': [
    'Dừng trước khi đi',
    'Học cách nhận ra đe dọa của đối thủ, đếm quân và kiểm tra an toàn trước khi chọn nước đi.',
    'clock',
    'Có nên ăn tốt e5?',
    'Mã trắng bắt tốt e5 nhưng mã đen ở c6 bắt lại ngay. Trước khi ăn một quân, hãy nhìn xem ai đang bảo vệ nó.',
    defend,
    'Tập nhìn từ phía đối thủ',
    'Trong bài thực hành, hãy tìm nước chiếu, bắt quân hoặc đe dọa mạnh nhất trên bàn. Nếu sai, xem diễn biến rồi thử lại.',
    pressure,
  ],
  'opening-principles': [
    'Đưa quân vào cuộc',
    'Tìm hiểu vì sao cần tranh trung tâm, phát triển quân nhẹ và đưa vua tới nơi an toàn.',
    'path',
    'Mỗi nước một nhiệm vụ',
    'Tốt e4 mở đường cho tượng. Mã f3 tấn công tốt e5. Đen đưa mã lên c6 để vừa phát triển quân vừa giữ tốt.',
    center,
    'Đưa vua về nơi an toàn',
    'Khi đường đã thông và đủ điều kiện, kéo vua từ e1 tới g1 để nhập thành gần. Xe sẽ tự chuyển sang f1.',
    shelter,
  ],
  tactics: [
    'Nhận ra đòn phối hợp',
    'Quan sát vua thiếu đường chạy, quân không được bảo vệ và những mục tiêu có thể bị tấn công cùng lúc.',
    'knight',
    'Một mã chĩa hai quân',
    'Mã tới f7 vừa chiếu vua h8 vừa tấn công hậu d8. Đen phải cứu vua trước và có thể mất hậu.',
    pair,
    'Tự tìm nước quyết định',
    'Trong bài, đi quân trực tiếp trên bàn cờ. Hãy tính cả nước đáp của đối thủ. Nếu mắc kẹt, chạm Gợi ý nước đi.',
    twin,
  ],
  'pawn-structures': [
    'Đọc bản đồ tốt',
    'Nhìn các chuỗi tốt để tìm ô yếu, đường mở cho xe và thời điểm thích hợp để đẩy tốt.',
    'path',
    'Chặn một tốt cô lập',
    'Tốt trắng d4 không có tốt c hoặc e bên cạnh. Đen đưa mã vào d5 để chặn đường tiến mà không sợ tốt bên cạnh đuổi.',
    blockade,
    'Tìm chỗ phá thế',
    'Khi đề yêu cầu tìm ô, chạm trực tiếp vào ô đó. Khi đề yêu cầu phá trung tâm, đi tốt và xem hình dạng thế trận sau chuỗi đổi.',
    duo,
  ],
  positional: [
    'Lập kế hoạch khi ván cờ yên ắng',
    'Tìm quân đứng kém, ô mà đối thủ muốn chiếm và điểm yếu có thể tấn công lâu dài.',
    'radar',
    'Ngăn một ý đồ',
    'Tượng đen muốn lên g4 để ghim mã f3. Tốt h3 của Trắng kiểm soát g4, khiến kế hoạch ấy khó thực hiện hơn.',
    quiet,
    'Chọn quân cần cải thiện',
    'Đọc mục tiêu của thế cờ. Đi nước thực hiện kế hoạch ấy rồi xem vì sao nó có ích. Nhiều khi một nước phòng ngừa rất đáng giá.',
    blockade,
  ],
  calculation: [
    'Nhìn một biến trong đầu',
    'Luyện gọi tên ô, hình dung đường đi và ghi nhớ vị trí các quân sau nhiều lượt trao đổi.',
    'clock',
    'Theo sát từng quân',
    'Mã b4 nhảy lên c6. Hãy hình dung nó rời b4 rồi tìm những ô nó có thể nhảy tới tiếp theo, chẳng hạn d8 và e7.',
    fork,
    'Tính trước, rồi mới đi',
    'Trong bài tính mù, đọc dãy nước, nhấn Ẩn biến và bắt đầu rồi chơi lại từ trí nhớ. Ứng dụng sẽ đi nước của đối thủ.',
    chase,
  ],
  endgames: [
    'Tận dụng từng nhịp',
    'Khi còn ít quân, vua có thể tham chiến. Học cách đẩy tốt thông, phối hợp xe và giữ hòa khi gặp bất lợi.',
    'clock',
    'Mở đường cho tốt biên',
    'Tốt b tiến trước để kéo tốt a đen lệch cột. Sau đó tốt c thí tiếp, mở đường cho tốt a trắng chạy thẳng lên.',
    leap,
    'Chơi đến khi hiểu',
    'Chạm ô then chốt, tự đi lại thế cờ rồi đấu thử với máy. Trong thế cầu Lucena, xe lên hàng tư để chuẩn bị che chiếu.',
    bridge,
  ],
  'master-games': [
    'Ngồi vào ghế kỳ thủ',
    'Đặt mình vào những thời khắc quan trọng trong ván mẫu. Bạn sẽ dự đoán nước tiếp theo và so sánh với biên bản.',
    'knight',
    'Hy sinh hậu để mở đường',
    'Ở ván Opera, Morphy thí hậu tại b8 để kéo mã khỏi d7. Xe trắng lập tức xuyên lên d8 chiếu bí.',
    opera,
    'Đoán nước có chủ đích',
    'Trước khi đi, tự hỏi bạn muốn cải thiện quân nào. Sau đó so sánh với lựa chọn của kỳ thủ. Đi khác biên bản chưa hẳn là sai.',
    center,
  ],
  'italian-white': [
    'Cầm Trắng trong ván Ý',
    'Học cách gây sức ép lên f7, giữ trung tâm và chọn thời điểm nhập thành. Tiến độ bên Trắng được lưu riêng.',
    italian,
    'Vì sao tượng đến c4?',
    'Từ c4, tượng nhắm thẳng vào f7. Nếu Đen lơ là, hậu có thể phối hợp với tượng để kết thúc ván cờ.',
    pressure,
    'Đi theo, rồi tự chơi lại',
    'Ở Học từng nước, đi theo mũi tên và đọc lý do. Sang Luyện thuộc, bạn tự nhớ nước đi. Có ba mức gợi ý khi cần.',
    shelter,
  ],
  'italian-black': [
    'Đối đầu khai cuộc Ý',
    'Cầm Đen, giữ f7 và tranh trung tâm thay vì chỉ chạy theo các đe dọa của Trắng. Bàn cờ xoay về phía bạn.',
    response,
    'Phản công khi mã áp sát',
    'Mã trắng tới g5 nhắm vào f7. Đen đánh d5 mở trung tâm, rồi đưa mã ra a5 để đuổi tượng c4.',
    chase,
    'Luyện từng lời đáp',
    'Chờ Trắng đi rồi tự đáp trên bàn. Nước hợp lệ ngoài biến có thể được ghi nhận là phương án khác. Nếu mắc bẫy, xem phản đòn và thử lại.',
    defend,
  ],
  personal: [
    'Bộ biến của bạn',
    'Bạn có thể luyện từng nhánh từ biên bản đã nhập. Màu quân khi nhập quyết định bên bạn cầm và lịch ôn.',
    'path',
    'Lần theo từng nhánh',
    'Mở một chương rồi chọn biến. Mũi tên chỉ nước tiếp theo, ghi chú của bạn xuất hiện bên cạnh bàn cờ.',
    center,
    'Tự kiểm tra trí nhớ',
    'Chọn Luyện thuộc để chơi lại khi không còn mũi tên. Dùng gợi ý nếu cần và quay lại Ôn tập khi biến đến hạn.',
    'review',
  ],
}
export function guideKey(t: Track) {
  return t.group === 'Cá nhân' ? 'personal' : t.id
}
export function guideStory(id: string): Frame[] {
  const x = courses[id]
  if (!x) return []
  return [
    scene('Mục tiêu', x[0], x[1], x[2]),
    scene('Ví dụ trên bàn', x[3], x[4], x[5]),
    scene('Cách luyện', x[6], x[7], x[8]),
  ]
}
