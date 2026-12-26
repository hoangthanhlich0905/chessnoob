import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'tactics-save',
  title: 'Bẫy hòa và phản ghim',
  lessons: [
    {
      id: 'tactics-save-lesson',
      title: 'Bẫy hòa và phản ghim',
      body: 'Khi kém quân, tìm chiếu vĩnh viễn, phản ghim và khả năng tự hết nước đi. Muốn hòa do hết nước, bên tới lượt phải hết nước hợp lệ và không bị chiếu.',
      activities: [
        {
          type: 'board-quiz',
          prompt:
            'Vua hết đường, không bị chiếu, không quân nào khác đi được. Kết quả?',
          options: ['Hòa', 'Thua', 'Thắng'],
          correct: 0,
          explanation:
            'Khi kém quân, tìm chiếu vĩnh viễn, phản ghim và khả năng tự hết nước đi. Muốn hòa do hết nước, bên tới lượt phải hết nước hợp lệ và không bị chiếu.',
        },
        {
          type: 'board-spotter',
          fen: '7k/5K2/6Q1/8/8/8/8/8 b - - 0 1',
          prompt: 'Chạm quân hết nước đi nhưng không bị chiếu.',
          targets: ['h8'],
          explanation:
            'Khi kém quân, tìm chiếu vĩnh viễn, phản ghim và khả năng tự hết nước đi. Muốn hòa do hết nước, bên tới lượt phải hết nước hợp lệ và không bị chiếu.',
          skeleton: false,
        },
        {
          type: 'tactical-puzzle',
          fen: '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1',
          line: ['Ra8#'],
          prompt: 'Tìm nước quyết định.',
          explanation: 'Xe khóa hàng cuối, ba tốt chặn lối thoát.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
