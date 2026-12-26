import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'opening-principles-pillars',
  title: 'Bốn nền tảng khai cuộc',
  lessons: [
    {
      id: 'opening-principles-pillars-lesson',
      title: 'Bốn nền tảng khai cuộc',
      body: 'Tranh trung tâm, đưa mã và tượng ra, bảo vệ vua, rồi nối hai xe. Đẩy tốt biên nhiều lần thường khiến bạn chậm phát triển.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Tại sao e4 là một nước mở đầu tự nhiên?',
          options: [
            'Kiểm soát d5 và mở đường cho tượng',
            'Lập tức nối hai xe',
            'Bảo vệ f2 bằng mã',
          ],
          correct: 0,
          explanation:
            'Tranh trung tâm, đưa mã và tượng ra, bảo vệ vua, rồi nối hai xe. Đẩy tốt biên nhiều lần thường khiến bạn chậm phát triển.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'e4 e5',
          line: ['Nf3'],
          prompt: 'Phát triển mã tấn công e5.',
          explanation:
            'Tranh trung tâm, đưa mã và tượng ra, bảo vệ vua, rồi nối hai xe. Đẩy tốt biên nhiều lần thường khiến bạn chậm phát triển.',
        },
        {
          type: 'board-spotter',
          fen: 'e4 e5',
          prompt: 'Ô đích của mã g1 để công e5?',
          targets: ['f3'],
          explanation:
            'Tranh trung tâm, đưa mã và tượng ra, bảo vệ vua, rồi nối hai xe. Đẩy tốt biên nhiều lần thường khiến bạn chậm phát triển.',
          skeleton: false,
        },
      ],
    },
  ],
} satisfies UnitDefinition
