import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'mental-os-read',
  title: 'Đọc nước đối thủ',
  lessons: [
    {
      id: 'mental-os-read-lesson',
      title: 'Đọc nước đối thủ',
      body: 'Theo vết từ ô xuất phát tới ô đích. Quân vừa rời đã mở đường chéo nào? Ở ô mới nó dọa gì và bỏ bảo vệ quân nào?',
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Khi mã rời f6, ngoài ô mới còn cần nhìn đâu?',
          options: [
            'Đường và ô mã vừa ngừng bảo vệ',
            'Chỉ hai ô nhập thành',
            'Chỉ hàng cuối',
          ],
          correct: 0,
          explanation:
            'Theo vết từ ô xuất phát tới ô đích. Quân vừa rời đã mở đường chéo nào? Ở ô mới nó dọa gì và bỏ bảo vệ quân nào?',
        },
        {
          type: 'blunder-timer',
          seconds: 8,
          fen: 'e4 e5',
          candidateSan: 'Nf3',
          line: [],
          prompt: 'Nf3 có làm mất quân hoặc bị chiếu bí ngay?',
          explanation: 'Mã vừa ra, vừa đánh e5.',
          options: ['An toàn', 'Sai lầm'],
          correct: 0,
        },
        {
          type: 'board-spotter',
          fen: 'e4 e5 Nf3 Nc6 Bc4',
          prompt: 'Tượng c4 đang nhắm tốt nào?',
          targets: ['f7'],
          explanation:
            'Theo vết từ ô xuất phát tới ô đích. Quân vừa rời đã mở đường chéo nào? Ở ô mới nó dọa gì và bỏ bảo vệ quân nào?',
          skeleton: false,
        },
      ],
    },
  ],
} satisfies UnitDefinition
