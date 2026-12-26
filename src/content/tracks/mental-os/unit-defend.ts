import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'mental-os-defend',
  title: 'Năm cách phòng thủ',
  lessons: [
    {
      id: 'mental-os-defend-lesson',
      title: 'Năm cách phòng thủ',
      body: 'Thử phản công mạnh hơn, bắt quân tấn công, chắn đường, chạy hoặc tăng bảo vệ. Với đòn chiếu bằng mã, không thể chắn đường.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Cách nào vô hiệu khi bị mã chiếu?',
          options: ['Bắt mã', 'Chắn đường giữa mã và vua', 'Chạy vua'],
          correct: 1,
          explanation:
            'Thử phản công mạnh hơn, bắt quân tấn công, chắn đường, chạy hoặc tăng bảo vệ. Với đòn chiếu bằng mã, không thể chắn đường.',
        },
        {
          type: 'blunder-timer',
          seconds: 8,
          fen: 'e4 e5 Bc4 Nc6 Qh5',
          candidateSan: 'Nf6',
          line: ['Qxf7#'],
          prompt: 'Nf6 có làm mất quân hoặc bị chiếu bí ngay?',
          explanation: 'Cần bảo vệ f7 trước khi đuổi hậu.',
          options: ['An toàn', 'Sai lầm'],
          correct: 1,
        },
        {
          type: 'tactical-puzzle',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Qh4',
          line: ['Nxh4'],
          prompt: 'Tìm nước quyết định.',
          explanation: 'Hậu đen không được bảo vệ.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
