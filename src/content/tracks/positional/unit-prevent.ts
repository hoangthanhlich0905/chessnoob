import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'positional-prevent',
  title: 'Phòng ngừa chủ động',
  lessons: [
    {
      id: 'positional-prevent-lesson',
      title: 'Phòng ngừa chủ động',
      body: [
        "Nguyên tắc: Phòng ngừa chủ động (Prophylaxis — bí kíp tối thượng của Nimzowitsch, Petrosian và Karpov) là nghệ thuật bóp chết kế hoạch của đối thủ NGAY TỪ TRONG TRỨNG NƯỚC trước khi nó kịp thành hình.",
        "Cách thực hiện: Ở mọi thế cờ trung cuộc không có nước ép buộc, hãy tự hỏi câu thần chú của Karpov: \"Nếu bây giờ là LƯỢT ĐỐI THỦ ĐI LIÊN TIẾP, họ muốn đi nước gì nhất?\" (ví dụ ...Bg4 ghim Mã, ...d5 giải phóng, ...Nb4 xâm nhập). Sau đó tìm một nước vừa NGĂN CHẶN ý đồ đó vừa CẢI THIỆN vị trí của mình (như h3 ngăn ...Bg4 đồng thời tạo ô thoát cho Vua!).",
        "Sai lầm hay gặp: Mải mê chạy kế hoạch tấn công của mình mà không thèm để ý đối thủ sắp tung đòn phá ...d5 hoặc ...Bg4 làm tan vỡ toàn bộ đội hình.",
        "Mẹo nhớ: \"Hỏi ngay: Địch muốn làm gì tiếp theo? → Chặn kế hoạch địch bằng một nước hữu ích cho chính mình!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt:
            'Đối thủ định ghim mã bằng Bg4. Nước tốt nào kiểm soát g4 cho Trắng?',
          options: ['a3', 'h3', 'b4'],
          correct: 1,
          explanation:
            'Hãy tưởng tượng mình nhường đối thủ một lượt. Xác định kế hoạch tốt nhất của họ, rồi tìm nước vừa ngăn kế hoạch đó vừa cải thiện quân mình.',
        },
        {
          type: 'compare-moves',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d3 d6',
          arrows: ['h3', 'a3', 'O-O'],
          prompt: 'Chọn nước trực tiếp ngăn …Bg4 bằng tốt.',
          explanation: 'Tốt h3 khống chế g4, tránh ghim mã f3.',
          options: ['h3', 'a3', 'O-O'],
          correct: 0,
        },
        {
          type: 'board-spotter',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d3 d6',
          prompt: 'Chạm ô mà tượng Đen muốn tới để ghim mã.',
          targets: ['g4'],
          explanation: 'Tốt h3 khống chế g4, tránh ghim mã f3.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
