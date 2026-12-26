import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'pawn-structures-bind',
  title: 'Gọng kìm Maróczy và các thế kín',
  lessons: [
    {
      id: 'pawn-structures-bind-lesson',
      title: 'Gọng kìm Maróczy và các thế kín',
      body: 'Tốt c4 và e4 kìm d5. Trong thế Nhím, chờ …b5 hoặc …d5. Stonewall nhường e5, còn Benoni thường tranh thế chủ động ở cánh hậu bằng …b5.',
      activities: [
        {
          type: 'board-spotter',
          fen: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4',
          prompt:
            'Chạm ô bị hai tốt trắng cùng giữ. Cặp tốt c4 và e4 cùng giữ ô nào?',
          targets: ['d5'],
          explanation:
            'Tốt c4 và e4 kìm d5. Trong thế Nhím, chờ …b5 hoặc …d5. Stonewall nhường e5, còn Benoni thường tranh thế chủ động ở cánh hậu bằng …b5.',
          skeleton: true,
          options: ['c5', 'd5', 'f4'],
          correct: 1,
        },
        {
          type: 'board-spotter',
          fen: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4',
          prompt: 'Chạm ô bị hai tốt trắng cùng giữ.',
          targets: ['d5'],
          explanation:
            'Tốt c4 và e4 kìm d5. Trong thế Nhím, chờ …b5 hoặc …d5. Stonewall nhường e5, còn Benoni thường tranh thế chủ động ở cánh hậu bằng …b5.',
          skeleton: false,
        },
        {
          type: 'tactical-puzzle',
          line: ['c4'],
          fen: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6',
          prompt: 'Lập thế kìm Maroczy bằng một tốt cánh hậu.',
          explanation:
            'Tốt c4 phối hợp tốt e4 kìm d5. Cái giá là ô d4 và đường ra của tượng f1 cần được tính lại.',
        },
        {
          type: 'board-spotter',
          targets: ['b5'],
          fen: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Bg7 Be3 Nf6 Nc3 O-O Be2 d6 O-O',
          prompt: 'Chạm ô đích của đòn phá bằng tốt b mà Đen cần chuẩn bị.',
          explanation:
            'Nếu mở được cánh hậu bằng b5, Đen có thể gây sức ép lên c4. Cần chuẩn bị đủ quân trước khi thí tốt.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
