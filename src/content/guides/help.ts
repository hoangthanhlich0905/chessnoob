type Tip = { title: string; meaning: string; action: string }
const tip = (title: string, meaning: string, action: string): Tip => ({
  title,
  meaning,
  action,
})
export const help = {
  elo: tip(
    'Tiến bộ Elo',
    'So sánh Elo hiện tại với mốc ngày bạn bắt đầu kế hoạch.',
    'Bấm vào thẻ để xem biểu đồ hoặc cập nhật tay khi ngoại tuyến.',
  ),
  checklist: tip(
    'Checklist hôm nay',
    'Mục "Tự động" tự cập nhật; mục "Tự tick" do bạn đánh dấu sau khi tập ngoài app.',
    'Nhấp vào từng mục để xem cách thực hiện và ghi kết quả.',
  ),
  today: tip(
    'Bài học tiếp theo',
    'Chọn sẵn bài kế tiếp đúng theo tiến độ lộ trình của bạn.',
    'Bấm để nối tiếp mạch học ngay.',
  ),
  habit: tip(
    'Mục tiêu ngày',
    'Mỗi bài học mới hoặc lượt ôn tập tính là 1 lượt giữ chuỗi ngày học.',
    'Chỉnh số lượt mục tiêu ở góc phải nếu cần.',
  ),
  phases: tip(
    'Ba chặng lộ trình',
    '9 học phần chia từ Nền tảng đến Nâng cao.',
    'Học phần có ổ khóa có thể mở sớm bằng bài thi vượt cấp 8 câu.',
  ),
  wings: tip(
    'Hai bên độc lập',
    'Tiến độ và lịch ôn bên Trắng và bên Đen tách riêng hoàn toàn.',
    'Chọn bên muốn luyện rồi mở từng biến để học và đánh lại.',
  ),
  pgn: tip(
    'Nhập PGN cá nhân',
    'Dán biên bản PGN hoặc tải tệp .pgn để tạo bài luyện riêng.',
    'Chọn đúng Bên Trắng hoặc Bên Đen trước khi nhập.',
  ),
  review: tip(
    'Ôn tập ngắt quãng',
    'Tự nhắc lại đúng các bài và biến khai cuộc bạn dễ quên.',
    'Giải quyết bài đến hạn mỗi ngày để giữ phản xạ.',
  ),
  radar: tip(
    'Biểu đồ 8 kỹ năng',
    'Trục càng ngắn là mảng đang yếu và kéo Elo xuống nhiều nhất.',
    'Ưu tiên luyện lại đúng học phần của trục ngắn nhất.',
  ),
  log: tip(
    'Ghi lỗi sau ván đấu',
    'Chọn 1–2 lỗi khiến bạn thua để hệ thống thống kê điểm yếu lặp lại.',
    'Xem lỗi nhiều nhất để chọn đúng trọng tâm tuần tới.',
  ),
  backup: tip(
    'Sao lưu tiến độ',
    'Dữ liệu lưu trên máy bạn, không cần tài khoản.',
    'Xuất tệp JSON trước khi đổi máy hoặc xóa trình duyệt.',
  ),
  settings: tip(
    'Cài đặt',
    'Chỉnh giao diện, tài khoản liên kết và quyền mở khóa học phần.',
    'Có thể xem lại giới thiệu hoặc hướng dẫn bất cứ lúc nào.',
  ),
  board: tip(
    'Giao diện bàn cờ',
    'Đổi màu bàn, kiểu quân và cỡ tọa độ dễ nhìn nhất với mắt bạn.',
    'Xem thử trực tiếp trên bàn cờ mẫu.',
  ),
  free: tip(
    'Khám phá tự do',
    'Mở khóa toàn bộ học phần để nhảy thẳng vào bài bạn cần.',
    'Tắt lại bất cứ lúc nào mà không mất tiến độ.',
  ),
  offline: tip(
    'Dùng ngoại tuyến',
    'Tải máy cờ một lần (7,3 MB) để tập cờ tàn khi không có mạng.',
    'Cài ra màn hình chính trên Chrome để mở nhanh như app.',
  ),
  mastery: tip(
    'Mức tinh thông',
    'Đo độ chắc tay từ Mới bắt đầu đến Tinh thông.',
    'Ôn đúng lịch và tự đi không gợi ý để lên mức cao nhất.',
  ),
  drill: tip(
    'Học nước vs. Luyện thuộc',
    'Học từng nước để hiểu ý đồ; sang Luyện thuộc để tự đánh từ trí nhớ.',
    'Đi sai vào bẫy sẽ chiếu ngay đòn phản công.',
  ),
  report: tip(
    'Báo cáo vượt cấp',
    'Đúng từ 80% sẽ mở khóa ngay học phần.',
    'Bấm câu màu đỏ để xem lời giải và quay về bài gốc.',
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
