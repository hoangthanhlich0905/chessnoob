import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'positional-dynamic',
  title: 'Ưu thế động và tĩnh',
  lessons: [
    {
      id: 'positional-dynamic-lesson',
      title: 'Ưu thế động và tĩnh',
      body: 'Hai quân nhẹ phối hợp có thể mạnh hơn xe và tốt. Ba quân nhẹ cần chỗ đứng chắc để chống hậu. Lợi thế phát triển dễ mất, còn tốt yếu thường tồn tại lâu.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Ưu thế nào cần tận dụng sớm?',
          options: [
            'Có tốt thông xa',
            'Đối phương có tốt chồng',
            'Đi trước ba nhịp phát triển',
          ],
          correct: 2,
          explanation:
            'Hai quân nhẹ phối hợp có thể mạnh hơn xe và tốt. Ba quân nhẹ cần chỗ đứng chắc để chống hậu. Lợi thế phát triển dễ mất, còn tốt yếu thường tồn tại lâu.',
        },
        {
          type: 'compare-moves',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6',
          arrows: ['h3', 'd4', 'a3'],
          prompt:
            'Muốn đánh ngay vào tượng c5 bằng tốt ở trung tâm, chọn nước nào?',
          explanation: 'Tốt d4 tấn công cả tượng lẫn tốt e5.',
          options: ['h3', 'd4', 'a3'],
          correct: 1,
        },
        {
          type: 'board-spotter',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6',
          prompt: 'Chạm tượng đen bị tốt d4 đuổi.',
          targets: ['c5'],
          explanation: 'Tốt d4 tấn công cả tượng lẫn tốt e5.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
