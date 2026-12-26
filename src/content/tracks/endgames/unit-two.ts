import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'endgames-two',
  title: 'Nguyên lý hai điểm yếu',
  lessons: [
    {
      id: 'endgames-two-lesson',
      title: 'Nguyên lý hai điểm yếu',
      body: [
        "Nguyên tắc: Nguyên lý Hai Điểm Yếu (Principle of Two Weaknesses) là kỹ thuật chuyển hóa tối thượng ở đẳng cấp 2000+. Một điểm yếu đơn lẻ trên bàn cờ hầu như lúc nào đối thủ cũng giữ nổi — bạn chỉ bẻ gãy được hàng phòng thủ khi mở ra ĐIỂM YẾU THỨ HAI ở cánh đối diện!",
        "Cách thực hiện: Thực hiện quy trình 3 bước chuẩn mực của các Đại kiện tướng: (1) Cố định điểm yếu số 1 (ví dụ tốt g7 hoặc tốt cô lập d5) để TRÓI CHÂN Vua/quân địch phải canh giữ nó; (2) Không vội đẩy tốt ngay — cải thiện tối đa vị trí Vua và mọi quân mình trước (\"Do not hurry!\"); (3) Mở mặt trận thứ hai ở cánh xa (ví dụ tạo tốt thông cánh hậu hoặc đột phá tốt a/b), rồi tận dụng ưu thế không gian/tầm hoạt động chuyển quân sang cánh kia nhanh hơn đối thủ đang bị trói chân!",
        "Sai lầm hay gặp: Cứ húc đầu mãi vào một điểm yếu duy nhất đối thủ đã thủ kín dẫn tới hòa, hoặc vội đẩy tốt cánh kia trước khi trói chặt quân địch.",
        "Mẹo nhớ: \"1 điểm yếu địch thủ được — Trói chân ở điểm 1 rồi mở điểm yếu thứ 2 ở cánh xa, địch kéo qua không kịp là vỡ trận!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Khi đối thủ giữ chắc một cánh nên thử gì?',
          options: ['Tạo mục tiêu thứ hai', 'Đẩy tốt bừa', 'Lặp nước vô hạn'],
          correct: 0,
          explanation:
            'Nếu một điểm yếu được giữ đủ, tạo thêm mục tiêu ở cánh kia. Cải thiện từng quân trước khi đẩy tốt không thể quay lui. Đổi lượt bằng tam giác khi đối phương thiếu nước chờ.',
        },
        {
          type: 'board-spotter',
          fen: '6k1/p5p1/8/4K3/8/8/P5P1/8 w - - 0 1',
          prompt: 'Nếu đang nhắm g7, mục tiêu thứ hai nào ở cánh xa?',
          targets: ['a7'],
          explanation:
            'Nếu một điểm yếu được giữ đủ, tạo thêm mục tiêu ở cánh kia. Cải thiện từng quân trước khi đẩy tốt không thể quay lui. Đổi lượt bằng tam giác khi đối phương thiếu nước chờ.',
          skeleton: false,
        },
        {
          type: 'live-stockfish',
          fen: '6k1/p5p1/8/4K3/8/8/P5P1/8 w - - 0 1',
          plies: 8,
          prompt: 'Giữ thế trong 4 nước hoặc chiếu bí sớm.',
          explanation: 'Đừng để mất lợi thế sau một nước sơ suất.',
        },
        {
          type: 'tactical-puzzle',
          line: ['Kd6'],
          fen: '6k1/p5p1/8/4K3/8/8/P5P1/8 w - - 0 1',
          prompt:
            'Vua Đen ở gần g7. Đưa vua Trắng chéo lên hàng sáu về phía mục tiêu còn lại.',
          explanation:
            'Vua có thể đổi hướng sang c7 và b7. Đen không thể dùng một vua để bảo vệ hai cánh cùng lúc.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
