import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'pawn-structures-families',
  title: 'Caro-Kann, Slav và thế Ý',
  lessons: [
    {
      id: 'pawn-structures-families-lesson',
      title: 'Caro-Kann, Slav và thế Ý',
      body: [
        "Nguyên tắc: Mỗi \"gia đình cấu trúc tốt\" (Caro-Kann, Slav, Khai cuộc Ý) đi kèm một bản đồ kế hoạch lặp đi lặp lại trong hàng nghìn ván đấu. Nhận diện đúng gia đình cấu trúc giúp bạn biết ngay nước chuẩn ngay cả khi gặp khai cuộc lạ!",
        "Cách thực hiện: Nắm vững 3 bản đồ cốt lõi: (1) Cấu trúc Caro-Kann / Slav (Đen có tốt c6–d5): Đen đưa Tượng c8 RA NGOÀI xích tốt (Bf5/Bg4) trước khi đóng ...e6, rồi phản kích bằng ...c5! (2) Cấu trúc Khai cuộc Ý (c3 + d3/d4): Trắng dùng c3 đỡ d4 và chừa ô b3 cho Tượng c4 rút lui; (3) Cấu trúc nửa mở cột f (sau ...fxe6): Đen chấp nhận tốt e6 yếu nhẹ để đổi lấy cột f mở cực mạnh cho Xe f8 và kiểm soát chắc trung tâm d5.",
        "Sai lầm hay gặp: Chơi cấu trúc Slav/Caro-Kann nhưng vội đi ...e6 nhốt luôn Tượng c8 trong lồng, hoặc sợ tốt chồng sau ...fxe6 mà bỏ lỡ sức mạnh khủng khiếp của cột f mở.",
        "Mẹo nhớ: \"Caro-Kann/Slav: đưa Tượng ra trước rồi mới ...e6 và ...c5; Thế Ý: c3 giữ d4 & tạo tổ b3 cho Tượng!\"",
      ].join('\n'),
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
