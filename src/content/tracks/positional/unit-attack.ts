import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'positional-attack',
  title: 'Tấn công thành vua',
  lessons: [
    {
      id: 'positional-attack-lesson',
      title: 'Tấn công thành vua',
      body: 'Tính đường đưa xe lên hàng ba rồi sang cánh vua. Với đòn Bxh7+, phải xét cả đường chạy g6 của vua sau Ng5+ và khả năng hậu tham chiến.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Sau khi thí tượng trên h7 cần tính gì?',
          options: [
            'Đường chạy của vua và quân tiếp viện',
            'Màu của xe',
            'Số tốt cánh hậu',
          ],
          correct: 0,
          explanation:
            'Tính đường đưa xe lên hàng ba rồi sang cánh vua. Với đòn Bxh7+, phải xét cả đường chạy g6 của vua sau Ng5+ và khả năng hậu tham chiến.',
        },
        {
          type: 'compare-moves',
          fen: '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1',
          arrows: ['Ra3', 'h3', 'Ra8#'],
          prompt: 'Có nên đưa xe qua hàng ba hay kết thúc ngay?',
          explanation: 'Ra8 chiếu bí vì Đen không có ô thoát.',
          options: ['Ra3', 'h3', 'Ra8#'],
          correct: 2,
        },
        {
          type: 'board-spotter',
          fen: '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1',
          prompt: 'Chạm ô xe sẽ đến để chiếu bí.',
          targets: ['a8'],
          explanation: 'Ra8 chiếu bí vì Đen không có ô thoát.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
