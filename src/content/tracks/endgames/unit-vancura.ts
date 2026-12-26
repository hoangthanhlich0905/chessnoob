import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'endgames-vancura',
  title: 'Phòng thủ Vancura',
  lessons: [
    {
      id: 'endgames-vancura-lesson',
      title: 'Phòng thủ Vancura',
      body: 'Gặp tốt biên còn ở hàng sáu và xe chặn trước nó, dùng xe đánh ngang vào tốt từ xa. Giữ khoảng cách chiếu bên sườn. Trong thế khác, vua thường về cánh ngắn để xe có cánh dài.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Cách gây sức ép điển hình của Vancura?',
          options: [
            'Xe đánh ngang tốt biên',
            'Nhốt xe trong góc',
            'Đổi xe bằng mọi giá',
          ],
          correct: 0,
          explanation:
            'Gặp tốt biên còn ở hàng sáu và xe chặn trước nó, dùng xe đánh ngang vào tốt từ xa. Giữ khoảng cách chiếu bên sườn. Trong thế khác, vua thường về cánh ngắn để xe có cánh dài.',
        },
        {
          type: 'board-spotter',
          fen: 'R7/6k1/P4r2/1K6/8/8/8/8 w - - 0 1',
          prompt: 'Xe đen đang tấn công ngang tốt nào?',
          targets: ['a6'],
          explanation:
            'Gặp tốt biên còn ở hàng sáu và xe chặn trước nó, dùng xe đánh ngang vào tốt từ xa. Giữ khoảng cách chiếu bên sườn. Trong thế khác, vua thường về cánh ngắn để xe có cánh dài.',
          skeleton: false,
        },
        {
          type: 'live-stockfish',
          fen: 'R7/6k1/P4r2/1K6/8/8/8/8 w - - 0 1',
          plies: 8,
          prompt: 'Giữ thế trong 4 nước hoặc chiếu bí sớm.',
          explanation: 'Đừng để mất lợi thế sau một nước sơ suất.',
        },
        {
          type: 'tactical-puzzle',
          line: ['Rf5+'],
          fen: 'R7/6k1/P4r2/1K6/8/8/8/8 b - - 0 1',
          prompt: 'Giữ khoảng cách trên cột f, chiếu ngang để ngăn vua tới c6.',
          explanation:
            'Xe f5 chiếu từ bên sườn. Sau khi vua né, hãy tính đường quay về hàng sáu để lại công kích tốt biên.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
