import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'tactics-surprise',
  title: 'Nước xen giữa và phong cấp',
  lessons: [
    {
      id: 'tactics-surprise-lesson',
      title: 'Nước xen giữa và phong cấp',
      body: 'Trước khi bắt trả, tìm nước chiếu xen giữa. Quân chắc chắn sẽ mất có thể ăn thêm vật chất. Đôi khi phong mã mới chiếu được ngay hoặc tránh hòa.',
      activities: [
        {
          type: 'board-quiz',
          prompt:
            'Quân nào có thể chiếu ngay khi phong cấp mà hậu không làm được?',
          options: ['Mã', 'Tượng', 'Xe'],
          correct: 0,
          explanation:
            'Trước khi bắt trả, tìm nước chiếu xen giữa. Quân chắc chắn sẽ mất có thể ăn thêm vật chất. Đôi khi phong mã mới chiếu được ngay hoặc tránh hòa.',
        },
        {
          type: 'tactical-puzzle',
          fen: '8/4P3/5k2/8/8/8/8/6K1 w - - 0 1',
          line: ['e8=N+'],
          prompt: 'Phong cấp có chiếu.',
          explanation: 'Mã chiếu ngay ở f6.',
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
