import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'calculation-vision',
  title: 'Tầm nhìn trong 60 giây',
  lessons: [
    {
      id: 'calculation-vision-lesson',
      title: 'Tầm nhìn trong 60 giây',
      body: 'Luyện nhận ô không cần nhìn viền, màu ô, quân lỏng và đường mã. Ô a1 màu đen. Mỗi lần mã nhảy, màu ô đích đổi.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Mã xuất phát từ ô trắng, sau ba lần nhảy ở ô màu gì?',
          options: ['Đen', 'Trắng'],
          correct: 0,
          explanation:
            'Luyện nhận ô không cần nhìn viền, màu ô, quân lỏng và đường mã. Ô a1 màu đen. Mỗi lần mã nhảy, màu ô đích đổi.',
        },
        {
          type: 'vision-gym',
          mode: 'coords',
          prompt: 'Tọa độ',
          explanation: 'Thử đạt ít nhất 5 điểm trong một phút.',
        },
        {
          type: 'vision-gym',
          mode: 'color',
          prompt: 'Màu ô',
          explanation: 'Thử đạt ít nhất 5 điểm trong một phút.',
        },
        {
          type: 'vision-gym',
          mode: 'lpdo',
          prompt: 'Quân lỏng',
          explanation: 'Thử đạt ít nhất 5 điểm trong một phút.',
        },
        {
          type: 'vision-gym',
          mode: 'knight',
          prompt: 'Đường mã',
          explanation: 'Thử đạt ít nhất 5 điểm trong một phút.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
