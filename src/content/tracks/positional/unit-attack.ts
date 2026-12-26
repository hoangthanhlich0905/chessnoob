import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'positional-attack',
  title: 'Tấn công thành vua',
  lessons: [
    {
      id: 'positional-attack-lesson',
      title: 'Tấn công thành vua',
      body: [
        'Nguyên tắc: Tấn công thành Vua không phải là "hào hứng lao quân lên đánh liều" — theo nguyên tắc Steinitz, bạn chỉ tấn công khi có ĐỦ ĐIỀU KIỆN: trung tâm đã khóa chặt hoặc bạn kiểm soát trung tâm, và quân tấn công của bạn áp đảo quân phòng thủ quanh Vua địch.',
        'Cách thực hiện: Hai vũ khí hủy diệt thành Vua nhập thành gần kinh điển là (1) Đòn thí "Món quà Hy Lạp" (Greek Gift: Bxh7+ Kxh7 Ng5+ theo sau bởi Qh5/Qg4) khi Đen thiếu Mã f6 bảo vệ h7 và tốt e5 của Trắng đã khóa đường về; và (2) Chuyển Xe lên hàng 3 (Rook Lift: Re1–e3–g3/h3) để kéo thêm quân nặng sang cánh Vua.',
        'Sai lầm hay gặp: Tấn công cánh khi trung tâm vẫn còn lỏng (bị đối thủ phản công trung tâm bằng ...d5/...c5 vỡ trận), hoặc thí Bxh7+ mà chưa tính đường chạy Kg6 hay quân tiếp viện thứ ba.',
        'Mẹo nhớ: "Khóa trung tâm → Thiếu Mã f6 phòng thủ → Bxh7+ + Ng5+ + Qh5 hoặc Rook Lift hàng 3!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Trước khi tung đòn thí Tượng kinh điển Bxh7+ (Món quà Hy Lạp), bạn bắt buộc phải tính kỹ điều gì?',
          options: [
            'Cả hai đường chạy Kg8 và Kg6 của Vua Đen cùng tốc độ đưa Hậu/Xe tiếp viện',
            'Màu ô của quân Xe đối thủ',
            'Số lượng tốt cánh hậu của hai bên',
          ],
          correct: 0,
          explanation:
            'Sau Bxh7+ Kxh7 Ng5+, Đen không chỉ có Kg8 mà còn có Kg6 (hoặc Kh6) — bạn phải chắc chắn có Hậu/Xe/tốt h4 tiếp ứng đủ nhanh.',
        },
        {
          type: 'compare-moves',
          fen: 'r1bq1rk1/pppn1ppp/4p3/3pP3/1b1P4/3B1N2/PPP2PPP/R1BQ1RK1 w - - 0 9',
          arrows: ['Bxh7+', 'c3', 'a3'],
          prompt: 'Đen thiếu Mã f6 phòng thủ, tốt e5 khóa trung tâm, Tượng d3 + Mã f3 + Hậu d1 đều sẵn sàng. Chọn nước tấn công mạnh nhất!',
          explanation:
            'Bxh7+! là đòn Greek Gift kinh điển. Chơi chậm c3 hay a3 sẽ cho Đen kịp chơi ...f6 hoặc ...Be7 củng cố thành Vua.',
          options: ['Bxh7+', 'c3', 'a3'],
          correct: 0,
        },
        {
          type: 'board-spotter',
          fen: 'r1bq1rk1/pppn1ppp/4p3/3pP3/1b1P4/3B1N2/PPP2PPP/R1BQ1RK1 w - - 0 9',
          prompt: 'Chạm vào ô yếu nhất trước thành Vua Đen mà Tượng d3 đang nhắm tới để mở màn công phá.',
          targets: ['h7'],
          explanation:
            'Khi Mã f6 đã vắng mặt, tốt h7 chỉ còn duy nhất Vua Đen bảo vệ — đó là điểm nổ mở toang thành Vua.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'r1bq1rk1/pppn1ppp/4p3/3pP3/1b1P4/3B1N2/PPP2PPP/R1BQ1RK1 w - - 0 9',
          line: ['Bxh7+', 'Kxh7', 'Ng5+'],
          prompt: 'Thực hành mở màn Món quà Hy Lạp: Tung hai nước đầu tiên xé toang thành Vua Đen!',
          explanation:
            'Bxh7+ kéo Vua ra khỏi lá chắn tốt, tiếp theo Ng5+ mở đường cho Hậu lên h5/g4 gây áp lực chí mạng lên thành Vua Đen.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
