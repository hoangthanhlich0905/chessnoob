import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'positional-prevent',
  title: 'Phòng ngừa chủ động',
  lessons: [
    {
      id: 'positional-prevent-lesson',
      title: 'Phòng ngừa chủ động',
      body: 'Hãy tưởng tượng mình nhường đối thủ một lượt. Xác định kế hoạch tốt nhất của họ, rồi tìm nước vừa ngăn kế hoạch đó vừa cải thiện quân mình.',
      activities: [
        {
          type: 'board-quiz',
          prompt:
            'Đối thủ định ghim mã bằng Bg4. Nước tốt nào kiểm soát g4 cho Trắng?',
          options: ['a3', 'h3', 'b4'],
          correct: 1,
          explanation:
            'Hãy tưởng tượng mình nhường đối thủ một lượt. Xác định kế hoạch tốt nhất của họ, rồi tìm nước vừa ngăn kế hoạch đó vừa cải thiện quân mình.',
        },
        {
          type: 'compare-moves',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d3 d6',
          arrows: ['h3', 'a3', 'O-O'],
          prompt: 'Chọn nước trực tiếp ngăn …Bg4 bằng tốt.',
          explanation: 'Tốt h3 khống chế g4, tránh ghim mã f3.',
          options: ['h3', 'a3', 'O-O'],
          correct: 0,
        },
        {
          type: 'board-spotter',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d3 d6',
          prompt: 'Chạm ô mà tượng Đen muốn tới để ghim mã.',
          targets: ['g4'],
          explanation: 'Tốt h3 khống chế g4, tránh ghim mã f3.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
