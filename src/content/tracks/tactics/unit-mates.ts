import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'tactics-mates',
  title: 'Mười lăm mẫu chiếu bí',
  lessons: [
    {
      id: 'tactics-mates-lesson',
      title: 'Mười lăm mẫu chiếu bí',
      body: [
        "Nguyên tắc: Bạn không thể tính ra một đòn thí chiếu bí 3–4 nước nếu trong đầu chưa lưu sẵn \"hình ảnh đích\" của các mẫu chiếu bí kinh điển. 15 mẫu chiếu bí chuẩn (Hàng đáy, Ngạt, Anastasia, Ả Rập, Boden, Hậu+Tượng, Hai Tượng, Hai Mã...) chính là bảng chữ cái của mọi kỳ thủ 2000+.",
        "Cách thực hiện: Khi phân tích thế chiếu bí, hãy luôn nhìn từ Ô THOÁT CỦA VUA ĐỊCH ngược lại: những ô nào đang bị chính quân địch chắn? Quân nào của mình đã khóa sẵn đường chạy? Từ đó chọn đúng quân kết liễu (Xe khóa hàng đáy, Mã chiếu xuyên rào trong mẫu ngạt, Tượng+Hậu đánh điểm h7/g7).",
        "Sai lầm hay gặp: Cố tính từng nước một cách rời rạc mà không nhận ra hình mẫu chiếu bí quen thuộc ngay trước mắt — dẫn tới bỏ lỡ đòn thí Hậu/Xe dứt điểm trong 2 nước.",
        "Mẹo nhớ: \"Thuộc nằm lòng 15 mẫu chiếu bí — nhìn Vua địch bị vây là não tự bật ra đúng hình mẫu kết liễu!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Vì sao vua thường mắc bẫy hàng đáy?',
          options: [
            'Vua không thể bắt xe',
            'Xe chỉ đi ngang',
            'Ba tốt chắn lối thoát',
          ],
          correct: 2,
          explanation:
            'Bắt đầu từ ô thoát của vua. Trong mẫu hàng đáy, chính tốt của bên thủ bịt đường. Với mẫu ngạt, mã là quân duy nhất có thể chiếu xuyên qua rào chắn.',
        },
        {
          type: 'tactical-puzzle',
          fen: '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1',
          line: ['Ra8#'],
          prompt: 'Tìm nước quyết định.',
          explanation: 'Xe khóa hàng cuối, ba tốt chặn lối thoát.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'e4 e5 Bc4 Nc6 Qh5 Nf6',
          line: ['Qxf7#'],
          prompt: 'Tìm nước quyết định.',
          explanation: 'Tượng c4 bảo vệ hậu ở f7.',
        },
        {
          type: 'tactical-puzzle',
          fen: '6rk/6pp/8/4N3/8/8/8/6K1 w - - 0 1',
          line: ['Nf7#'],
          prompt: 'Tìm nước quyết định.',
          explanation: 'Mã chiếu khi vua bị chính xe và tốt của mình vây kín.',
        },
        {
          type: 'tactical-puzzle',
          fen: '7k/8/5K2/8/8/8/6Q1/8 w - - 0 1',
          line: ['Qg7#'],
          prompt: 'Khóa vua bằng hậu · Chiếu bí trong một nước.',
          explanation:
            'Vua bảo vệ hậu ở g7. Hậu kề chéo vua địch, khống chế cả g8 lẫn h7.',
        },
        {
          type: 'tactical-puzzle',
          fen: '6k1/R7/8/8/8/8/8/1R4K1 w - - 0 1',
          line: ['Rb8#'],
          prompt: 'Hai xe bậc thang · Chiếu bí trong một nước.',
          explanation:
            'Một xe giữ hàng bảy. Xe kia chiếu trên hàng cuối mà không sợ bị bắt.',
        },
        {
          type: 'tactical-puzzle',
          fen: '5k2/8/5K2/8/8/8/R7/8 w - - 0 1',
          line: ['Ra8#'],
          prompt: 'Đối vua và xe · Chiếu bí trong một nước.',
          explanation:
            'Hai vua đối mặt. Vua Trắng giữ e7, f7, g7, để xe khép hàng cuối.',
        },
        {
          type: 'tactical-puzzle',
          fen: '7k/4N1p1/8/8/8/8/1K6/R7 w - - 0 1',
          line: ['Rh1#'],
          prompt: 'Anastasia · Chiếu bí trong một nước.',
          explanation:
            'Mã e7 giữ g8 và g6. Tốt g7 bịt lối, xe đánh từ xa dọc cột h.',
        },
        {
          type: 'tactical-puzzle',
          fen: '7k/R7/5N2/8/8/8/8/K7 w - - 0 1',
          line: ['Rh7#'],
          prompt: 'Ả Rập · Chiếu bí trong một nước.',
          explanation:
            'Mã f6 giữ h7 và g8. Xe chiếu sát vua, không thể bị bắt.',
        },
        {
          type: 'tactical-puzzle',
          fen: '7k/8/8/5Q2/8/8/2B5/K7 w - - 0 1',
          line: ['Qh7#'],
          prompt: 'Tượng và hậu · Chiếu bí trong một nước.',
          explanation:
            'Tượng c2 bảo vệ hậu qua đường chéo, hậu khóa đường chạy.',
        },
        {
          type: 'tactical-puzzle',
          fen: '7k/5K2/8/8/8/B2B4/8/8 w - - 0 1',
          line: ['Bb2#'],
          prompt: 'Hai tượng đan chéo · Chiếu bí trong một nước.',
          explanation:
            'Tượng chiếu trên đường chéo lớn. Vua Trắng giữ g8 và tượng d3 giữ h7.',
        },
        {
          type: 'tactical-puzzle',
          fen: '7k/6p1/8/7B/8/8/8/K6R w - - 0 1',
          line: ['Bf7#'],
          prompt: 'Chiếu mở · Chiếu bí trong một nước.',
          explanation: 'Tượng rời cột h, mở đường xe, đồng thời kiểm soát g8.',
        },
        {
          type: 'tactical-puzzle',
          fen: '7k/8/6Q1/8/8/8/R7/K7 w - - 0 1',
          line: ['Rh2#'],
          prompt: 'Hậu chặn đường lui · Chiếu bí trong một nước.',
          explanation: 'Hậu giữ cột g và h7, xe đánh vua trên cột h.',
        },
        {
          type: 'tactical-puzzle',
          fen: '6rk/7p/4N3/4N3/8/8/8/K7 w - - 0 1',
          line: ['Nf7#'],
          prompt: 'Hai mã phối hợp · Chiếu bí trong một nước.',
          explanation: 'Mã e6 giữ g7. Xe và tốt của Đen chiếm hai ô còn lại.',
        },
        {
          type: 'tactical-puzzle',
          fen: '7k/5K1p/6P1/8/8/8/8/8 w - - 0 1',
          line: ['g7#'],
          prompt: 'Tốt có vua hỗ trợ · Chiếu bí trong một nước.',
          explanation:
            'Tốt chiếu ở g7, được vua bảo vệ. Tốt h7 của Đen cản đường vua.',
        },
        {
          type: 'tactical-puzzle',
          fen: '7k/1P4pp/8/8/8/8/8/K7 w - - 0 1',
          line: ['b8=R#'],
          prompt: 'Phong cấp để chiếu bí trong một nước.',
          explanation:
            'Phong xe hoặc hậu sẽ khép hàng tám. Tốt đen chắn hai lối thoát còn lại.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
