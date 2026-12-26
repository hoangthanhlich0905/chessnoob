import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'tactics-basic',
  title: 'Sáu đòn cơ bản',
  lessons: [
    {
      id: 'tactics-basic-lesson',
      title: 'Sáu đòn cơ bản',
      body: [
        'Nguyên tắc: Mọi đòn phối hợp phức tạp ở mức 2000+ đều được ghép từ 6 viên gạch cơ bản: Chĩa đôi (Fork), Ghim (Pin), Xiên (Skewer), Chiếu/Tấn công mở (Discovered Attack), Chiếu đôi (Double Check) và Bẫy quân (Trapped Piece).',
        'Cách thực hiện: Mỗi khi thấy quân đối phương đứng không có bảo vệ, đứng thẳng hàng với Vua/Hậu, hoặc bị cô lập ở biên, hãy quét ngay 6 mẫu này theo thứ tự Chiếu → Ăn → Đe dọa. Đặc biệt, khi dính Chiếu đôi, đối thủ không thể ăn quân chiếu hay chắn đường mà bắt buộc phải chạy Vua.',
        'Sai lầm hay gặp: Thấy thế ghim rồi vội ăn ngay thay vì chồng thêm lực tấn công vào quân bị ghim (PP on the PP — Put Pressure on the Pinned Piece), hoặc quên kiểm tra xem quân đối thủ có ô chạy thoát trước khi định bẫy.',
        'Mẹo nhớ: Ghim giữ quân rẻ đứng trước quân đắt; Xiên ép quân đắt phải chạy để lộ quân phía sau; Chiếu đôi luôn bắt buộc Vua di chuyển.',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Khi bị chiếu đôi, đối thủ chỉ có duy nhất một cách đối phó là gì?',
          options: [
            'Ăn một trong hai quân đang chiếu',
            'Bắt buộc phải di chuyển Vua',
            'Đưa quân khác ra chắn đường chiếu',
          ],
          correct: 1,
          explanation:
            'Vì có hai quân chiếu cùng lúc từ hai hướng khác nhau, không thể ăn hay chắn cả hai trong một nước — Vua bắt buộc phải chạy.',
        },
        {
          type: 'tactical-puzzle',
          fen: '6k1/5p1p/6p1/3q4/4N3/8/5PPP/6K1 w - - 0 1',
          line: ['Nf6+', 'Kg7', 'Nxd5'],
          prompt: 'Đòn 1/6 · Chĩa đôi (Fork): Dùng Mã đánh cùng lúc Vua và Hậu Đen.',
          explanation:
            'Nf6+ chiếu Vua đồng thời tấn công Hậu d5. Vua bắt buộc chạy và Trắng ăn gọn Hậu.',
        },
        {
          type: 'tactical-puzzle',
          fen: '5rk1/6pp/2n1q3/8/8/1P6/3Q1PPP/4RBK1 w - - 0 1',
          line: ['Bc4', 'Qxc4', 'bxc4'],
          prompt: 'Đòn 2/6 · Ghim tuyệt đối (Pin): Khóa chặt Hậu Đen vào Vua trên đường chéo.',
          explanation:
            'Bc4 ghim cứng Hậu e6 vào Vua g8 và có tốt b3 bảo vệ. Hậu không thể chạy khỏi đường chéo nên Đen mất Hậu lấy Tượng.',
        },
        {
          type: 'tactical-puzzle',
          fen: '8/2k3q1/2p5/8/8/5P2/6PP/R5K1 w - - 0 1',
          line: ['Ra7+', 'Kd6', 'Rxg7'],
          prompt: 'Đòn 3/6 · Xiên (Skewer): Chiếu Vua để lộ quân đắt phía sau trên hàng bảy.',
          explanation:
            'Ra7+ ép Vua Đen phải tránh sang hàng khác, bỏ lại Hậu g7 không kịp cứu trên cùng hàng ngang.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'r4rk1/pppq1ppp/2n5/8/8/3B4/PPP1QPPP/3R1RK1 w - - 0 1',
          line: ['Bxh7+', 'Kxh7', 'Rxd7'],
          prompt: 'Đòn 4/6 · Chiếu mở (Discovered Check): Dời Tượng có chiếu để mở cột d bắt Hậu.',
          explanation:
            'Bxh7+ mở đường cho Xe d1 nhắm thẳng Hậu d7. Đen buộc phải xử lý nước chiếu trước nên mất không Hậu.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'r2nk3/pppp2pp/5q2/8/4B3/8/PPP2PPP/4R1K1 w - - 0 1',
          line: ['Bg6+', 'Kf8', 'Re8#'],
          prompt: 'Đòn 5/6 · Chiếu đôi (Double Check): Bất chấp Hậu Đen canh g6 và e7, chiếu bí trong 2 nước.',
          explanation:
            'Bg6+ là chiếu đôi từ Tượng và Xe e1 — Hậu f6 không thể ăn Tượng hay chắn e7. Vua buộc chạy f8 và dính Re8#.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'r2q1rk1/ppp2ppp/2n2nb1/3p4/3P1PP1/2N2N1P/PPP5/R1BQ1RK1 w - - 0 1',
          line: ['f5', 'Bxf5', 'gxf5'],
          prompt: 'Đòn 6/6 · Bẫy quân (Trapped Piece): Khóa nốt lối thoát cuối cùng của Tượng g6.',
          explanation:
            'Sau f5, mọi ô chạy của Tượng g6 đều bị chặn hoặc kiểm soát (h5 bị g4 canh). Đen buộc mất Tượng lấy một tốt.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
