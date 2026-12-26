import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'tactics-wood',
  title: 'Bốn vòng gõ kiến',
  lessons: [
    {
      id: 'tactics-wood-lesson',
      title: 'Bốn vòng gõ kiến',
      body: [
        'Nguyên tắc: Phương pháp Woodpecker (Gõ kiến) của GM Axel Smith & Hans Tikkanen giúp bạn đẩy phản xạ chiến thuật lên mức bản năng 2000+: giải LẶP LẠI cùng một bộ thế cờ chất lượng cao qua nhiều vòng, mỗi vòng cắt ngắn một nửa thời gian cho đến khi nhìn thoáng qua là thấy ngay mẫu đòn.',
        'Cách thực hiện: Vòng 1 giải thật kỹ để hiểu trọn vẹn ý tưởng đòn (không đoán bừa); Vòng 2 giải lại bộ thế này trong nửa thời gian; Vòng 3 và 4 đẩy tốc độ nhận diện dưới 10–15 giây mỗi thế nhưng vẫn giữ độ chính xác trên 90%.',
        'Sai lầm hay gặp: Cố giải nhanh ngay từ vòng 1 dẫn tới đi ẩu, không kiểm tra ô thoát hay nước phản công của đối thủ, vô tình khắc sâu thói quen đoán bừa vào tiềm thức.',
        'Mẹo nhớ: Chậm để chính xác trước — tốc độ là phần thưởng tự nhiên của việc lặp đúng mẫu.',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Trong lúc luyện Woodpecker, khi bạn tăng tốc nhưng bắt đầu sai liên tiếp, nên xử lý thế nào?',
          options: [
            'Giảm nhịp lại, kiểm tra kỹ ô thoát và nước đáp của đối thủ',
            'Bỏ qua nước đáp của địch để giữ tốc độ',
            'Chỉ nhìn quân vừa đi, không cần tính nhánh',
          ],
          correct: 0,
          explanation:
            'Lặp lại lỗi sai sẽ ghi nhớ thói quen ẩu. Phải giữ độ chính xác cao bằng cách kiểm tra đủ nước đáp trước khi tăng tốc.',
        },
        {
          type: 'tactical-puzzle',
          fen: '5r1k/4N1pp/8/7Q/8/4R3/5PPP/6K1 w - - 0 1',
          line: ['Qxh7+', 'Kxh7', 'Rh3#'],
          prompt: 'Woodpecker #1 · Chiếu bí Anastasia: Thí Hậu mở cột h cho Xe.',
          explanation:
            'Qxh7+ buộc Kxh7, sau đó Rh3# chiếu bí vì Mã e7 đã khóa chặt hai ô thoát g8 và g6.',
          wood: true,
        },
        {
          type: 'tactical-puzzle',
          fen: '5r1k/6pp/7N/8/8/1Q6/5PPP/6K1 w - - 0 1',
          line: ['Qg8+', 'Rxg8', 'Nf7#'],
          prompt: 'Woodpecker #2 · Chiếu bí ngạt Philidor: Ép Xe Đen tự nhốt Vua mình.',
          explanation:
            'Qg8+ (Vua không thể ăn vì Mã h6 bảo vệ) buộc Rxg8, tiếp theo Nf7# chiếu bí ngạt kinh điển.',
          wood: true,
        },
        {
          type: 'tactical-puzzle',
          fen: '2kr3r/pp1n1ppp/2n5/8/5B2/2Q5/PPP2PPP/4RBK1 w - - 0 1',
          line: ['Qxc6+', 'bxc6', 'Ba6#'],
          prompt: 'Woodpecker #3 · Chiếu bí Boden: Phá vỡ lá chắn cánh hậu bằng đòn thí Hậu.',
          explanation:
            'Qxc6+ buộc bxc6 (vì Tượng f4 đã khóa b8), sau đó Ba6# chiếu bí đan chéo hai Tượng cực đẹp.',
          wood: true,
        },
        {
          type: 'tactical-puzzle',
          fen: 'r3r1k1/pbp2ppp/1pq5/8/2B5/3Q1N2/PPP2PPP/R5K1 w - - 0 1',
          line: ['Bxf7+', 'Kxf7', 'Ne5+'],
          prompt: 'Woodpecker #4 · Dẫn dụ vào chĩa hoàng gia: Kéo Vua lên f7 để chĩa Hậu c6.',
          explanation:
            'Bxf7+ kéo Vua lên f7 (hoặc mất tốt f7 và vỡ thành), sau Kxf7 nước Ne5+ chĩa đôi Vua và Hậu c6.',
          wood: true,
        },
        {
          type: 'tactical-puzzle',
          fen: '8/5pk1/6p1/8/8/4B3/1r3PPP/6K1 w - - 0 1',
          line: ['Bd4+', 'Kf8', 'Bxb2'],
          prompt: 'Woodpecker #5 · Xiên đường chéo dài: Dùng Tượng chiếu Vua bắt Xe b2.',
          explanation:
            'Bd4+ chiếu trên đường chéo a1–h8, ép Vua chạy khỏi đường chéo và bỏ lại Xe b2.',
          wood: true,
        },
        {
          type: 'tactical-puzzle',
          fen: '6k1/5pp1/7p/n7/3Q4/8/5PPP/6K1 w - - 0 1',
          line: ['Qd8+', 'Kh7', 'Qxa5'],
          prompt: 'Woodpecker #6 · Chĩa đôi bằng Hậu: Khai thác Mã Đen đứng lỏng ở biên.',
          explanation:
            'Qd8+ chiếu Vua đồng thời nhắm vào Mã a5 không có bảo vệ. Sau Kh7, Trắng ăn gọn Qxa5.',
          wood: true,
        },
        {
          type: 'tactical-puzzle',
          fen: '5rk1/5pp1/7p/6NQ/2B5/8/5PPP/4R1K1 w - - 0 1',
          line: ['Qxf7+', 'Rxf7', 'Re8#'],
          prompt: 'Woodpecker #7 · Ghim kết hợp thí Hậu: Khai thác Tượng c4 ghim dọc đường chéo.',
          explanation:
            'Qxf7+ buộc Rxf7 (nếu Kh8 thì Qxf8#). Xe f7 bị Tượng c4 ghim cứng nên không thể lùi về f8 cản Re8#.',
          wood: true,
        },
        {
          type: 'tactical-puzzle',
          fen: '3k3r/p1p1qppp/1p6/4N3/8/7P/PPP2PP1/4R1K1 w - - 0 1',
          line: ['Nc6+', 'Kd7', 'Nxe7'],
          prompt: 'Woodpecker #8 · Chiếu mở chĩa đôi: Mã bật khỏi cột e cùng lúc tấn công Vua và Hậu.',
          explanation:
            'Nc6+ vừa chiếu Vua d8, vừa bắt Hậu e7 (đồng thời mở đường cho Xe e1 hỗ trợ cột e). Trắng ăn trọn Hậu.',
          wood: true,
        },
        {
          type: 'tactical-puzzle',
          fen: '3r2k1/1P3pp1/7p/8/8/8/5PPP/3R2K1 w - - 0 1',
          line: ['Rxd8+', 'Kh7', 'b8=Q'],
          prompt: 'Woodpecker #9 · Quét quân cản phong cấp: Loại bỏ Xe canh hàng 8 trước khi đẩy tốt.',
          explanation:
            'Nếu vội b8=Q?? thì Rxb8. Đổi thẳng Xe bằng Rxd8+ có chiếu trước, sau Kh7 tốt b7 phong Hậu tự do.',
          wood: true,
        },
        {
          type: 'tactical-puzzle',
          fen: 'r4rk1/5ppp/8/8/8/1B3Q2/5PPP/4R1K1 w - - 0 1',
          line: ['Bxf7+', 'Rxf7', 'Qxa8+'],
          prompt: 'Woodpecker #10 · Đánh lạc hướng f7: Kéo Xe f8 khỏi hàng đáy để ăn Xe a8.',
          explanation:
            'Bxf7+ tấn công Vua và kéo Xe f8 rời hàng 8. Sau Rxf7, Xe a8 không còn ai giữ và bị Qxa8+ ăn gọn.',
          wood: true,
        },
      ],
    },
  ],
} satisfies UnitDefinition
