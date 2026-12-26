import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'tactics-surprise',
  title: 'Nước xen giữa và phong cấp',
  lessons: [
    {
      id: 'tactics-surprise-lesson',
      title: 'Nước xen giữa và phong cấp',
      body: [
        'Nguyên tắc: Bậc 1800–2000+ thắng rất nhiều ván nhờ phá vỡ phản xạ "ăn qua ăn lại máy móc" của đối thủ bằng 4 vũ khí bất ngờ: Nước xen giữa (Zwischenzug), Phong cấp non (Underpromotion), Thí dọn đường (Clearance) và Can thiệp cắt liên lạc (Interference).',
        'Cách thực hiện: Trước khi tự động ăn lại một quân, luôn dừng 2 giây hỏi: "Mình có nước chiếu hoặc đe dọa mạnh hơn để chèn vào giữa không?" Khi đẩy tốt lên hàng 8, kiểm tra cả khả năng phong Mã để chiếu chĩa đôi ngay lập tức. Khi một quân của mình đang cản đường tấn công của Hậu/Xe, hãy tìm cách thí nó có chiếu để dọn ô.',
        'Sai lầm hay gặp: Auto-recapture (thấy đối thủ ăn là vội ăn lại ngay) làm bay mất cả Xe/Hậu, hoặc phong Hậu theo thói quen để rồi bị chiếu bí ngược hoặc hòa hết nước đi.',
        'Mẹo nhớ: Chớ vội bắt trả theo phản xạ — luôn soi Nước xen giữa trước, rồi mới ăn lại sau.',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt:
            'Quân nào có thể chiếu ngay ở nước phong cấp mà Hậu không thể làm được?',
          options: ['Mã', 'Tượng', 'Xe'],
          correct: 0,
          explanation:
            'Hậu đi được cả đường của Xe và Tượng, nhưng không nhảy chữ L như Mã. Phong Mã thường tạo ra nước chiếu chĩa đôi quyết định hoặc tránh bị chiếu bí ngược.',
        },
        {
          type: 'tactical-puzzle',
          fen: '8/4P1k1/3q4/8/8/8/5PPP/6K1 w - - 0 1',
          line: ['e8=N+', 'Kf7', 'Nxd6+'],
          prompt: 'Phong cấp non (Underpromotion): Phong Hậu sẽ bị Qd1+ chiếu bí ngược! Tìm cách thắng ngay.',
          explanation:
            'Nếu phong Hậu (e8=Q??), Đen có Qd1+ Qe1 Qxe1# chiếu bí ngược. Phong Mã e8=N+ chiếu chĩa đôi Vua g7 và Hậu d6 thắng ngay lập tức.',
        },
        {
          type: 'tactical-puzzle',
          fen: '4r1k1/pp3pp1/7p/8/8/2n5/PP2QPPP/4R1K1 w - - 0 1',
          line: ['Qxe8+', 'Kh7', 'bxc3'],
          prompt: 'Nước xen giữa (Zwischenzug): Đen vừa ăn ở c3 dọa Hậu e2. Đừng vội ăn lại Mã!',
          explanation:
            'Nếu vội bxc3?? thì Rxe2 cân bằng. Chèn nước chiếu xen giữa Qxe8+ trước ép Vua chạy h7, rồi mới bxc3 — Trắng lời trọn một Xe.',
        },
        {
          type: 'tactical-puzzle',
          fen: '5rk1/5ppp/8/7N/8/7Q/2B2PPP/6K1 w - - 0 1',
          line: ['Nf6+', 'gxf6', 'Qxh7#'],
          prompt: 'Thí dọn đường (Clearance): Mã h5 đang chắn đường Hậu h3 lên h7. Mở đường có chiếu!',
          explanation:
            'Nf6+ thí Mã có chiếu để dọn sạch cột h cho Hậu. Dù Đen ăn gxf6 hay chạy Kh8, Trắng đều chiếu bí Qxh7#.',
        },
        {
          type: 'tactical-puzzle',
          fen: '5r1k/3p2pp/8/6Q1/5B2/6P1/1q3P1P/4R2K w - - 0 1',
          line: ['Be5', 'Qxe5', 'Rxe5'],
          prompt: 'Can thiệp (Interference): Hậu b2 đang canh ô bí g7 từ xa. Cắt đứt đường chéo đó!',
          explanation:
            'Be5 chặn ngang đường chéo b2–g7, vừa dọa Qxg7# vừa tấn công Hậu b2. Đen buộc mất Hậu lấy Tượng sau Qxe5 Rxe5.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
