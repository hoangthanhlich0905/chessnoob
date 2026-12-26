import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'endgames-lucena',
  title: 'Philidor và cầu Lucena',
  lessons: [
    {
      id: 'endgames-lucena-lesson',
      title: 'Philidor và cầu Lucena',
      body: 'Bên thủ trong Philidor dùng xe chặn hàng sáu đến khi tốt tiến rồi chiếu sau lưng. Bên thắng trong Lucena cắt vua, đưa xe tới hàng tư để che chiếu khi vua rời ô phong cấp.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Xe Trắng xây cầu Lucena thường dùng hàng nào?',
          options: ['Hàng tư', 'Hàng một', 'Hàng tám'],
          correct: 0,
          explanation:
            'Bên thủ trong Philidor dùng xe chặn hàng sáu đến khi tốt tiến rồi chiếu sau lưng. Bên thắng trong Lucena cắt vua, đưa xe tới hàng tư để che chiếu khi vua rời ô phong cấp.',
        },
        {
          type: 'board-spotter',
          fen: '2K5/2P2k2/8/8/8/8/r7/3R4 w - - 0 1',
          prompt: 'Chạm ô trên cột d để xe xây cầu.',
          targets: ['d4'],
          explanation:
            'Bên thủ trong Philidor dùng xe chặn hàng sáu đến khi tốt tiến rồi chiếu sau lưng. Bên thắng trong Lucena cắt vua, đưa xe tới hàng tư để che chiếu khi vua rời ô phong cấp.',
          skeleton: false,
        },
        {
          type: 'live-stockfish',
          fen: '2K5/2P2k2/8/8/8/8/r7/3R4 w - - 0 1',
          plies: 8,
          prompt: 'Giữ thế trong 4 nước hoặc chiếu bí sớm.',
          explanation: 'Đừng để mất lợi thế sau một nước sơ suất.',
        },
        {
          type: 'tactical-puzzle',
          line: ['Rd4'],
          fen: '2K5/2P2k2/8/8/8/8/r7/3R4 w - - 0 1',
          prompt: 'Đưa xe lên hàng tư, vẫn giữ cột d.',
          explanation:
            'Xe chuẩn bị che chiếu ngang khi vua rời c8. Vua đen chưa thể vượt qua cột d.',
        },
        {
          type: 'tactical-puzzle',
          line: ['Rc4'],
          fen: '8/2P2k2/8/2K5/3R4/8/8/2r5 w - - 0 1',
          prompt:
            'Xe đen đang chiếu từ phía sau. Xây nhịp cầu cuối cùng, vẫn giữ tốt c7.',
          explanation:
            'Nếu xe đen bắt xe c4 thì vua bắt lại. Tốt c7 chỉ còn cách ô phong cấp một bước.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
