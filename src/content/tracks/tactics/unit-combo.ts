import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'tactics-combo',
  title: 'Phối hợp dẫn dụ và đánh lạc hướng',
  lessons: [
    {
      id: 'tactics-combo-lesson',
      title: 'Phối hợp dẫn dụ và đánh lạc hướng',
      body: [
        'Nguyên tắc: Khi quân đối thủ đang làm nhiệm vụ phòng thủ then chốt, hãy đặt câu hỏi: "Nếu quân đó biến mất hoặc bị kéo lệch 1 ô, mình sẽ thắng bằng nước nào?" — đó là gốc của 4 đòn phối hợp cao cấp: Dẫn dụ (Decoy), Đánh lạc hướng (Deflection), Tiêu diệt quân phòng thủ (Removing the Defender) và Khai thác quân quá tải (Overloading).',
        'Cách thực hiện: Dẫn dụ ép Vua/Hậu bước vào ô chết để ăn chĩa hoặc chiếu bí; Đánh lạc hướng lôi quân phòng thủ rời khỏi hàng/đường chéo trọng yếu; Tiêu diệt quân phòng thủ đổi thẳng hoặc ăn luôn quân canh duy nhất; Quá tải đánh thẳng vào một trong hai mục tiêu mà cùng một quân đang phải gồng gánh.',
        'Sai lầm hay gặp: Tính đòn đánh lạc hướng nhưng quên kiểm tra xem đối thủ có thể TỪ CHỐI ăn quân thí, hoặc quân bị kéo lệch vẫn còn canh được mục tiêu từ ô mới.',
        'Mẹo nhớ: Thấy một quân địch gánh từ hai nhiệm vụ trở lên → kiểm tra ngay đòn Quá tải và Đánh lạc hướng.',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Kéo Xe hoặc Hậu đối phương rời khỏi ô canh hàng đáy để chiếu bí là đòn gì?',
          options: ['Đối vua', 'Bắt tốt qua đường', 'Đánh lạc hướng (Deflection)'],
          correct: 2,
          explanation:
            'Đánh lạc hướng buộc quân phòng thủ phải bỏ vị trí canh gác hiện tại để sang ô khác, mở toang mục tiêu thật sự.',
        },
        {
          type: 'tactical-puzzle',
          fen: '4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 16',
          line: ['Qb8+', 'Nxb8', 'Rd8#'],
          prompt: 'Dẫn dụ (Decoy · Morphy 1858): Ép Mã d7 rời vị trí để Xe kết liễu hàng đáy.',
          explanation:
            'Qb8+ buộc Nxb8, mở thông cột d và khóa nốt ô thoát d7 của Vua Đen cho nước Rd8# kinh điển.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'r3q1k1/5ppp/8/8/8/4Q2P/5PP1/4R1K1 w - - 0 1',
          line: ['Qxe8+', 'Rxe8', 'Rxe8#'],
          prompt: 'Đánh lạc hướng (Deflection): Bóc lớp bảo vệ hàng đáy bằng đòn thí Hậu.',
          explanation:
            'Qxe8+ buộc Xe a8 phải rời cột a để ăn lại ở e8, sau đó Rxe8# chiếu bí hàng đáy không thể cản.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'r3qrk1/pp3ppp/2n5/1B6/3b4/8/PP3PPP/R2Q1RK1 w - - 0 1',
          line: ['Bxc6', 'Qxc6', 'Qxd4'],
          prompt: 'Tiêu diệt quân phòng thủ: Loại bỏ quân duy nhất đang giữ Tượng d4.',
          explanation:
            'Mã c6 là quân duy nhất bảo vệ Tượng d4. Bxc6 loại bỏ quân phòng thủ này (dù Đen ăn lại bằng Hậu hay tốt b7, Trắng vẫn ăn gọn Tượng d4).',
        },
        {
          type: 'tactical-puzzle',
          fen: '3r2k1/4qppp/8/8/1n6/1QN4P/5PP1/3R2K1 w - - 0 1',
          line: ['Rxd8+', 'Qxd8', 'Qxb4'],
          prompt: 'Quân quá tải (Overloading): Hậu e7 đang phải giữ cùng lúc Xe d8 và Mã b4.',
          explanation:
            'Rxd8+ kéo Hậu Đen về d8, khiến Hậu không còn bảo vệ Mã b4 nữa. Trắng chơi Qxb4 lời trọn một quân Mã.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
