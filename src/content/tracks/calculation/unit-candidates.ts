import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'calculation-candidates',
  title: 'Chọn ứng viên và điểm dừng',
  lessons: [
    {
      id: 'calculation-candidates-lesson',
      title: 'Chọn ứng viên và điểm dừng',
      body: 'Liệt kê vài nước đáng tính. Tiếp tục đến khi hết đòn ép và có thể so vật chất, độ an toàn vua và hoạt động quân.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Khi nào có thể dừng một nhánh?',
          options: [
            'Bất cứ sau hai nước',
            'Thế đã lắng và đánh giá được',
            'Khi vừa bắt hậu',
          ],
          correct: 1,
          explanation:
            'Liệt kê vài nước đáng tính. Tiếp tục đến khi hết đòn ép và có thể so vật chất, độ an toàn vua và hoạt động quân.',
        },
        {
          type: 'blind-calc',
          fen: 'e4 e5 Nf3 Nc6',
          line: ['Nxe5', 'Nxe5'],
          prompt: 'Mã nào của Đen vừa bắt lại?',
          options: ['Mã c6', 'Mã g8'],
          correct: 0,
          explanation:
            'Liệt kê vài nước đáng tính. Tiếp tục đến khi hết đòn ép và có thể so vật chất, độ an toàn vua và hoạt động quân.',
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
