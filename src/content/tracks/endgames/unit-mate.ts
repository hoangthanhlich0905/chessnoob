import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'endgames-mate',
  title: 'Chiếu bí kỹ thuật',
  lessons: [
    {
      id: 'endgames-mate-lesson',
      title: 'Chiếu bí kỹ thuật',
      body: 'Hai xe siết từng hàng. Với một xe hoặc hậu, thu nhỏ hộp chứa vua địch rồi đưa vua mình hỗ trợ. Hai tượng cần cắt đường chéo cùng nhau. Để lại ít nhất một nước hợp lệ trước khi chiếu bí.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Khi còn hậu và vua chống vua, cần tránh điều gì?',
          options: ['Hòa do hết nước đi', 'Đổi tốt', 'Bị nhập thành'],
          correct: 0,
          explanation:
            'Hai xe siết từng hàng. Với một xe hoặc hậu, thu nhỏ hộp chứa vua địch rồi đưa vua mình hỗ trợ. Hai tượng cần cắt đường chéo cùng nhau. Để lại ít nhất một nước hợp lệ trước khi chiếu bí.',
        },
        {
          type: 'board-spotter',
          fen: '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1',
          prompt: 'Chọn ô chiếu bí cho xe.',
          targets: ['a8'],
          explanation:
            'Hai xe siết từng hàng. Với một xe hoặc hậu, thu nhỏ hộp chứa vua địch rồi đưa vua mình hỗ trợ. Hai tượng cần cắt đường chéo cùng nhau. Để lại ít nhất một nước hợp lệ trước khi chiếu bí.',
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
