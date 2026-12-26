import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'tactics-wood',
  title: 'Bốn vòng gõ kiến',
  lessons: [
    {
      id: 'tactics-wood-lesson',
      title: 'Bốn vòng gõ kiến',
      body: 'Lặp cùng bộ thế cờ qua bốn vòng. Mỗi vòng giảm một nửa thời gian. Nhận ra mẫu trước, sau đó kiểm tra lại các nước thoát.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Khi tốc độ tăng nhưng sai liên tiếp, nên làm gì?',
          options: [
            'Tính lại các ô thoát',
            'Bỏ qua nước đáp',
            'Chỉ nhìn quân đang chiếu',
          ],
          correct: 0,
          explanation:
            'Lặp cùng bộ thế cờ qua bốn vòng. Mỗi vòng giảm một nửa thời gian. Nhận ra mẫu trước, sau đó kiểm tra lại các nước thoát.',
        },
        {
          type: 'tactical-puzzle',
          fen: '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1',
          line: ['Ra8#'],
          prompt: 'Tìm nước quyết định.',
          explanation: 'Xe khóa hàng cuối, ba tốt chặn lối thoát.',
          wood: true,
        },
        {
          type: 'tactical-puzzle',
          fen: 'e4 e5 Bc4 Nc6 Qh5 Nf6',
          line: ['Qxf7#'],
          prompt: 'Tìm nước quyết định.',
          explanation: 'Tượng c4 bảo vệ hậu ở f7.',
          wood: true,
        },
        {
          type: 'tactical-puzzle',
          fen: '6rk/6pp/8/4N3/8/8/8/6K1 w - - 0 1',
          line: ['Nf7#'],
          prompt: 'Tìm nước quyết định.',
          explanation: 'Mã chiếu khi vua bị chính xe và tốt của mình vây kín.',
          wood: true,
        },
      ],
    },
  ],
} satisfies UnitDefinition
