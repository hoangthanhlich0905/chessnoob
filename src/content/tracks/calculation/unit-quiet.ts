import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'calculation-quiet',
  title: 'Nước đi thầm lặng',
  lessons: [
    {
      id: 'calculation-quiet-lesson',
      title: 'Nước đi thầm lặng',
      body: 'Nếu mọi nước chiếu đều hết lực, thử khống chế ô chạy hoặc dọn đường cho quân nặng. Tính cả nước phòng ngừa của đối thủ.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Địch chỉ còn một ô thoát. Ngoài chiếu hãy thử gì?',
          options: ['Lùi hết quân', 'Đổi mọi tốt', 'Khống chế ô thoát'],
          correct: 2,
          explanation:
            'Nếu mọi nước chiếu đều hết lực, thử khống chế ô chạy hoặc dọn đường cho quân nặng. Tính cả nước phòng ngừa của đối thủ.',
        },
        {
          type: 'blind-calc',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5',
          line: ['d5', 'exd5', 'Na5'],
          prompt: 'Sau …d5 exd5 Na5, mã nào vừa đi?',
          options: ['Mã c6', 'Mã f6'],
          correct: 0,
          explanation:
            'Nếu mọi nước chiếu đều hết lực, thử khống chế ô chạy hoặc dọn đường cho quân nặng. Tính cả nước phòng ngừa của đối thủ.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'e4 e5 Bc4 Nc6 Qh5 Nf6',
          line: ['Qxf7#'],
          prompt: 'Tìm nước quyết định.',
          explanation: 'Tượng c4 bảo vệ hậu ở f7.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
