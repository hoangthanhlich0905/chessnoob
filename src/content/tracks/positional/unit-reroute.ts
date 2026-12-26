import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'positional-reroute',
  title: 'Cải thiện quân tệ nhất',
  lessons: [
    {
      id: 'positional-reroute-lesson',
      title: 'Cải thiện quân tệ nhất',
      body: 'Khi chưa có đòn ép, xác định quân ít ô hoạt động nhất. Chọn ô đích tốt hơn rồi tính ngược từng chặng để đến đó.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Mã b1 trong thế Ý chậm có thể cơ động thế nào sau Re1?',
          options: ['Tới thẳng f5', 'Qua a2 và a3', 'Qua d2 và f1 đến g3'],
          correct: 2,
          explanation:
            'Khi chưa có đòn ép, xác định quân ít ô hoạt động nhất. Chọn ô đích tốt hơn rồi tính ngược từng chặng để đến đó.',
        },
        {
          type: 'compare-moves',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6 Bb3 Ba7 Re1 O-O h3 h6',
          arrows: ['Kh1', 'Nbd2', 'g3'],
          prompt: 'Mã b1 cần sang g3 qua f1. Nước nào khởi đầu hành trình?',
          explanation: 'Nbd2 mở b1, rồi Nf1 và Ng3.',
          options: ['Kh1', 'Nbd2', 'g3'],
          correct: 1,
        },
        {
          type: 'board-spotter',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6 Bb3 Ba7 Re1 O-O h3 h6',
          prompt: 'Chọn đích cuối đã định của mã b1.',
          targets: ['g3'],
          explanation: 'Nbd2 mở b1, rồi Nf1 và Ng3.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
