import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'mental-os-read',
  title: 'Đọc nước đối thủ',
  lessons: [
    {
      id: 'mental-os-read-lesson',
      title: 'Đọc nước đối thủ',
      body: [
        'Nguyên tắc: Đừng bao giờ chơi cờ "một mình". Mỗi nước đi của đối thủ đều để lại hai dấu vết: điều nó VỪA TẠO RA (ở ô mới) và điều nó VỪA BỎ LẠI (ở ô cũ). Cao thủ luôn đọc cả hai chiều ngay khi quân địch vừa chạm bàn.',
        'Cách thực hiện: Tự hỏi ngay 3 câu theo quỹ đạo đi của đối thủ: (1) Quân ở ô mới đang đe dọa ăn gì hoặc tiến tới đâu? (2) Đường chéo/cột dọc nào vừa mở ra phía sau nó? (3) Quân/ô trọng yếu nào vừa mất người bảo vệ khi nó rời ô cũ?',
        'Sai lầm hay gặp: Chỉ chú ý vào ô đích của đối thủ (hoặc tệ hơn: bỏ qua hoàn toàn nước đi của đối thủ để đi tiếp kế hoạch cũ của mình) mà không nhận ra đối thủ vừa tự làm lỏng một quân hoặc vừa mở đường chiếu mở.',
        'Mẹo nhớ: "Địch vừa đi đâu — Địch vừa dọa gì — Địch vừa bỏ rơi ô nào?"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Khi Mã Đen vừa rời f6 đi nơi khác, ngoài ô đích mới bạn bắt buộc phải kiểm tra thêm điều gì?',
          options: [
            'Các ô và quân mà Mã f6 vừa ngừng bảo vệ (như h7, d5, e4) cùng đường chéo vừa mở',
            'Chỉ kiểm tra hai ô nhập thành',
            'Chỉ kiểm tra hàng cuối cùng',
          ],
          correct: 0,
          explanation:
            'Mọi quân rời đi đều đồng thời mở đường phía sau và bỏ nhiệm vụ bảo vệ cũ — rất nhiều đòn chiến thuật sinh ra từ chính ô vừa bị bỏ trống.',
        },
        {
          type: 'blunder-timer',
          seconds: 8,
          fen: 'e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5',
          candidateSan: 'O-O',
          line: [],
          prompt: 'O-O trong thế Ý này có an toàn không?',
          explanation:
            'An toàn! Vua vào thành vững chắc, nối hai Xe và Đen không có đòn chiến thuật nào trừng phạt.',
          options: ['An toàn', 'Sai lầm'],
          correct: 0,
        },
        {
          type: 'board-spotter',
          fen: 'e4 e5 Nf3 Nc6 Bc4',
          prompt: 'Tượng c4 vừa tiến ra đang nhắm trực tiếp vào điểm yếu nào cạnh Vua Đen?',
          targets: ['f7'],
          explanation:
            'f7 chỉ có duy nhất Vua Đen bảo vệ lúc đầu ván — đọc ra mục tiêu của Bc4 giúp bạn luôn cảnh giác với các đòn Ng5 hay Bxf7+.',
          skeleton: false,
        },
        {
          type: 'tactical-puzzle',
          fen: 'r2qk2r/ppp2ppp/5n2/4p3/1b2P3/5N2/PP3PPP/RNBQ1RK1 w kq - 0 6',
          line: ['Qa4+', 'c6', 'Qxb4'],
          prompt: 'Đen vừa đưa Tượng ra b4 không có quân bảo vệ khi Vua còn ở e8. Khai thác ngay!',
          explanation:
            'Qa4+ chiếu Vua e8 đồng thời tấn công Tượng b4 đứng lỏng. Dù Đen chắn c6 hay chạy Vua, Trắng vẫn ăn trọn Tượng b4.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
