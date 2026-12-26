import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'mental-os-forcing',
  title: 'Chiếu, ăn, dọa',
  lessons: [
    {
      id: 'mental-os-forcing-lesson',
      title: 'Chiếu, ăn, dọa',
      body: 'Liệt kê các nước chiếu trước vì ít cách đáp. Sau đó xét bắt quân và đe dọa trực tiếp. Luôn tính nước phản công mạnh nhất, kể cả khi đang chiếu.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Vì sao thường xét nước chiếu trước?',
          options: [
            'Mọi nước chiếu đều tốt',
            'Vua luôn phải chạy',
            'Đối thủ bị giới hạn cách trả lời',
          ],
          correct: 2,
          explanation:
            'Liệt kê các nước chiếu trước vì ít cách đáp. Sau đó xét bắt quân và đe dọa trực tiếp. Luôn tính nước phản công mạnh nhất, kể cả khi đang chiếu.',
        },
        {
          type: 'blunder-timer',
          seconds: 8,
          fen: 'e4 e5 Nf3',
          candidateSan: 'Nc6',
          line: [],
          prompt: 'Nc6 có làm mất quân hoặc bị chiếu bí ngay?',
          explanation: 'Mã c6 giữ e5.',
          options: ['An toàn', 'Sai lầm'],
          correct: 0,
        },
        {
          type: 'tactical-puzzle',
          fen: '6rk/6pp/8/4N3/8/8/8/6K1 w - - 0 1',
          line: ['Nf7#'],
          prompt: 'Tìm nước quyết định.',
          explanation: 'Mã chiếu khi vua bị chính xe và tốt của mình vây kín.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
