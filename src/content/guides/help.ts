type Tip = { title: string; meaning: string; action: string }
const tip = (title: string, meaning: string, action: string): Tip => ({
  title,
  meaning,
  action,
})
export const help = {
  today: tip(
    'Học tiếp ngay tại đây',
    'Nút này tự chọn sẵn bài học kế tiếp đúng theo mục tiêu và tiến độ của bạn — mở web lên là bấm học luôn, không cần tự tìm lại.',
    'Mỗi lần quay lại ChessNoob, cứ bấm thẳng nút này để nối tiếp mạch học.',
  ),
  habit: tip(
    'Mục tiêu lượt học mỗi ngày',
    'Hoàn thành 1 bài học mới hoặc ôn lại 1 bài cũ đều tính là 1 lượt. Đủ số lượt đặt ra trong ngày sẽ giữ chuỗi ngày học và tự đặt lại vào hôm sau.',
    'Bấm biểu tượng cài đặt nhỏ ở góc phải khung "Hôm nay" nếu muốn tăng hoặc giảm số lượt mục tiêu.',
  ),
  phases: tip(
    'Ba chặng lộ trình từ Nền tảng đến Nâng cao',
    'Toàn bộ 9 học phần được xếp thành 3 chặng theo đúng thứ tự giúp bạn lên trình bền vững. Bấm từng chặng để mở danh sách học phần bên dưới.',
    'Học phần có ổ khóa cần học xong phần nền trước — hoặc bấm vào để thi vượt cấp (đúng từ 80% là mở ngay).',
  ),
  warmup: tip(
    'Khởi động bằng thế chiếu bí nhanh',
    'Mỗi ngày có một thế chiếu bí trong 1 nước để làm nóng mắt nhìn bàn cờ trước khi vào bài chính.',
    'Xem bên nào đến lượt đi rồi kéo quân chiếu bí. Bí quá thì bấm bóng đèn xem gợi ý, hoặc bấm Đổi thế để thử câu khác.',
  ),
  wings: tip(
    'Tách riêng khai cuộc bên Trắng và bên Đen',
    'Cầm Trắng và cầm Đen có cách đánh khác hẳn nhau, nên ChessNoob tách riêng lộ trình, tiến độ và lịch ôn độc lập cho từng bên.',
    'Chọn màu quân muốn luyện, mở một bộ khai cuộc trong kho rồi học từng nước có mũi tên, ô nổi bật và giải thích trước khi sang chế độ Luyện thuộc.',
  ),
  pgn: tip(
    'Tự nhập khai cuộc riêng bằng PGN',
    'Nếu muốn luyện thêm khai cuộc ngoài kho có sẵn, bạn chỉ cần dán biên bản PGN hoặc tải tệp .pgn lên — web sẽ tự tách thành bài luyện có mũi tên.',
    'Nhớ chọn đúng Bên Trắng hoặc Bên Đen trước khi bấm nhập, rồi đặt tên và dán biên bản vào.',
  ),
  exam: tip(
    'Giải đề kiểm tra thực lực',
    'Học xong học phần nào sẽ mở đề chuyên đề của phần đó. Học xong lộ trình sẽ mở Đại đề tổng hợp trộn kiến thức từ mọi kỹ năng.',
    'Nộp bài xong, hệ thống chấm từng câu và cho bạn nhảy thẳng về đúng bài gốc của những câu bị sai để ôn lại.',
  ),
  testLength: tip(
    'Chọn độ dài mỗi đề',
    'Bạn có thể chọn đề nhanh 8 câu, tiêu chuẩn 15 câu hoặc dài 25 câu tùy quỹ thời gian. Kết quả từng câu được tự động lưu lại.',
    'Nếu bận thoát giữa chừng, lần sau quay lại vẫn làm tiếp được ngay mà không mất câu đã trả lời.',
  ),
  review: tip(
    'Ôn tập ngắt quãng để nhớ lâu',
    'Hệ thống tự ghi nhớ những bài học và biến khai cuộc bạn hay sai để nhắc ôn lại sớm hơn, còn bài đã nhớ chắc sẽ giãn ngày dần.',
    'Mỗi ngày ghé đây giải quyết hết bài đến hạn, hoặc lọc riêng Trắng / Đen / Hay sai để vá đúng điểm yếu.',
  ),
  radar: tip(
    'Biểu đồ 8 kỹ năng cờ vua',
    '8 trục tương ứng với 8 mảng kỹ năng chính. Trục nào vươn càng xa tâm thì mảng đó càng vững, trục nào ngắn là chỗ đang kéo Elo xuống.',
    'Nhìn trục ngắn nhất để biết nên ưu tiên cày lại học phần và đề chuyên đề nào.',
  ),
  log: tip(
    'Sổ hậu kiểm lỗi sau ván thực chiến',
    'Sau khi xem lại ván vừa đánh trên Chess.com hoặc Lichess, vào đây chọn 1–2 lỗi khiến bạn thua (biếu quân, dính chiến thuật, cạn giờ...).',
    'Bấm Lưu lỗi — cuối tuần hệ thống sẽ thống kê lỗi lặp lại nhiều nhất và ưu tiên đưa dạng bài đó vào đề luyện.',
  ),
  backup: tip(
    'Sao lưu & chuyển tiến độ sang máy khác',
    'Tiến độ học được lưu trực tiếp trên máy bạn mà không cần đăng ký tài khoản. Hãy sao lưu trước khi xóa dữ liệu trình duyệt hoặc đổi điện thoại.',
    'Xuất tệp JSON (hoặc mã chuyển nhanh) sang máy mới — có thể gộp tiến độ giữa hai máy mà không mất bài đã học.',
  ),
  settings: tip(
    'Tùy chỉnh giao diện & chế độ học',
    'Nơi thay đổi tên hiển thị, mục tiêu ngày, giao diện bàn cờ, âm thanh, giảm chuyển động và quyền mở khóa học phần.',
    'Muốn xem lại slide mở đầu hoặc chuỗi hướng dẫn 17 bước này bất cứ lúc nào, hãy vào mục Hướng dẫn trong Cài đặt.',
  ),
  daily: tip(
    'Giới hạn số đề mỗi ngày',
    'Khác với số lượt học bài, mục này đặt nhịp giải đề tối đa mỗi ngày (1, 2, 3 đề hoặc Tùy sức không giới hạn) để học đều mà không bị ngợp.',
    'Nên chọn 1 đề/ngày để giữ phong độ ổn định, hoặc chọn Tùy sức nếu muốn cày đề thoải mái.',
  ),
  board: tip(
    'Tùy biến bàn cờ & bộ quân dễ nhìn',
    'Đổi màu bàn cờ, kiểu quân (Sứ ngà, Sơn mài, Mực in), màu nhấn và cỡ tọa độ — xem thử trực tiếp ngay trên bàn cờ mẫu.',
    'Khi đang làm bài, bạn vẫn có thể bấm nút thanh trượt ở góc trên để chỉnh nhanh bàn cờ hoặc đổi Sáng/Tối.',
  ),
  free: tip(
    'Khám phá tự do — mở khóa toàn bộ bài',
    'Mặc định các học phần nâng cao sẽ mở dần theo lộ trình để học chắc từng bước. Nếu đã có nền tảng tốt và muốn nhảy thẳng vào bất kỳ phần nào, hãy bật công tắc này.',
    'Tắt lại bất cứ lúc nào để quay về lộ trình có thứ tự; mọi bài đã học và kết quả vẫn được giữ nguyên.',
  ),
  offline: tip(
    'Học ngoại tuyến & cài app ra điện thoại',
    'Web dùng được cả khi mất mạng sau lần tải đầu tiên. Bấm tải thêm máy cờ Stockfish một lần (7,3 MB) để đấu tập cờ tàn và khai cuộc ngoại tuyến.',
    'Trên Chrome Android, mở menu 3 chấm rồi chọn Cài đặt ứng dụng để ghim ChessNoob ra màn hình chính như app thật.',
  ),
  mastery: tip(
    'Phần trăm học & mức độ tinh thông',
    'Phần trăm cho biết bạn đã học qua bao nhiêu bài, còn mức tinh thông (Mới bắt đầu → Đã làm quen → Vững vàng → Tinh thông) đo xem bạn nhớ chắc đến đâu.',
    'Học xong nhớ quay lại ôn đúng lịch và tự đi không cần gợi ý để đẩy mức tinh thông lên cao nhất.',
  ),
  drill: tip(
    'Học từng nước vs. Luyện thuộc biến',
    'Ở "Học từng nước", bàn cờ trực quan hóa mũi tên nước đi cùng các ô bị đe dọa, bảo vệ hay tuyến xoay quân kèm lời giải thích. Sang "Luyện thuộc", gợi ý ẩn đi để bạn tự đánh lại toàn biến từ trí nhớ.',
    'Nếu đi sai vào bẫy, bàn cờ sẽ chiếu ngay đòn phản công để bạn hiểu bản chất và không mắc lại nữa.',
  ),
  report: tip(
    'Xem báo cáo & sửa tận gốc câu sai',
    'Màu xanh đánh dấu câu bạn giải chuẩn, màu đỏ chỉ những câu vừa bị vấp trong đề.',
    'Bấm mở từng câu màu đỏ để xem lời giải chi tiết, rồi bấm Học lại để quay thẳng về đúng bài gốc vá lỗ hổng.',
  ),
} as const
export type Topic = keyof typeof help
const section = (route: string, name: string, ...topics: Topic[]) =>
  topics.map((topic) => ({ route, name, topic }))
export const tourStops = [
  ...section('/', 'Lộ trình', 'today', 'habit', 'phases', 'warmup'),
  ...section('/openings', 'Khai cuộc', 'wings', 'pgn'),
  ...section('/exam', 'Giải đề', 'exam', 'testLength'),
  ...section('/review', 'Ôn tập', 'review'),
  ...section('/profile', 'Hồ sơ', 'radar', 'log', 'backup', 'settings'),
  ...section(
    '/profile/settings',
    'Cài đặt',
    'daily',
    'board',
    'free',
    'offline',
  ),
]
