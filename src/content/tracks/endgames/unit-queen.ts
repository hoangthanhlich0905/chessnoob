import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'endgames-queen',
  title: 'Tàn hậu và pháo đài',
  lessons: [
    {
      id: 'endgames-queen-lesson',
      title: 'Tàn hậu và pháo đài',
      body: 'Chống tốt sắp phong, dùng chiếu buộc vua chặn tốt rồi tiến vua mình. Với tốt cột a, c, f hoặc h phải tính bẫy hết nước đi. Tìm chiếu chéo để đổi hậu khi có lợi.',
      activities: [
        {
          type: 'board-quiz',
          prompt:
            'Nhóm tốt nào có tài nguyên hòa đặc biệt ở hàng bảy chống hậu?',
          options: ['b, d, e, g', 'a, c, f, h'],
          correct: 1,
          explanation:
            'Chống tốt sắp phong, dùng chiếu buộc vua chặn tốt rồi tiến vua mình. Với tốt cột a, c, f hoặc h phải tính bẫy hết nước đi. Tìm chiếu chéo để đổi hậu khi có lợi.',
        },
        {
          type: 'board-spotter',
          fen: '8/8/5K2/8/8/8/2p3Q1/2k5 w - - 0 1',
          prompt: 'Chọn ô phong cấp của Đen.',
          targets: ['c1'],
          explanation:
            'Chống tốt sắp phong, dùng chiếu buộc vua chặn tốt rồi tiến vua mình. Với tốt cột a, c, f hoặc h phải tính bẫy hết nước đi. Tìm chiếu chéo để đổi hậu khi có lợi.',
          skeleton: false,
        },
        {
          type: 'live-stockfish',
          fen: '8/8/5K2/8/8/8/2p3Q1/2k5 w - - 0 1',
          plies: 8,
          prompt: 'Giữ thế trong 4 nước hoặc chiếu bí sớm.',
          explanation: 'Đừng để mất lợi thế sau một nước sơ suất.',
        },
        {
          type: 'tactical-puzzle',
          line: ['Qg5+'],
          fen: '8/8/5K2/8/8/8/2p3Q1/2k5 w - - 0 1',
          prompt: 'Chiếu chéo bằng hậu trên cột g để buộc vua đen di chuyển.',
          explanation:
            'Đường chéo g5–f4–e3–d2–c1 đưa vua đen vào thế bị chiếu. Trước tốt c, luôn kiểm tra khả năng hết nước đi.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
