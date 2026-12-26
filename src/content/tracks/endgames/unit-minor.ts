import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'endgames-minor',
  title: 'Tàn quân nhẹ',
  lessons: [
    {
      id: 'endgames-minor-lesson',
      title: 'Tàn quân nhẹ',
      body: 'Tượng thích hai cánh mở, mã thích mục tiêu cố định gần nhau. Nếu chỉ còn tốt biên và tượng sai màu ô phong cấp, vua thủ đến góc kịp thường giữ hòa.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Tốt a trắng cần tượng màu nào để kiểm soát a8?',
          options: ['Đen', 'Trắng'],
          correct: 1,
          explanation:
            'Tượng thích hai cánh mở, mã thích mục tiêu cố định gần nhau. Nếu chỉ còn tốt biên và tượng sai màu ô phong cấp, vua thủ đến góc kịp thường giữ hòa.',
        },
        {
          type: 'board-spotter',
          fen: 'k7/P7/2K5/8/8/8/3B4/8 w - - 0 1',
          prompt: 'Tượng cần kiểm soát ô phong cấp nào?',
          targets: ['a8'],
          explanation:
            'Tượng thích hai cánh mở, mã thích mục tiêu cố định gần nhau. Nếu chỉ còn tốt biên và tượng sai màu ô phong cấp, vua thủ đến góc kịp thường giữ hòa.',
          skeleton: false,
        },
        {
          type: 'live-stockfish',
          fen: 'k7/P7/2K5/8/8/8/3B4/8 w - - 0 1',
          plies: 8,
          prompt: 'Giữ thế trong 4 nước hoặc chiếu bí sớm.',
          explanation: 'Đừng để mất lợi thế sau một nước sơ suất.',
        },
        {
          type: 'tactical-puzzle',
          line: ['Ka8'],
          fen: '1k6/8/P1K5/8/3B4/8/8/8 b - - 0 1',
          prompt: 'Tượng trắng đi ô đen. Đưa vua vào góc phong cấp khác màu.',
          explanation:
            'Ô a8 màu sáng. Khi vua đứng đó, tượng ô đen không thể chiếu đuổi.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
