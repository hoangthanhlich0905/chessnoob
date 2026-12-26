import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'positional-imbalance',
  title: 'Bảy bất đối xứng',
  lessons: [
    {
      id: 'positional-imbalance-lesson',
      title: 'Bảy bất đối xứng',
      body: 'So quân nhẹ, cấu trúc tốt, không gian, vật chất, cột và đường chéo, phát triển và quyền chủ động. Chọn điểm khác biệt có thể khai thác ngay.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Hơn không gian nhưng quân chưa ra hết. Ưu tiên gì?',
          options: ['Đổi hết quân', 'Đẩy mọi tốt', 'Hoàn tất phát triển'],
          correct: 2,
          explanation:
            'So quân nhẹ, cấu trúc tốt, không gian, vật chất, cột và đường chéo, phát triển và quyền chủ động. Chọn điểm khác biệt có thể khai thác ngay.',
        },
        {
          type: 'compare-moves',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5',
          arrows: ['O-O', 'd3', 'a3'],
          prompt: 'Nước nào bảo vệ vua và đưa xe vào cuộc?',
          explanation: 'Nhập thành đưa vua tới g1 và xe ra f1.',
          options: ['O-O', 'd3', 'a3'],
          correct: 0,
        },
        {
          type: 'board-spotter',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5',
          prompt: 'Chạm ô vua sẽ đến sau nhập thành gần.',
          targets: ['g1'],
          explanation: 'Nhập thành đưa vua tới g1 và xe ra f1.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
