import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'opening-principles-transpose',
  title: 'Chuyển thứ tự nước đi',
  lessons: [
    {
      id: 'opening-principles-transpose-lesson',
      title: 'Chuyển thứ tự nước đi',
      body: 'Hai đường khác nhau có thể về cùng thế. So vị trí, lượt đi, quyền nhập thành và quyền bắt tốt qua đường trước khi dùng kế hoạch quen.',
      activities: [
        {
          type: 'board-quiz',
          prompt:
            'Cùng vị trí quân nhưng một vua từng di chuyển. Điều gì đã đổi?',
          options: ['Quyền nhập thành', 'Giá trị quân mã', 'Màu ô của tượng'],
          correct: 0,
          explanation:
            'Hai đường khác nhau có thể về cùng thế. So vị trí, lượt đi, quyền nhập thành và quyền bắt tốt qua đường trước khi dùng kế hoạch quen.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'Nf3 Nc6 e4 e5',
          line: ['Bc4'],
          prompt: 'Đưa ván đấu về khai cuộc Ý bằng tượng.',
          explanation:
            'Hai đường khác nhau có thể về cùng thế. So vị trí, lượt đi, quyền nhập thành và quyền bắt tốt qua đường trước khi dùng kế hoạch quen.',
        },
        {
          type: 'board-spotter',
          fen: 'Nf3 Nc6 e4 e5',
          prompt: 'Đâu là điểm yếu cạnh vua Đen ở hàng bảy?',
          targets: ['f7'],
          explanation:
            'Hai đường khác nhau có thể về cùng thế. So vị trí, lượt đi, quyền nhập thành và quyền bắt tốt qua đường trước khi dùng kế hoạch quen.',
          skeleton: false,
        },
      ],
    },
  ],
} satisfies UnitDefinition
