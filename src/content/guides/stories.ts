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
    'Nền tảng luyện cờ vua miễn phí cho người đã biết chơi muốn bứt phá Elo — học có lộ trình từ tư duy thực chiến, khai cuộc đến cờ tàn.',
    'knight',
  ),
  scene(
    'Lộ trình 9 học phần',
    'Học có hệ thống, hết đánh theo cảm tính',
    'Bạn sẽ đi qua 9 học phần cốt lõi theo đúng thứ tự để sửa tận gốc lỗi biếu quân, nhìn ra ngay đòn chiến thuật như cú chĩa Mã f7 này và biết lập kế hoạch.',
    pair,
  ),
  scene(
    'Kho khai cuộc',
    'Hiểu rõ từng nước cho cả Trắng và Đen',
    'Không còn học vẹt thuộc lòng: mỗi nước đi đều có giải thích ý đồ và cạm bẫy, sau đó bạn tự đánh lại toàn biến. Tiến độ bên Trắng và bên Đen tách riêng hoàn toàn.',
    bothSides,
  ),
  scene(
    'Đấu trường giải đề',
    'Test thực lực, sai đâu sửa tận gốc',
    'Học xong mỗi phần sẽ mở đề chuyên đề và Đại đề tổng hợp hằng ngày. Nộp bài xong, hệ thống chấm từng câu và dẫn thẳng bạn về đúng chương bị hổng để vá ngay.',
    mate,
  ),
  scene(
    'Ôn tập thông minh',
    'Nhắc đúng bài hay quên để nhớ thật lâu',
    'Lịch ôn ngắt quãng tự theo dõi những biến khai cuộc và dạng bài bạn còn hay vấp để nhắc ôn lại đúng lúc sắp quên — chỉ vài phút mỗi ngày là thành phản xạ.',
    'review',
  ),
  scene(
    'Hồ sơ & Sổ lỗi',
    'Biết chính xác điểm nào đang kéo Elo xuống',
    'Biểu đồ 8 kỹ năng kết hợp sổ ghi lỗi sau ván thua giúp bạn thấy rõ mình đang hổng ở mảng nào, từ đó tập trung luyện đúng chỗ thay vì cày lan man.',
    'radar',
  ),
  scene(
    'Lưu ý trước khi bắt đầu',
    'Dành cho người đã biết chơi cờ',
    'ChessNoob được thiết kế để nâng tầm trình độ cho người đã biết chơi nhưng đang chững Elo. Nếu bạn mới bắt đầu từ số 0 và chưa biết luật hay cách đi quân, hãy làm quen trước qua Duolingo hoặc YouTube rồi quay lại đây nhé.',
    'path',
  ),
]
type Intro = [string, string, Art, string, string, Art, string, string, Art]
const courses: Record<string, Intro> = {
  basics: [
    'Ôn nhanh thao tác & luật cơ bản',
    'Phần bổ trợ ngắn này giúp bạn làm quen cách chạm/kéo quân trên ChessNoob hoặc ôn lại nhanh luật cơ bản trước khi vào lộ trình nâng cao.',
    'knight',
    'Chạm chọn hoặc kéo thả trực tiếp',
    'Bạn có thể chạm quân rồi chạm ô đích, hoặc kéo thả quân như trên bàn cờ thật. Ví dụ: đẩy tốt e2 lên e4 để mở màn ván cờ.',
    board('', 'e4', 'Tốt tiến từ e2 lên e4'),
    '12 bước ngắn, bỏ qua được ngay',
    'Đi theo mũi tên ở vài bước đầu rồi tự thao tác ở các bước sau. Nếu đã rành luật và cách đi quân, bạn cứ quay về Lộ trình chính để học ngay các học phần nâng cao.',
    'path',
  ],
  mindset: [
    'Tâm lý vững mới giữ được Elo',
    'Rất nhiều người rớt Elo thê thảm không phải vì kém cờ, mà vì cay cú, đi ẩu và không biết rút kinh nghiệm sau ván thua. Học phần này giúp bạn xây thói quen học thông minh và giữ cái đầu lạnh.',
    'clock',
    'Mất quân oan chỉ vì vội vàng',
    'Khi tâm lý nóng vội, ta rất dễ thấy tốt e5 là ăn ngay mà quên nhìn Mã c6 đang bảo vệ. Biết dừng lại rút ra đúng 2 bài học sau mỗi ván thua giúp bạn tiến bộ nhanh gấp nhiều lần đánh bừa.',
    defend,
    'Đọc tình huống & lật thẻ ghi nhớ',
    'Mỗi bài gói gọn một nguyên tắc thực chiến kèm câu hỏi xử lý tình huống. Cuối bài, bạn lật thẻ tự đánh giá mức độ nhớ để hệ thống hẹn lịch nhắc lại.',
    'review',
  ],
  'mental-os': [
    'Loại bỏ cảnh tự biếu quân vô duyên',
    'Phần lớn ván cờ ở mức trung bình được định đoạt bởi các pha biếu quân và dính đòn đơn giản. Học phần này rèn cho bạn quy trình quét bàn cờ (Chiếu – Ăn – Dọa) trước mọi nước đi.',
    'clock',
    'Dừng 2 giây kiểm tra trước khi ăn quân',
    'Trắng lao Mã ăn tốt e5 và bị Mã c6 ăn lại ngay. Tập thói quen đếm quân bảo vệ và đọc ý đồ đối thủ trước khi chạm quân sẽ giúp bạn cắt bỏ phần lớn sai lầm đáng tiếc.',
    defend,
    'Quét bàn cờ thực chiến từng bước',
    'Bạn sẽ trực tiếp tìm quân bị treo, nước chiếu – ăn – dọa mạnh nhất và chọn cách phòng thủ chuẩn trên bàn cờ. Đi sai sẽ có phân tích cụ thể để sửa ngay thói quen nghĩ.',
    pressure,
  ],
  'opening-principles': [
    'Khai cuộc chắc mà không cần học vẹt',
    'Bạn không thể thuộc lòng mọi khai cuộc, nhưng chỉ cần nắm chắc 6 nguyên lý cốt lõi là đủ ra quân vững vàng trước mọi đối thủ — tránh bị ép sân hay thua chóng vánh ngay 10 nước đầu.',
    'path',
    'Mỗi nước khai cuộc đều có mục đích rõ ràng',
    'Tốt e4 chiếm trung tâm và mở đường cho Tượng, Mã f3 vừa phát triển vừa ép tốt e5, buộc Đen lên Mã c6 chống đỡ. Đi đúng nguyên lý giúp bạn tự biết nước tốt ngay cả khi gặp biến lạ.',
    center,
    'Thực hành xử lý tình huống khai cuộc',
    'Bạn sẽ giải các tình huống thực chiến: chọn hướng nhập thành an toàn, trừng phạt đối thủ mất nhịp, xử lý tốt thí (gambit) và nối mượt khai cuộc sang trung cuộc.',
    shelter,
  ],
  tactics: [
    'Vũ khí kéo Elo nhanh nhất trên bàn cờ',
    'Chiến thuật giúp bạn trừng phạt ngay sai lầm của đối thủ và lật ngược cả những ván đang kém thế. Học phần này trang bị 15 mẫu chiếu bí, 6 đòn cơ bản và các đòn phối hợp hiểm hóc.',
    'knight',
    'Một nước Mã chĩa đôi cả Vua lẫn Hậu',
    'Mã nhảy f7 vừa chiếu Vua h8 vừa tấn công Hậu d8. Đen bắt buộc cứu Vua trước nên mất trắng Hậu ở nước sau — nhận diện nhanh mục tiêu hở sẽ giúp bạn kết liễu ván đấu gọn gàng.',
    pair,
    'Tự đi đòn chiến thuật & bài tập tăng tốc',
    'Bạn trực tiếp đi nước kết liễu trên bàn cờ, rèn phản xạ phân biệt thế có đòn hay không, cộng thêm bài "gõ kiến" lặp lại tăng tốc để nhìn phát thấy ngay đòn trong ván thật.',
    twin,
  ],
  'pawn-structures': [
    'Biết đánh tiếp thế nào khi hết sách khai cuộc',
    'Nhiều người khai cuộc ổn nhưng sang trung cuộc lại bí ý tưởng không biết đi đâu. Tốt là bộ khung của bàn cờ — đọc hiểu cấu trúc tốt giúp bạn nhìn ra ngay kế hoạch tấn công, phòng thủ và cột mở cho Xe.',
    'path',
    'Khóa cứng tốt cô lập để bóp nghẹt đối thủ',
    'Tốt trắng d4 không có tốt c hay e bên cạnh bảo vệ nên ô d5 phía trước thành điểm yếu cố định. Đen cắm Mã vào d5 là khóa chặt cả thế cờ — đọc đúng khung tốt giúp bạn đặt quân đúng huyệt.',
    blockade,
    'Nhận diện ô yếu & tự đẩy tốt phá thế',
    'Bạn sẽ chạm chỉ ra ô yếu trên khung tốt, học cách chơi các cấu trúc kinh điển (tốt cô lập, tốt treo, xích tốt, Carlsbad...) và thực hành đẩy tốt phá trung tâm đúng thời điểm.',
    duo,
  ],
  positional: [
    'Thắng đối thủ ngay cả khi không có đòn chiến thuật',
    'Khi gặp đối thủ chắc tay ít biếu quân, bạn cần tư duy thế trận để bóp nghẹt họ từ từ. Học phần này dạy cách cải thiện quân đứng xấu, đổi quân có lợi và chặn ý đồ đối phương từ xa.',
    'radar',
    'Một nước tốt nhỏ bẻ gãy cả kế hoạch đối thủ',
    'Tượng đen đang nhắm lên g4 để ghim Mã f3. Chỉ cần một nước tốt h3 chủ động kiểm soát g4 là kế hoạch của Đen bị chặn đứng — sức mạnh của tư duy phòng ngừa nằm ở những nước điềm tĩnh như vậy.',
    quiet,
    'Tìm kế hoạch chuẩn trong thế trận yên ắng',
    'Trong các thế cờ không có đòn ăn quân trực diện, bạn sẽ tập chọn quân tệ nhất cần điều động, chiếm tiền đồn, chọn thời điểm đổi quân và chuyển ưu thế nhỏ thành thắng lợi.',
    blockade,
  ],
  calculation: [
    'Tính sâu hơn đối thủ mà không rối não',
    'Tính chính xác trước 3–4 nước là ranh giới rõ nhất để bứt phá lên mức Elo cao. Học phần này giúp bạn chọn đúng nước ứng viên, đỡ sót nước xen giữa và dựng bàn cờ sắc nét ngay trong đầu.',
    'clock',
    'Hình dung trước vị trí quân sau khi di chuyển',
    'Mã b4 nhảy lên c6 sẽ đồng thời kiểm soát tiếp d8 và e7. Luyện nhìn trước đường quân như vậy giúp bạn kiểm tra biến trọn vẹn trước khi buông tay chạm quân.',
    fork,
    'Rèn tầm nhìn 60 giây & tính mù theo từng lớp',
    'Bạn sẽ luyện đọc tọa độ siêu tốc trong 60 giây, lọc nước ứng viên, đảo thứ tự nước đi và thử sức với bài tính mù (đọc dãy nước, ẩn biến rồi tự đánh lại từ trí nhớ).',
    chase,
  ],
  endgames: [
    'Chốt hạ ván thắng và cứu hòa lúc nguy khốn',
    'Rất nhiều kỳ thủ đánh hay suốt 30 nước nhưng lại đánh rơi chiến thắng ở tàn cuộc vì thiếu kỹ thuật chuẩn. Nắm chắc 10 chuyên đề tàn cuộc giúp bạn tận dụng từng nước Vua và chốt điểm lạnh lùng.',
    'clock',
    'Đột phá 3 chọi 3 mở đường phong Hậu',
    'Nhìn tưởng cân bằng, nhưng Trắng thí liên tiếp tốt b6 và c6 để kéo tốt Đen lệch cột, mở thẳng đường cho tốt a chạy lên phong cấp. Biết các mẫu tàn cuộc này giúp bạn thắng ngay trong tích tắc.',
    leap,
    'Thực hành kỹ thuật chuẩn & đấu thử với máy',
    'Bạn sẽ chạm chọn ô then chốt, tự đi lại các thế kinh điển (chiếu bí kỹ thuật, cầu Lucena, phòng thủ Philidor/Vancura...) rồi đấu trực tiếp với máy cờ từ đúng thế đó cho tới khi thành thạo.',
    bridge,
  ],
  'master-games': [
    'Học cách Đại kiện tướng kết nối mọi kỹ năng',
    'Trong ván thực chiến, khai cuộc, chiến thuật, thế trận và tàn cuộc luôn gắn chặt với nhau. Phân tích ván đấu của Morphy, Capablanca, Petrosian hay Carlsen giúp bạn học trực tiếp cách tư duy của bậc thầy.',
    'knight',
    'Thí Hậu mở đường chiếu bí ở ván Opera',
    'Morphy thí Hậu tại b8 để kéo Mã bảo vệ khỏi d7, lập tức tung Xe d8 chiếu bí. Theo dõi từng nước của Đại kiện tướng giúp bạn hiểu rõ vì sao họ chọn tấn công hay phòng thủ đúng lúc.',
    opera,
    'Đoán nước của cao thủ & so sánh lý do',
    'Ở từng bước ngoặt quan trọng của ván mẫu, bạn sẽ tự suy nghĩ và đi nước của mình trước, sau đó đối chiếu với nước đi thực tế của Đại kiện tướng cùng lời giải thích cặn kẽ.',
    center,
  ],
  'italian-white': [
    'Vũ khí khai cuộc sắc bén cho bên Trắng',
    'Khai cuộc Ý vừa dễ nắm ý đồ, vừa đủ chiều sâu để bạn đánh tự tin từ mức phong trào cho đến tận 2000+ Elo. Trọn bộ 9 chương gồm cả thế chậm Giuoco Pianissimo, đòn Ng5 và các gambit uy lực.',
    italian,
    'Tượng c4 nhắm thẳng điểm yếu tử huyệt f7',
    'Ngay nước thứ 3, Tượng c4 đã tạo sức ép trực diện lên ô f7 — nơi yếu nhất cạnh Vua Đen. Nếu Đen xử lý hời hợt, Trắng có thể phối hợp Hậu và Tượng dứt điểm ván cờ cực sớm.',
    pressure,
    'Hiểu ý đồ từng nước rồi luyện đánh thuộc biến',
    'Mỗi bài có 2 bước: "Học từng nước" (có mũi tên và giải thích lý do) rồi chuyển sang "Luyện thuộc" (tự đánh từ đầu đến cuối biến; đi nhầm vào bẫy sẽ xem ngay phản đòn để nhớ chắc).',
    shelter,
  ],
  'italian-black': [
    'Cầm Đen tự tin phản công trước khai cuộc Ý',
    'Khi cầm Đen, Khai cuộc Ý là thế cờ bạn sẽ đụng độ thường xuyên nhất. Học phần 6 chương này giúp bạn không còn bị ép sân hay dính bẫy Fried Liver, mà biết cách giật lại trung tâm và phản công.',
    response,
    'Phản đòn ngay khi Trắng lao Mã lên g5',
    'Thay vì co cụm đỡ f7 bị động, Đen đẩy d5 cắt đường Tượng rồi nhảy Mã a5 đuổi thẳng Tượng c4 để giành thế chủ động. Biết bài đáp chuẩn giúp bạn biến thế bị công thành cơ hội phản kích.',
    chase,
    'Tập phản xạ theo góc nhìn bên Đen',
    'Bàn cờ xoay về phía quân Đen và lưu tiến độ độc lập. Bạn học rõ lý do từng phương án chống đòn, sau đó sang chế độ Luyện thuộc để tự hóa giải mọi biến chính lẫn gambit của Trắng.',
    defend,
  ],
  personal: [
    'Biến biên bản riêng thành kho bài luyện thuộc',
    'Ngoài các khai cuộc có sẵn, bạn có thể nhập bất kỳ biên bản PGN nào mình thích để luyện phản xạ trên ChessNoob — giữ nguyên toàn bộ nhánh biến và ghi chú cá nhân của bạn.',
    'path',
    'Tự động tách nhánh kèm mũi tên & ghi chú',
    'Hệ thống đọc toàn bộ các nhánh phụ trong tệp PGN bạn đưa vào, hiển thị mũi tên chỉ nước đi cùng phần chú thích của chính bạn ngay cạnh bàn cờ để ôn lại cực nhanh.',
    center,
    'Học theo mũi tên rồi luyện thuộc ngắt quãng',
    'Xem qua biến ở chế độ Học từng nước cho quen ý đồ, rồi chuyển sang Luyện thuộc để tự đánh lại không cần gợi ý. Lịch ôn tập tự động nhắc lại đúng các nhánh bạn dễ quên.',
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
