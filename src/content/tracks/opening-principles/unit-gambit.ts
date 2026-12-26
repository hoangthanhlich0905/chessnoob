import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'opening-principles-gambit',
  title: 'Nhận hay từ chối tốt thí',
  lessons: [
    {
      id: 'opening-principles-gambit-lesson',
      title: 'Nhận hay từ chối tốt thí',
      body: 'Tính số nhịp phải dùng để giữ tốt. Nếu hậu có thể bị nhốt hoặc vua kẹt giữa, trả tốt để kịp phát triển.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Ăn thêm tốt khiến hậu bị đuổi ba nhịp. Nên cân nhắc gì?',
          options: [
            'Đưa cả xe đi giữ tốt',
            'Trả tốt để phát triển',
            'Đổi vua lấy nhịp',
          ],
          correct: 1,
          explanation:
            'Tính số nhịp phải dùng để giữ tốt. Nếu hậu có thể bị nhốt hoặc vua kẹt giữa, trả tốt để kịp phát triển.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4',
          line: ['Bxb4'],
          prompt: 'Nhận tốt thí bằng tượng.',
          explanation:
            'Tính số nhịp phải dùng để giữ tốt. Nếu hậu có thể bị nhốt hoặc vua kẹt giữa, trả tốt để kịp phát triển.',
        },
        {
          type: 'board-spotter',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4',
          prompt: 'Tốt nào vừa tấn công tượng?',
          targets: ['b4'],
          explanation:
            'Tính số nhịp phải dùng để giữ tốt. Nếu hậu có thể bị nhốt hoặc vua kẹt giữa, trả tốt để kịp phát triển.',
          skeleton: false,
        },
      ],
    },
  ],
} satisfies UnitDefinition
