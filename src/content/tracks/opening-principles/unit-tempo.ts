import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'opening-principles-tempo',
  title: 'Khai thác nước mất nhịp',
  lessons: [
    {
      id: 'opening-principles-tempo-lesson',
      title: 'Khai thác nước mất nhịp',
      body: 'Nếu hậu ra quá sớm, thử phát triển quân có đe dọa. Khi đối thủ liên tục đi tốt biên, mở trung tâm trước khi họ kịp nhập thành.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Đối thủ vừa đi a6 và h6 vô cớ. Nên ưu tiên gì?',
          options: [
            'Đẩy phá trung tâm khi đã sẵn sàng',
            'Bắt chước cả hai nước',
            'Lùi mã về vị trí cũ',
          ],
          correct: 0,
          explanation:
            'Nếu hậu ra quá sớm, thử phát triển quân có đe dọa. Khi đối thủ liên tục đi tốt biên, mở trung tâm trước khi họ kịp nhập thành.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'e4 h6 d4 a6',
          line: ['Nc3'],
          prompt: 'Phát triển mã cánh hậu giữ e4.',
          explanation:
            'Nếu hậu ra quá sớm, thử phát triển quân có đe dọa. Khi đối thủ liên tục đi tốt biên, mở trung tâm trước khi họ kịp nhập thành.',
        },
        {
          type: 'board-spotter',
          fen: 'e4 h6 d4 a6',
          prompt: 'Mã b1 có thể tới đâu để giữ e4?',
          targets: ['c3'],
          explanation:
            'Nếu hậu ra quá sớm, thử phát triển quân có đe dọa. Khi đối thủ liên tục đi tốt biên, mở trung tâm trước khi họ kịp nhập thành.',
          skeleton: false,
        },
      ],
    },
  ],
} satisfies UnitDefinition
