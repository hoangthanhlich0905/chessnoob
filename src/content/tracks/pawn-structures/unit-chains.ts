import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'pawn-structures-chains',
  title: 'Đánh vào gốc xích tốt',
  lessons: [
    {
      id: 'pawn-structures-chains-lesson',
      title: 'Đánh vào gốc xích tốt',
      body: [
        "Nguyên tắc: Theo quy luật Nimzowitsch bất hủ, khi hai dải xích tốt khóa vào nhau (như Phòng thủ Pháp: Trắng c3–d4–e5 đấu Đen d5–e6–f7), mục tiêu số 1 là ĐÁNH VÀO GỐC XÍCH (Base of the Pawn Chain) — quân tốt đứng thấp nhất làm nền chống đỡ cả dải xích!",
        "Cách thực hiện: Xác định gốc xích của đối thủ (ví dụ d4 của Trắng là gốc bảo vệ e5, hay e6 của Đen là gốc bảo vệ d5) rồi dùng tốt phá thẳng vào gốc đó (Đen đẩy ...c5, chồng quân Nc6–Qb6 ép d4; Trắng chuẩn bị f4–f5 đánh vào e6!). Trong một số tình huống đặc biệt, bạn cũng có thể tấn công ĐẦU XÍCH (như ...f6 đánh vào e5) để xé tan không gian trung tâm trước khi địch kịp củng cố.",
        "Sai lầm hay gặp: Loay hoay tấn công vào quân tốt ở ĐẦU xích được bảo vệ quá chắc trong khi bỏ quên đòn phá tốt vào gốc xích (như quên ...c5 trong Phòng thủ Pháp!).",
        "Mẹo nhớ: \"Chặt gốc xích thì cả ngọn tự đổ — luôn tìm đòn phá tốt đánh thẳng vào chân xích (c5 / f5)!\"",
      ].join('\n'),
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
