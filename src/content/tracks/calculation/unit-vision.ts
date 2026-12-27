import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'calculation-vision',
  title: 'Tầm nhìn bàn cờ & Quét quân lỏng',
  lessons: [
    {
      id: 'calculation-vision-lesson',
      title: 'Tầm nhìn bàn cờ & Quét quân lỏng',
      body: [
        'Nguyên tắc: Tầm nhìn bàn cờ (Board Vision) không chỉ là đọc nhanh tọa độ a1–h8, mà là khả năng quét toàn bộ 64 ô để thấy ngay quân đứng lỏng không bảo vệ (LPDO), đường chéo dài xuyên bàn cờ và những nước đi lùi đường dài — điểm mù phổ biến nhất ở kỳ thủ trung cấp.',
        'Cách thực hiện: Luyện phản xạ tọa độ 30 giây trực tiếp trên Lichess Coordinates hoặc Chess.com Vision trong Cuốn sổ Kế hoạch (đặt mục tiêu đạt ổn định 25+ tọa độ/30 giây cho cả góc nhìn Trắng và Đen). Khi vào thế cờ thật, luôn quét 3 lớp: (1) quân lỏng không người giữ của cả hai bên; (2) tia Tượng/Hậu trên đường chéo dài a1–h8 và a8–h1; (3) các nước lùi chéo tạo chĩa đôi bất ngờ.',
        'Sai lầm hay gặp: Chỉ nhìn quanh khu vực vừa có trao đổi quân ở một cánh và bỏ sót quân đang treo ở cánh đối diện, hoặc chỉ tính nước tiến lên mà quên kiểm tra nước lùi chéo của Hậu và Tượng.',
        'Mẹo nhớ: "a1 là ô ĐEN · Mã mỗi bước đổi màu ô · Quét quân lỏng toàn bàn trước khi tính sâu!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Mã xuất phát từ ô trắng, sau ba lần nhảy ở ô màu gì?',
          options: ['Đen', 'Trắng'],
          correct: 0,
          explanation:
            'Mỗi lần Mã nhảy luôn đổi màu ô đích: trắng → đen → trắng → đen. Nhớ mốc a1 là ô đen giúp bạn đọc nhanh giao điểm Tượng và đường Mã ngay trong đầu.',
        },
        {
          type: 'board-spotter',
          fen: '3r1rk1/pp1q1ppp/2p1b3/n2p4/3P4/2PB1N2/PP3PPP/R2QR1K1 w - - 0 15',
          targets: ['a5'],
          prompt:
            'Quét nhanh toàn bộ quân Đen và chạm vào quân duy nhất đang đứng lỏng không có bảo vệ (LPDO).',
          explanation:
            'Mã a5 là quân duy nhất của Đen không được quân hay tốt nào bảo vệ (trong khi Rd8, Rf8, Qd7 và Be6 đều có liên kết giữ nhau). Quân lỏng ở biên là mồi ngon cho đòn tấn công đôi.',
        },
        {
          type: 'tactical-puzzle',
          fen: '4q1k1/1p3ppp/3pp3/n7/4P3/1P2Q2P/PB3PP1/6K1 w - - 0 22',
          line: ['Qc3', 'f6', 'Qxa5'],
          prompt:
            'Tầm nhìn đường chéo dài & quân lỏng: Đi nước Hậu kết hợp Tượng b2 tấn công đôi buộc Đen mất quân.',
          explanation:
            '1. Qc3! vừa đặt Hậu lên đường chéo dài a1–h8 dọa Qxg7# (có Tượng b2 yểm trợ), vừa chiếu tia sang bắt quân lỏng Na5 ở cánh hậu. Đen buộc 1... f6 chặn chiếu bí và mất trắng Mã sau 2. Qxa5.',
        },
        {
          type: 'tactical-puzzle',
          fen: '5q2/1kp2ppQ/p7/8/n7/5N1P/PP3PP1/6K1 w - - 0 28',
          line: ['Qe4+', 'Kb8', 'Qxa4'],
          prompt:
            'Phá điểm mù nước đi lùi đường dài: Rút Hậu về một ô trung tâm để chĩa đôi Vua và quân lỏng.',
          explanation:
            '1. Qe4+! là nước lùi chéo đường dài cực sắc: vừa chiếu Vua b7 trên đường chéo h1–a8, vừa nhắm thẳng vào Mã lỏng a4 theo hàng ngang 4. Sau 1... Kb8, Trắng ăn gọn 2. Qxa4.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
