type Tip = { title: string; meaning: string; action: string }
const tip = (title: string, meaning: string, action: string): Tip => ({
  title,
  meaning,
  action,
})
export const help = {
  today: tip(
    'Bắt đầu từ đâu?',
    'Nút này mở bài được gợi ý theo mục tiêu và tiến độ của bạn.',
    'Bấm nút này để vào ngay bài luyện phù hợp với mục tiêu bứt phá Elo của bạn. Khi quay lại, chọn Học tiếp để nối lại lộ trình.',
  ),
  habit: tip(
    'Một lượt học là gì?',
    'Học xong một bài mới hoặc ôn lại một bài đều tính là một lượt. Bộ đếm bắt đầu lại mỗi ngày.',
    'Chạm biểu tượng thanh trượt cạnh mục tiêu để đổi số lượt. Bạn có thể học thêm sau khi đạt mục tiêu.',
  ),
  phases: tip(
    'Chọn chặng để học',
    'Mỗi chặng tập trung vào một nhóm kỹ năng. Chọn tên chặng để xem các học phần bên dưới.',
    'Chạm học phần có ổ khóa để xem bài cần học trước. Nếu đã biết phần đó, bạn có thể thi vượt cấp với kết quả từ 80%.',
  ),
  warmup: tip(
    'Chiếu bí trong một nước',
    'Đọc màu quân đến lượt, rồi tìm nước chiếu khiến vua đối phương hết cách thoát.',
    'Chạm quân rồi chạm ô đích, hoặc kéo thả. Nếu bí, chạm bóng đèn để hiện mũi tên. Chọn Đổi thế để thử câu khác.',
  ),
  wings: tip(
    'Bạn cầm quân màu nào?',
    'Chọn Bên Trắng để học cách tấn công, Bên Đen để học cách đáp trả. Mỗi bên có tiến độ và lịch ôn riêng.',
    'Mở Khai cuộc Ý, chọn một bài rồi đi theo mũi tên. Chuyển sang Luyện thuộc để tự nhớ lại các nước.',
  ),
  pgn: tip(
    'Luyện từ biên bản của bạn',
    'PGN là tệp ghi lại các nước đi trong một ván cờ. Một tệp có thể chứa nhiều nhánh và ghi chú.',
    'Chọn bên muốn cầm trước khi nhập. Đặt tên, dán biên bản hoặc chọn tệp .pgn rồi kiểm tra các nhánh.',
  ),
  exam: tip(
    'Chọn đề phù hợp',
    'Học xong một học phần để mở đề chuyên đề tương ứng. Đại đề tổng hợp lấy câu hỏi từ nhiều học phần.',
    'Chọn tên đề trong danh sách. Nếu muốn thử sớm, vào Cài đặt và bật Mở Đại đề sớm.',
  ),
  testLength: tip(
    'Chọn độ dài đề',
    'Bạn có thể làm 8, 15 hoặc 25 câu. Mỗi câu trả lời đều được lưu để bạn làm tiếp nếu thoát giữa chừng.',
    'Sau khi nộp, mở câu màu đỏ trong báo cáo để xem lời giải và quay về đúng bài cần luyện.',
  ),
  review: tip(
    'Hôm nay cần ôn gì?',
    'Bài bạn hay quên sẽ trở lại sớm hơn. Khi chưa có bài đến hạn, bạn có thể học thêm bài mới.',
    'Chọn Trắng hoặc Đen để ôn khai cuộc, hoặc Hay sai để tập trung vào những bài còn vướng.',
  ),
  radar: tip(
    'Đọc biểu đồ kỹ năng',
    'Mỗi trục là một kỹ năng. Vùng màu vươn càng xa tâm, mức tinh thông ở kỹ năng đó càng cao.',
    'Xem trục ngắn nhất để chọn phần cần tập. Biểu đồ tính cả bài đã học, kết quả giải đề và lỗi đã ghi trong tuần.',
  ),
  log: tip(
    'Ghi nhớ lỗi sau ván',
    'Sau khi xem lại ván trên Lichess hoặc Chess.com, chọn tối đa hai lỗi bạn mắc phải.',
    'Nhấn Lưu lỗi. Những lỗi lặp lại trong tuần sẽ giúp bạn chọn bài ôn phù hợp.',
  ),
  backup: tip(
    'Đổi máy vẫn giữ bài đã học',
    'Tiến độ được lưu trên thiết bị này. Hãy sao lưu trước khi xóa dữ liệu trình duyệt hoặc đổi điện thoại.',
    'Xuất tệp JSON và gửi sang máy mới. Mở mục này trên máy mới để xem trước rồi gộp với tiến độ đang có.',
  ),
  settings: tip(
    'Tùy chỉnh cách học',
    'Mở Cài đặt từ Hồ sơ để đổi mục tiêu, giao diện và cách chấm bài.',
    'Muốn xem lại hướng dẫn này, vào mục Hướng dẫn. Bạn cũng có thể chạm dấu hỏi cạnh từng tính năng để đọc riêng.',
  ),
  daily: tip(
    'Đặt số đề mỗi ngày',
    'Số đề khác với số lượt học. Một đề gồm nhiều câu và có thể thuộc một chuyên đề hoặc nhiều học phần.',
    'Chọn 1 đề nếu muốn bắt đầu nhẹ nhàng. Chọn Tùy sức để không giới hạn số đề.',
  ),
  board: tip(
    'Chọn bàn cờ dễ nhìn',
    'Chọn một bảng màu và xem thử ngay trên bàn mẫu. Bên dưới còn có bộ quân và cỡ chữ tọa độ.',
    'Trong bài học, dùng nút thanh trượt để chỉnh nhanh. Nút mặt trời hoặc mặt trăng đổi chế độ sáng tối.',
  ),
  free: tip(
    'Muốn thử bài đang khóa?',
    'Bật Khám phá tự do để vào các học phần và làm đề mà chưa cần đạt điều kiện mở khóa.',
    'Tắt công tắc để trở lại lộ trình có gợi ý thứ tự học. Kết quả đã đạt vẫn được giữ lại.',
  ),
  offline: tip(
    'Mang bàn cờ theo bạn',
    'Sau lần tải đầu, bạn có thể học ngoại tuyến. Để đấu tập với máy khi mất mạng, tải thêm máy cờ một lần tại đây.',
    'Trên Chrome Android, mở menu ba chấm và chọn Cài đặt ứng dụng để mở ChessNoob từ màn hình chính.',
  ),
  mastery: tip(
    'Tiến độ và độ tinh thông',
    'Tỷ lệ phần trăm cho biết bạn đã học bao nhiêu bài trong học phần. Mức tinh thông cho biết bạn nhớ từng bài đến đâu.',
    'Học xong một bài rồi quay lại ôn đúng lịch. Hãy thử tự đi mà không cần gợi ý để kiểm tra trí nhớ.',
  ),
  drill: tip(
    'Học từng nước hay luyện thuộc?',
    'Học từng nước chỉ đường đi và giải thích ý đồ. Luyện thuộc giấu mũi tên để bạn tự đi lại biến cờ.',
    'Nếu chọn một nước khác, đọc phản hồi trên bàn rồi thử lại. Đổi chế độ sẽ đưa bạn về đầu biến.',
  ),
  report: tip(
    'Đọc lại kết quả',
    'Màu xanh đánh dấu phần đã làm đúng. Màu đỏ chỉ nơi cần xem lại.',
    'Mở từng câu để xem cách giải. Chọn học lại để về đúng bài gốc rồi quay lại báo cáo.',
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
