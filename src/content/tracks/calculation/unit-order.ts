import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'calculation-order',
  title: 'Đảo thứ tự nước đi',
  lessons: [
    {
      id: 'calculation-order-lesson',
      title: 'Đảo thứ tự nước đi',
      body: 'Nếu một chuỗi thất bại vì đối thủ có thời gian phòng thủ, thử chiếu hoặc bắt quân trước để ép họ thay đổi vị trí.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Vì sao nên thử chiếu xen giữa trước khi bắt trả?',
          options: [
            'Để khỏi cần tính',
            'Luôn thắng ngay',
            'Buộc đối phương mất nhịp ứng cứu',
          ],
          correct: 2,
          explanation:
            'Nếu một chuỗi thất bại vì đối thủ có thời gian phòng thủ, thử chiếu hoặc bắt quân trước để ép họ thay đổi vị trí.',
        },
        {
          type: 'blind-calc',
          fen: 'f3',
          line: ['e5', 'g4', 'Qh4#'],
          prompt: 'Sau …e5 g4, hậu chiếu bí ở đâu?',
          options: ['h4', 'g5'],
          correct: 0,
          explanation:
            'Nếu một chuỗi thất bại vì đối thủ có thời gian phòng thủ, thử chiếu hoặc bắt quân trước để ép họ thay đổi vị trí.',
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
