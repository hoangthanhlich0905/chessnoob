type Tip = { title: string; meaning: string; action: string }
const tip = (title: string, meaning: string, action: string): Tip => ({
  title,
  meaning,
  action,
})
export const help = {
  elo: tip(
    'Bộ đếm tiến bộ +X Elo & Đồng bộ tài khoản',
    'Hiển thị trực tiếp số Elo bạn đã tăng kể từ ngày bắt đầu kế hoạch trên ChessNoob, kết nối với tài khoản Lichess và/hoặc Chess.com của bạn.',
    'Bấm "Đồng bộ ngay" sau khi chơi cờ để cập nhật Elo mới nhất, danh sách ván chậm và cảnh báo đồng hồ. Bấm vào thẻ Elo để xem biểu đồ tiến bộ.',
  ),
  checklist: tip(
    'Checklist hôm nay — Nhấp từng mục để xem hướng dẫn',
    'Mỗi mục được dán nhãn rõ "Tự động" (tự cập nhật từ Lichess/Chess.com hoặc khi học trong app) hay "Tự tick" (bạn tự đánh dấu sau khi luyện ngoài app).',
    'Chưa hiểu mục nào? Chỉ cần bấm thẳng vào dòng đó để đọc giải thích dễ hiểu, các bước thực hiện chi tiết và ghi kết quả (VD: điểm Tầm nhìn / 30 giây).',
  ),
  today: tip(
    'Bài học kế tiếp theo đúng lộ trình',
    'Nút này tự chọn sẵn bài học kế tiếp đúng theo tiến độ của bạn trong 9 học phần cốt lõi — mở lên là bấm học luôn, không cần tự tìm lại.',
    'Hoàn thành bài học ở đây cũng tự động tích xanh mục "Học bài ChessNoob" trong Cuốn sổ Kế hoạch.',
  ),
  habit: tip(
    'Mục tiêu lượt học mỗi ngày',
    'Hoàn thành 1 bài học mới hoặc ôn lại 1 bài cũ đều tính là 1 lượt. Đủ số lượt đặt ra trong ngày sẽ giữ chuỗi ngày học và tự đặt lại vào hôm sau.',
    'Bấm biểu tượng cài đặt nhỏ ở góc phải khung "Hôm nay" nếu muốn tăng hoặc giảm số lượt mục tiêu.',
  ),
  phases: tip(
    'Ba chặng lộ trình từ Nền tảng đến Nâng cao',
    'Toàn bộ 9 học phần được xếp thành 3 chặng theo đúng thứ tự giúp bạn lên trình bền vững. Bấm từng chặng để mở danh sách học phần bên dưới.',
    'Học phần có ổ khóa cần học xong phần nền trước — hoặc bấm vào để thi vượt cấp 8 câu (đúng từ 80% là mở ngay).',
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
  review: tip(
    'Ôn tập ngắt quãng để nhớ lâu',
    'Hệ thống tự ghi nhớ những bài học và biến khai cuộc bạn hay sai để nhắc ôn lại sớm hơn, còn bài đã nhớ chắc sẽ giãn ngày dần.',
    'Mỗi ngày ghé đây giải quyết hết bài đến hạn, hoặc lọc riêng Trắng / Đen / Hay sai để vá đúng điểm yếu.',
  ),
  radar: tip(
    'Biểu đồ 8 kỹ năng cờ vua',
    '8 trục tương ứng với 8 mảng kỹ năng chính. Trục nào vươn càng xa tâm thì mảng đó càng vững, trục nào ngắn là chỗ đang kéo Elo xuống.',
    'Nhìn trục ngắn nhất để chọn Trọng tâm tuần tới trong Cuốn sổ Kế hoạch.',
  ),
  log: tip(
    'Sổ hậu kiểm lỗi sau ván thực chiến',
    'Ghi nhanh 1–2 nguyên nhân khiến bạn thua ván vừa rồi (biếu quân, dính chiến thuật, cháy giờ...). Dữ liệu gộp chung với Hậu kiểm 3 bước trong Cuốn sổ Kế hoạch.',
    'Bấm Lưu lỗi — cuối tuần hệ thống tự thống kê điểm hổng lặp lại nhiều nhất và gợi ý đúng bài tập vá lỗi.',
  ),
  backup: tip(
    'Sao lưu & chuyển tiến độ sang máy khác',
    'Toàn bộ tiến độ học, Cuốn sổ Kế hoạch, mốc Elo và lịch sử luyện tập được lưu trực tiếp trên máy bạn. Hãy sao lưu trước khi xóa trình duyệt hoặc đổi điện thoại.',
    'Xuất tệp JSON (hoặc mã chuyển nhanh) sang máy mới — có thể gộp tiến độ giữa hai máy mà không mất bài đã học.',
  ),
  settings: tip(
    'Tùy chỉnh giao diện & chế độ học',
    'Nơi thay đổi tên hiển thị, tài khoản Lichess/Chess.com, giao diện bàn cờ, âm thanh, giảm chuyển động và quyền mở khóa học phần.',
    'Muốn xem lại slide mở đầu hoặc chuỗi hướng dẫn này bất cứ lúc nào, hãy vào mục Hướng dẫn trong Cài đặt.',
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
    'Xem báo cáo thi vượt cấp',
    'Màu xanh đánh dấu câu bạn giải chuẩn, màu đỏ chỉ những câu vừa bị vấp. Đúng từ 80% sẽ tự động mở khóa học phần.',
    'Bấm mở từng câu màu đỏ để xem lời giải chi tiết, rồi bấm học lại đúng bài gốc vá lỗ hổng.',
  ),
} as const
export type Topic = keyof typeof help
const section = (route: string, name: string, ...topics: Topic[]) =>
  topics.map((topic) => ({ route, name, topic }))
export const tourStops = [
  ...section('/', 'Kế hoạch', 'elo', 'checklist'),
  ...section('/path', 'Lộ trình', 'today', 'habit', 'phases'),
  ...section('/openings', 'Khai cuộc', 'wings', 'pgn'),
  ...section('/review', 'Ôn tập', 'review'),
  ...section('/profile', 'Hồ sơ', 'radar', 'log', 'backup', 'settings'),
  ...section('/profile/settings', 'Cài đặt', 'board', 'free', 'offline'),
]
