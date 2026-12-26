import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'pawn-structures-carlsbad',
  title: 'Carlsbad và đòn thiểu số',
  lessons: [
    {
      id: 'pawn-structures-carlsbad-lesson',
      title: 'Carlsbad và đòn thiểu số',
      body: 'Dùng hai tốt biên bẻ ba tốt bên kia. Sau b4 và b5, đổi ở c6 để tạo mục tiêu cho xe trên cột c.',
      activities: [
        {
          type: 'board-spotter',
          fen: 'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5',
          prompt:
            'Chạm ô đẩy tốt b hai bước. Đòn b4–b5 thường muốn tạo điểm yếu nào?',
          targets: ['b4'],
          explanation:
            'Dùng hai tốt biên bẻ ba tốt bên kia. Sau b4 và b5, đổi ở c6 để tạo mục tiêu cho xe trên cột c.',
          skeleton: true,
          options: ['Vua e1', 'Tốt h2', 'Tốt c6'],
          correct: 2,
        },
        {
          type: 'board-spotter',
          fen: 'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5',
          prompt: 'Chạm ô đẩy tốt b hai bước.',
          targets: ['b4'],
          explanation:
            'Dùng hai tốt biên bẻ ba tốt bên kia. Sau b4 và b5, đổi ở c6 để tạo mục tiêu cho xe trên cột c.',
          skeleton: false,
        },
        {
          type: 'tactical-puzzle',
          line: ['b4'],
          fen: '6k1/pp3ppp/2p5/3p4/3P4/4P3/PP3PPP/2R3K1 w - - 0 1',
          prompt: 'Bắt đầu tấn công thiểu số. Đưa tốt b lên hàng tư.',
          explanation:
            'Mục tiêu là b5. Sau khi đổi ở c6, xe c1 có thể tạo áp lực trên cột c.',
        },
        {
          type: 'tactical-puzzle',
          line: ['bxc6', 'bxc6', 'Rxc6'],
          fen: '6k1/pp3ppp/2p5/1P1p4/3P4/4P3/P4PPP/2R3K1 w - - 0 1',
          prompt: 'Đổi ở c6 rồi dùng xe khai thác tốt không được bảo vệ.',
          explanation:
            'Khi tốt b7 bị kéo sang c6, xe c1 có đường thẳng tới đó. Trong thực chiến, Đen thường bố trí quân giữ c6 trước.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
