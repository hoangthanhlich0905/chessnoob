import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'mental-os-safety',
  title: 'Ba nhịp trước khi đi',
  lessons: [
    {
      id: 'mental-os-safety-lesson',
      title: 'Ba nhịp trước khi đi',
      body: 'Dừng ba giây. Nhìn nước đối thủ vừa đi, chọn một ứng viên, rồi tưởng tượng quân đã rời ô cũ. Kiểm tra mọi nước chiếu, bắt quân và đe dọa của đối thủ trong hình mới.',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Sau khi chọn nước đi, bạn kiểm tra lần cuối điều gì?',
          options: [
            'Quân đắt nhất của mình',
            'Nước ép mạnh nhất của đối thủ',
            'Thời gian đã dùng ở khai cuộc',
          ],
          correct: 1,
          explanation:
            'Dừng ba giây. Nhìn nước đối thủ vừa đi, chọn một ứng viên, rồi tưởng tượng quân đã rời ô cũ. Kiểm tra mọi nước chiếu, bắt quân và đe dọa của đối thủ trong hình mới.',
        },
        {
          type: 'blunder-timer',
          seconds: 8,
          fen: 'e4 e5 Nf3 Nc6',
          candidateSan: 'Nxe5',
          line: ['Nxe5'],
          prompt: 'Nxe5 có làm mất quân hoặc bị chiếu bí ngay?',
          explanation: 'Mã c6 giữ tốt e5.',
          options: ['An toàn', 'Sai lầm'],
          correct: 1,
        },
        {
          type: 'tactical-puzzle',
          fen: 'e4 e5 Bc4 Nc6 Qh5 Nf6',
          line: ['Qxf7#'],
          prompt: 'Tìm nước quyết định.',
          explanation: 'Tượng c4 bảo vệ hậu ở f7.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
