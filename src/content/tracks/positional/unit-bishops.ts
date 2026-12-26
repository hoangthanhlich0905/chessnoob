import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'positional-bishops',
  title: 'Tượng tốt và tượng xấu',
  lessons: [
    {
      id: 'positional-bishops-lesson',
      title: 'Tượng tốt và tượng xấu',
      body: 'Tượng vướng xích tốt cùng màu sẽ yếu nếu bị nhốt bên trong. Đưa nó ra ngoài xích hoặc đổi đi. Khi còn hậu, tượng khác màu thường giúp bên tấn công.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Cách giải phóng tượng bị xích tốt chặn?',
          options: [
            'Khóa thêm tốt cùng màu',
            'Đưa ra ngoài xích',
            'Đổi xe duy nhất',
          ],
          correct: 1,
          explanation:
            'Tượng vướng xích tốt cùng màu sẽ yếu nếu bị nhốt bên trong. Đưa nó ra ngoài xích hoặc đổi đi. Khi còn hậu, tượng khác màu thường giúp bên tấn công.',
        },
        {
          type: 'compare-moves',
          fen: 'd4 d5 Bf4 Nf6',
          arrows: ['e3', 'Bc1', 'h4'],
          prompt:
            'Tượng đã ra ngoài xích. Nước nào củng cố d4 và mở đường cho tượng f1?',
          explanation: 'e3 giữ d4, còn tượng f4 không bị nhốt ở c1.',
          options: ['e3', 'Bc1', 'h4'],
          correct: 0,
        },
        {
          type: 'board-spotter',
          fen: 'd4 d5 Bf4 Nf6',
          prompt: 'Chọn ô mà tốt e cần đến để bảo vệ d4.',
          targets: ['e3'],
          explanation: 'e3 giữ d4, còn tượng f4 không bị nhốt ở c1.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
