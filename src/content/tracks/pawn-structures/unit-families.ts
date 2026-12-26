import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'pawn-structures-families',
  title: 'Caro-Kann, Slav và thế Ý',
  lessons: [
    {
      id: 'pawn-structures-families-lesson',
      title: 'Caro-Kann, Slav và thế Ý',
      body: 'Trong Caro-Kann hoặc Slav, tốt c6 thường chuẩn bị …c5. Trong thế Ý, c3 nâng đỡ d4. Sau …fxe6, Đen dùng cột f bù tốt chồng.',
      activities: [
        {
          type: 'board-spotter',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6',
          prompt:
            'Chạm tốt trắng hỗ trợ d4 từ cánh hậu. Sau khi tốt f7 ăn sang e6, xe Đen có thể dùng cột nào?',
          targets: ['c3'],
          explanation:
            'Trong Caro-Kann hoặc Slav, tốt c6 thường chuẩn bị …c5. Trong thế Ý, c3 nâng đỡ d4. Sau …fxe6, Đen dùng cột f bù tốt chồng.',
          skeleton: true,
          options: ['h', 'f', 'b'],
          correct: 1,
        },
        {
          type: 'board-spotter',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6',
          prompt: 'Chạm tốt trắng hỗ trợ d4 từ cánh hậu.',
          targets: ['c3'],
          explanation:
            'Trong Caro-Kann hoặc Slav, tốt c6 thường chuẩn bị …c5. Trong thế Ý, c3 nâng đỡ d4. Sau …fxe6, Đen dùng cột f bù tốt chồng.',
          skeleton: false,
        },
        {
          type: 'tactical-puzzle',
          line: ['c5'],
          fen: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2',
          prompt: 'Đen đã đưa tượng ra ngoài xích tốt. Dùng tốt c phá d4.',
          explanation:
            'Trong Caro-Kann, tốt c6 có thể tiến tiếp lên c5 để công kích d4.',
        },
        {
          type: 'board-spotter',
          targets: ['c6'],
          fen: 'd4 d5 c4 c6 Nf3 Nf6 Nc3',
          prompt:
            'Trong phòng thủ Slav, chạm tốt giữ d5 mà không chắn tượng c8.',
          explanation:
            'Tốt c6 giữ d5. Tốt e7 chưa tiến, nên tượng vẫn có thể ra f5 hoặc g4.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
