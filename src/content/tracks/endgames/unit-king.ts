import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'endgames-king',
  title: 'Vua, hình vuông và ô then chốt',
  lessons: [
    {
      id: 'endgames-king-lesson',
      title: 'Vua, hình vuông và ô then chốt',
      body: [
        "Nguyên tắc: Tàn cuộc Vua–Tốt là gốc rễ của MỌI tàn cuộc khác — vì mọi tàn cuộc Xe, Tượng, Mã cuối cùng đều quy về câu hỏi: \"Nếu đổi hết quân về tàn Vua–Tốt, ta thắng hay hòa?\" Nắm chắc 3 quy tắc vàng: Hình vuông tốt, Ô then chốt (Key Squares) và Đối vua (Opposition).",
        "Cách thực hiện: (1) QUY TẮC HÌNH VUÔNG: vẽ hình vuông từ tốt thông tới hàng phong cấp — nếu Vua địch bước kịp vào hình vuông ở lượt mình thì đuổi kịp, không thì tốt phong Hậu! (2) Ô THEN CHỐT: với tốt chưa qua hàng 4, 3 ô cách 2 hàng trước mặt nó là ô then chốt (ví dụ tốt d4 → c6, d6, e6); Vua bạn chiếm được 1 trong 3 ô đó là THẮNG BẤT KỂ LƯỢT ĐI! (3) ĐỐI VUA: đặt hai Vua đối mặt cách nhau đúng 1 ô trống ở lượt ĐỐI THỦ để ép Vua địch phải nhường đường.",
        "Sai lầm hay gặp: Vội đẩy tốt lên trước Vua (khiến Vua không còn không gian chiếm ô then chốt), dẫn tới thế hòa đáng tiếc khi Vua địch chặn trước tốt và chiếm Đối Vua.",
        "Mẹo nhớ: \"Vua dẫn đường TRƯỚC tốt — Chiếm 1 trong 3 Ô then chốt phía trước là thắng chắc!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Tốt trắng d4 có ba ô then chốt nào?',
          options: ['c6, d6, e6', 'c4, d4, e4', 'a8, b8, c8'],
          correct: 0,
          explanation:
            'Vẽ hình vuông từ tốt tới hàng phong cấp để đếm nhịp đuổi của vua. Với tốt giữa chưa qua hàng bốn, ba ô cách hai hàng phía trước là ô then chốt. Đối vua giúp giành đường vào.',
        },
        {
          type: 'board-spotter',
          fen: '8/4k3/8/8/3P4/8/4K3/8 w - - 0 1',
          prompt: 'Chạm một ô then chốt.',
          targets: ['c6', 'd6', 'e6'],
          explanation:
            'Vẽ hình vuông từ tốt tới hàng phong cấp để đếm nhịp đuổi của vua. Với tốt giữa chưa qua hàng bốn, ba ô cách hai hàng phía trước là ô then chốt. Đối vua giúp giành đường vào.',
          skeleton: false,
        },
        {
          type: 'live-stockfish',
          fen: '8/4k3/8/8/3P4/8/4K3/8 w - - 0 1',
          plies: 8,
          prompt: 'Giữ thế trong 4 nước hoặc chiếu bí sớm.',
          explanation: 'Đừng để mất lợi thế sau một nước sơ suất.',
        },
        {
          type: 'tactical-puzzle',
          line: ['Ke5'],
          fen: '8/8/5k2/8/P7/8/8/6K1 b - - 0 1',
          prompt: 'Bước chéo vào hình vuông của tốt a4, về phía hàng năm.',
          explanation:
            'Từ e5 vua có thể tới d6, c7 rồi b8 để bắt quân mới phong nếu tốt chạy ngay.',
        },
        {
          type: 'tactical-puzzle',
          line: ['Ke6'],
          fen: '8/2k5/8/3K4/3P4/8/8/8 w - - 0 1',
          prompt: 'Dùng vua chiếm ô then chốt không bị vua đen khống chế.',
          explanation:
            'Vua c7 giữ c6 và d6. Từ e6 vua trắng hỗ trợ tốt tiến mà vẫn ép vua đen lùi.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
