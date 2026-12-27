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
const bothSides: Diagram = {
  ...board(
    '',
    'd4 Nf6 c4 e6 Nc3 Bb4',
    'Đen ghim Mã c3, phản kích trung tâm',
    ['c3'],
  ),
  changeSide: {
    after: 5,
    label: 'Trắng chiếm trung tâm d4–c4',
    targets: ['d5', 'e4'],
  },
}
const openingPin = board(
  'd4 d5 c4 e6 Nc3 Nf6',
  'Bg5',
  'Tượng g5 ghim Mã f6, ép trung tâm d5',
  ['f6', 'd8'],
)
const openingCounter = board(
  'e4 c5 Nf3 d6 d4',
  'cxd4 Nxd4 Nf6',
  'Đen phản công trung tâm, ép tốt e4',
  ['e4'],
  'black',
)
const center = board('', 'e4 e5 Nf3 Nc6', 'Mã c6 bảo vệ tốt e5', ['e5'])
const defend = board(
  'e4 e5 Nf3 Nc6',
  'Nxe5 Nxe5',
  'Ăn tốt, mất mã',
  [],
  'black',
)
const threatCheck = board(
  'r1bq1rk1/ppp2ppp/2n2n2/3p4/1b1P4/2NB1N2/PPP2PPP/R1BQ1RK1 b - - 0 8',
  'Bg4',
  'Đọc ngay đe dọa ghim Mã f3',
  ['f3', 'd1'],
  'black',
)
const shelter = board(
  'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6',
  'O-O',
  'Vua về g1, Xe sẵn sàng cột e',
)
const blockade = board(
  '6k1/pp3ppp/5n2/8/3P4/8/PP3PPP/6K1 b - - 0 1',
  'Nd5',
  'Mã chặn trước tốt d4',
  [],
  'black',
)
const duo = board(
  'e4 c6 d4 d5 exd5 cxd5',
  'c4',
  'Đòn bẩy c4 đánh vào trung tâm d5',
  ['d5'],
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
  'd4 d5 c4 e6 Nc3 Nf6 Nf3 Be7',
  'h3',
  'Tốt h3 kiểm soát g4',
  ['g4'],
)
const calcLine = board(
  'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6',
  'Bg5 e6 f4',
  'Tính trước chuỗi 3 nước chủ động',
  ['e5'],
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
    'Hãy bắt đầu thiết lập',
    'Kế hoạch cải thiện Elo của bạn',
    'Dành cho người đã biết chơi cờ muốn vượt mốc chững Elo — học đúng trọng tâm thay vì đánh nhiều nhưng giậm chân tại chỗ.',
    'knight',
  ),
  scene(
    'Tập đúng chỗ yếu',
    'Biết rõ mình đang mất điểm ở đâu',
    'Nhìn thẳng vào sai lầm lặp lại trong các ván gần nhất để sửa tận gốc thay vì học dàn trải.',
    'clock',
  ),
  scene(
    'Tư duy thực chiến',
    'Hết biếu quân, hết bí ý tưởng',
    'Rèn phản xạ quét đe dọa, nhìn ra đòn chiến thuật như cú chĩa Mã f7 và biết cách chốt hạ cờ tàn.',
    pair,
  ),
  scene(
    'Hiểu sâu, nhớ chắc',
    'Áp dụng được ngay vào ván thật',
    'Hiểu rõ bản chất từng nước cờ thay vì học vẹt, để vào thực chiến tự nhìn ra nước đi chuẩn.',
    bothSides,
  ),
]

type Intro = [string, string, Art, string, string, Art, string, string, Art]
const courses: Record<string, Intro> = {
  mindset: [
    'Giữ cái đầu lạnh để bảo vệ Elo',
    'Tránh tụt chuỗi vì cay cú, biết dừng đúng lúc và rút đúng 1 bài học sau mỗi ván thua.',
    'clock',
    'Nóng vội là tự dâng quân',
    'Thấy tốt e5 ăn vội mà quên Mã c6 đang giữ. Chậm lại 2 giây trước khi chạm quân cứu rất nhiều ván thua oan.',
    defend,
    'Xử lý tình huống thực tế',
    'Trả lời nhanh các tình huống tâm lý hay gặp trên bàn cờ rồi tự chấm mức độ nhớ.',
    'review',
  ],
  'mental-os': [
    'Cắt sạch các pha biếu quân vô duyên',
    'Tạo phản xạ quét Chiếu – Ăn – Dọa cho cả hai bên trước mọi nước đi.',
    'clock',
    'Kiểm tra quân bảo vệ trước khi ăn',
    'Trắng ăn e5 bị Mã c6 ăn lại ngay. Đếm đủ quân công và thủ giúp bạn tránh mất quân không đáng.',
    defend,
    'Săn quân treo & chặn đe dọa',
    'Tìm nhanh quân hở, nước đe dọa nguy hiểm nhất của đối thủ và cách phòng thủ gọn.',
    threatCheck,
  ],
  'opening-principles': [
    'Ra quân chắc mà không cần học vẹt',
    'Nắm 6 nguyên lý cốt lõi để xử lý tốt mọi khai cuộc, kể cả khi gặp biến lạ.',
    'path',
    'Mỗi nước đi đều phục vụ trung tâm',
    'Tốt e4 mở đường, Mã f3 vừa phát triển vừa ép tốt e5. Đánh đúng nguyên lý giúp bạn không bị ép sân sớm.',
    center,
    'Xử lý tình huống 10 nước đầu',
    'Thực hành nhập thành đúng lúc, trừng phạt mất nhịp và chuyển mượt sang trung cuộc.',
    shelter,
  ],
  tactics: [
    'Nhìn ra đòn kết liễu ngay trên bàn',
    'Nắm vững các mẫu chiếu bí và đòn phối hợp để trừng phạt sai lầm của đối thủ.',
    'knight',
    'Một nước Mã chĩa đôi Vua và Hậu',
    'Nf7+ ép Vua cứu trước rồi lấy gọn Hậu d8 — phản xạ nhìn mục tiêu hở quyết định phần lớn ván cờ.',
    pair,
    'Tự đi nước quyết định',
    'Giải trực tiếp trên bàn cờ, rèn phản xạ nhận diện thế có đòn hay không.',
    twin,
  ],
  'pawn-structures': [
    'Biết đánh gì khi hết sách khai cuộc',
    'Đọc khung tốt để nhìn ra ngay hướng tấn công, cột mở cho Xe và ô yếu cần đánh vào.',
    'path',
    'Khóa cứng tốt cô lập d4',
    'Tốt d4 không có tốt bên cạnh che chắn, để lộ ô d5. Cắm Mã vào d5 là bóp nghẹt toàn bộ thế cờ đối thủ.',
    blockade,
    'Tìm ô yếu & đòn bẩy tốt',
    'Chỉ ra điểm yếu trên khung tốt và thực hành đẩy tốt phá trung tâm đúng thời điểm.',
    duo,
  ],
  positional: [
    'Bóp nghẹt đối thủ ở thế trận yên ắng',
    'Khi không có đòn ăn quân trực diện, biết điều quân xấu, đổi quân có lợi và chặn ý đồ địch.',
    'radar',
    'Một nước tốt nhỏ chặn cả kế hoạch',
    'Nước h3 giữ chặt ô g4, triệt tiêu ngay ý đồ ghim Mã f3 của Tượng Đen.',
    quiet,
    'Chọn kế hoạch chuẩn',
    'Tìm quân cần cải thiện nhất, chiếm tiền đồn và chuyển ưu thế nhỏ thành thắng lợi.',
    blockade,
  ],
  calculation: [
    'Tính sâu 3–4 nước không rối biến',
    'Chọn đúng nước ứng viên, đỡ sót nước xen giữa và giữ hình ảnh bàn cờ rõ trong đầu.',
    'clock',
    'Đọc trước ô kiểm soát sau khi đi',
    'Hình dung trước Mã c6 nhắm sẵn d8 và e7 giúp kiểm tra trọn biến trước khi buông tay.',
    fork,
    'Quét toàn bàn & tính không chạm quân',
    'Tìm quân lỏng, phá điểm mù đường chéo dài và luyện tính mù theo từng lớp.',
    calcLine,
  ],
  endgames: [
    'Chốt gọn ván thắng và cứu hòa lỳ lợm',
    'Nắm kỹ thuật cờ tàn Tốt và Xe để không đánh rơi điểm sau 30 nước đánh hay.',
    'clock',
    'Đột phá tốt mở đường phong Hậu',
    'Thí liên tiếp b6 và c6 kéo lệch tốt Đen để tốt a thoát xuống phong cấp ngay.',
    leap,
    'Thực hành & đấu thử tàn cuộc',
    'Đi đúng kỹ thuật then chốt rồi thực chiến trực tiếp từ thế tàn đó.',
    bridge,
  ],
  'master-games': [
    'Học cách cao thủ kết nối cả ván cờ',
    'Xem cách Đại kiện tướng chuyển mượt từ khai cuộc sang tấn công và kết liễu.',
    'knight',
    'Thí Hậu mở đường chiếu bí (Morphy)',
    'Bxd7+ rồi Qb8+ kéo Mã bảo vệ khỏi d7, tung Rd8# gọn gàng.',
    opera,
    'Tự đoán nước trước khi xem lời giải',
    'Suy nghĩ ở từng nước ngoặt quan trọng rồi đối chiếu với lựa chọn của Đại kiện tướng.',
    center,
  ],
  openings: [
    'Hiểu rõ ý đồ khai cuộc cho hai bên',
    'Nắm bản chất cấu trúc, cạm bẫy và kế hoạch trung cuộc thay vì học thuộc máy móc.',
    bothSides,
    'Thấy rõ đe dọa và ô kiểm soát',
    'Quan sát trực tiếp mục tiêu tấn công, ô then chốt và tuyến phát triển ở mỗi nước đi.',
    openingPin,
    'Hiểu bản chất rồi tự đánh lại',
    'Xem qua ý đồ từng nước rồi chuyển sang tự đi từ trí nhớ để biến thành phản xạ.',
    openingCounter,
  ],
  personal: [
    'Luyện thuộc đúng bộ khai cuộc của riêng bạn',
    'Biến biên bản cá nhân thành bài luyện phản xạ theo từng nhánh biến.',
    'path',
    'Tách rõ từng nhánh và ghi chú',
    'Tự động giữ nguyên các nhánh phụ và ghi chú của bạn ngay bên cạnh bàn cờ.',
    center,
    'Ôn lặp lại những nhánh hay quên',
    'Xem nhanh nước đi rồi tự đánh lại từ trí nhớ để nhớ chắc khi vào thực chiến.',
    'review',
  ],
}
export function guideKey(t: Track) {
  if (t.group === 'Cá nhân') return 'personal'
  if (t.side) return 'openings'
  return t.id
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
