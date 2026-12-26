import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'tactics-combo',
  title: 'Phối hợp dẫn dụ và đánh lạc hướng',
  lessons: [
    {
      id: 'tactics-combo-lesson',
      title: 'Phối hợp dẫn dụ và đánh lạc hướng',
      body: 'Dẫn dụ đưa quân vào ô xấu, đánh lạc hướng kéo nó khỏi nhiệm vụ. Còn có loại quân phòng thủ, dọn đường, cắt liên lạc và tấn công xuyên qua một quân.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Muốn kéo xe khỏi hàng đáy là đòn gì?',
          options: ['Đối vua', 'Bắt qua đường', 'Đánh lạc hướng'],
          correct: 2,
          explanation:
            'Dẫn dụ đưa quân vào ô xấu, đánh lạc hướng kéo nó khỏi nhiệm vụ. Còn có loại quân phòng thủ, dọn đường, cắt liên lạc và tấn công xuyên qua một quân.',
        },
        {
          type: 'tactical-puzzle',
          fen: '4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 16',
          line: ['Qb8+', 'Nxb8', 'Rd8#'],
          prompt: 'Tìm nước quyết định.',
          explanation: 'Xe khống chế hàng cuối.',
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
