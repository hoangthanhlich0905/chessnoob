import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'opening-principles-castle',
  title: 'Chọn hướng nhập thành',
  lessons: [
    {
      id: 'opening-principles-castle-lesson',
      title: 'Chọn hướng nhập thành',
      body: 'Quan sát lá chắn tốt và cột mở trước khi nhập thành. Khác cánh cho phép đẩy tốt tấn công mà ít làm lộ vua mình. Cùng cánh phải tính đường phản kích.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Khi hai vua cùng cánh, đẩy tốt trước vua có rủi ro gì?',
          options: [
            'Mất quyền phong cấp',
            'Mở đường vào chính vua mình',
            'Mã không thể lùi',
          ],
          correct: 1,
          explanation:
            'Quan sát lá chắn tốt và cột mở trước khi nhập thành. Khác cánh cho phép đẩy tốt tấn công mà ít làm lộ vua mình. Cùng cánh phải tính đường phản kích.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5',
          line: ['O-O'],
          prompt: 'Đưa vua Trắng về nơi an toàn.',
          explanation:
            'Quan sát lá chắn tốt và cột mở trước khi nhập thành. Khác cánh cho phép đẩy tốt tấn công mà ít làm lộ vua mình. Cùng cánh phải tính đường phản kích.',
        },
        {
          type: 'board-spotter',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5',
          prompt: 'Sau nhập thành gần, xe ở ô nào?',
          targets: ['f1'],
          explanation:
            'Quan sát lá chắn tốt và cột mở trước khi nhập thành. Khác cánh cho phép đẩy tốt tấn công mà ít làm lộ vua mình. Cùng cánh phải tính đường phản kích.',
          skeleton: false,
        },
      ],
    },
  ],
} satisfies UnitDefinition
