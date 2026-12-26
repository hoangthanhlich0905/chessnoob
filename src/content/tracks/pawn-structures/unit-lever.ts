import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'pawn-structures-lever',
  title: 'Giữ sức căng hay đẩy phá?',
  lessons: [
    {
      id: 'pawn-structures-lever-lesson',
      title: 'Giữ sức căng hay đẩy phá?',
      body: 'Trước khi đổi tốt, hình dung cột mở thuộc về ai và quân nào được giải phóng. Giữ sức căng nếu đối thủ chưa thể giải quyết thuận lợi.',
      activities: [
        {
          type: 'board-spotter',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6',
          prompt:
            'Chạm ô đẩy phá do c3 hỗ trợ. Một đòn bẩy tốt thường nhằm làm gì?',
          targets: ['d4'],
          explanation:
            'Trước khi đổi tốt, hình dung cột mở thuộc về ai và quân nào được giải phóng. Giữ sức căng nếu đối thủ chưa thể giải quyết thuận lợi.',
          skeleton: true,
          options: [
            'Mở đường cho quân mình',
            'Khóa mọi cột mãi mãi',
            'Đổi cả hai xe',
          ],
          correct: 0,
        },
        {
          type: 'board-spotter',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6',
          prompt: 'Chạm ô đẩy phá do c3 hỗ trợ.',
          targets: ['d4'],
          explanation:
            'Trước khi đổi tốt, hình dung cột mở thuộc về ai và quân nào được giải phóng. Giữ sức căng nếu đối thủ chưa thể giải quyết thuận lợi.',
          skeleton: false,
        },
        {
          type: 'tactical-puzzle',
          line: ['d4', 'exd4', 'cxd4'],
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6',
          prompt:
            'Đánh vào tượng c5. Sau khi Đen đổi tốt, bắt lại bằng tốt để có trung tâm rộng.',
          explanation:
            'Hai tốt d4 và e4 kiểm soát c5, d5, e5 và f5. Đen có thể tranh thủ chiếu ở b4.',
        },
        {
          type: 'tactical-puzzle',
          line: ['Bb4+'],
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4',
          prompt: 'Đến lượt Đen. Rút tượng kèm chiếu để Trắng phải đáp lại.',
          explanation:
            'Từ b4, tượng chiếu qua c3 và d2. Cả hai ô vừa trống sau chuỗi đổi tốt.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
