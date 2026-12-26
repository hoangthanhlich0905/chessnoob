import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'pawn-structures-chains',
  title: 'Đánh vào gốc xích tốt',
  lessons: [
    {
      id: 'pawn-structures-chains-lesson',
      title: 'Đánh vào gốc xích tốt',
      body: 'Tấn công gốc xích để cắt nguồn bảo vệ. Cũng có thể đánh đầu xích nếu kịp làm tan không gian đối thủ trước khi họ củng cố.',
      activities: [
        {
          type: 'board-spotter',
          fen: 'e4 e6 d4 d5 e5 c5 c3',
          prompt:
            'Tìm gốc xích tốt trắng bảo vệ d4. Trong xích trắng c3–d4–e5, đâu là gốc?',
          targets: ['c3'],
          explanation:
            'Tấn công gốc xích để cắt nguồn bảo vệ. Cũng có thể đánh đầu xích nếu kịp làm tan không gian đối thủ trước khi họ củng cố.',
          skeleton: true,
          options: ['d4', 'e5', 'c3'],
          correct: 2,
        },
        {
          type: 'board-spotter',
          fen: 'e4 e6 d4 d5 e5 c5 c3',
          prompt: 'Tìm gốc xích tốt trắng bảo vệ d4.',
          targets: ['c3'],
          explanation:
            'Tấn công gốc xích để cắt nguồn bảo vệ. Cũng có thể đánh đầu xích nếu kịp làm tan không gian đối thủ trước khi họ củng cố.',
          skeleton: false,
        },
        {
          type: 'tactical-puzzle',
          line: ['Qb6'],
          fen: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3',
          prompt: 'Tăng sức ép lên d4 bằng hậu, đồng thời nhắm vào b2.',
          explanation:
            'Hậu b6 xếp sau tốt c5 trên đường chéo tới d4. Đổi tốt ở d4 sẽ mở đường chéo ấy.',
        },
        {
          type: 'tactical-puzzle',
          line: ['cxd4', 'cxd4'],
          fen: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Be2',
          prompt: 'Đổi tốt c để mở đường chéo cho hậu b6.',
          explanation:
            'Tốt c3 buộc phải rời gốc xích nếu Trắng bắt lại bằng tốt. Hậu b6 và mã c6 cùng nhắm d4.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
