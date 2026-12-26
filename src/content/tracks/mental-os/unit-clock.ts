import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'mental-os-clock',
  title: 'Dùng đồng hồ như quân thứ mười bảy',
  lessons: [
    {
      id: 'mental-os-clock-lesson',
      title: 'Dùng đồng hồ như quân thứ mười bảy',
      body: [
        'Nguyên tắc: Đồng hồ chính là "quân cờ thứ 17" của bạn. Nghĩ quá lâu ở các nước bình thường sẽ đẩy bạn vào cảnh thiếu giờ (time trouble) ở trung–tàn cuộc, biến ván thắng thành ván thua trong 3 giây.',
        'Cách thực hiện: Phân bổ thời gian theo 3 nhịp: (1) Đi nhanh và tự tin ở khai cuộc quen thuộc (dành tối đa 15–20% tổng quỹ giờ); (2) Chi tiêu mạnh ở đúng các "thời điểm bước ngoặt" (khi sắp đổi cấu trúc tốt, sắp thí quân, hoặc quyết định đổi hậu về tàn cuộc); (3) Khi chỉ còn dưới 2 phút hoặc đang ưu thế lớn, ưu tiên nước đi ĐƠN GIẢN, ít biến và đổi bớt quân mạnh về tàn cuộc dễ thắng.',
        'Sai lầm hay gặp: Cố tìm "nước tối ưu +4.5 thay vì +3.0" trong khi chỉ còn 40 giây, rồi cuối cùng mất sạch giờ hoặc biếu không hàng đáy vì đi vội.',
        'Mẹo nhớ: "Nhanh lúc quen — Sâu lúc bước ngoặt — Đổi gọn khi sắp hết giờ".',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Trong thể thức cờ nhanh 15+10 (15 phút cộng 10 giây), điều gì xảy ra sau mỗi nước bạn bấm đồng hồ?',
          options: ['Bạn được cộng thêm 10 giây vào quỹ thời gian', 'Bạn được cộng thêm 10 phút', 'Không được cộng thêm giây'],
          correct: 0,
          explanation:
            'Với cộng giây (increment), mỗi nước đi hợp lệ giúp bạn tích lũy lại thời gian — cực kỳ hữu ích để tránh thua rụng kim trong tàn cuộc.',
        },
        {
          type: 'blunder-timer',
          seconds: 8,
          fen: '3r2k1/5pp1/7p/8/8/4B3/5PPP/3R2K1 w - - 0 1',
          candidateSan: 'Bxh6',
          line: ['Rxd1#'],
          prompt: 'Còn ít giây, vội ăn tốt Bxh6 có an toàn không?',
          explanation:
            'Sai lầm chí mạng khi thiếu giờ! Bxh6 bỏ qua việc Xe d1 không có ai giữ và hàng đáy trắng không có ô thoát — Đen chiếu bí ngay Rxd1#.',
          options: ['An toàn', 'Sai lầm'],
          correct: 1,
        },
        {
          type: 'tactical-puzzle',
          fen: '2r3k1/5pp1/7p/P7/8/8/5PPP/2R3K1 w - - 0 1',
          line: ['Rxc8+', 'Kh7', 'a6'],
          prompt: 'Thực chiến thiếu giờ: Bạn hơn tốt thông xa a5. Đổi gọn Xe về tàn cuộc thắng tuyệt đối!',
          explanation:
            'Rxc8+ có chiếu ép đổi sạch cặp Xe cuối cùng, sau Kh7 đẩy thẳng a6 — Vua Đen quá xa hình vuông tốt thông, thắng nhẹ nhàng không cần tính phức tạp.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
