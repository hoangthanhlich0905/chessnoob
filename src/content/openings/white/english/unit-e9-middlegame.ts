import type { UnitDefinition } from '@models/track.types'

export default {
  id: 'english-w-middlegame',
  title: 'Chiến thuật, Tàn cuộc & Thực chiến 1. c4',
  lessons: [
    {
      id: 'english-w-tac-drill',
      title: 'Đòn chiến thuật đặc sản Khai cuộc Anh',
      body: [
        'Nguyên tắc: Nhiều người tưởng Khai cuộc Anh chỉ đánh chậm và êm đềm — thực tế đường chéo h1–a8 của Tượng g2, ô d5 và cánh Hậu mở (Qa4+) tạo ra vô số đòn chiến thuật sắc lẹm kết liễu ván cờ ngay ở khai–trung cuộc!',
        'Cách thực hiện: Thành thạo 4 mô-típ chiến thuật đặc trưng nhất của 1. c4: (1) Tuyệt kỹ thí Hậu Qxd4!! chiếu bí Nf6+ Bh6#; (2) Đòn chiếu đôi Qa4+ bắt sống Tượng b4 bị bỏ ngỏ; (3) Đòn bẫy Hậu Bg5! trong biến Mikénas–Carls; (4) Đòn xâm nhập Ndb5–dxc6 đe dọa chĩa Nc7+ trong biến Đối xứng.',
        'Sai lầm hay gặp: Coi 1. c4 là khai cuộc "hiền" nên bỏ qua các nước chiếu, bẫy Hậu và đòn mở đường chéo Bg2.',
        'Mẹo nhớ: "Luôn quét 4 vũ khí chiến thuật của 1. c4: Đường chéo Bg2 · Chiếu đôi Qa4+ · Ô d5 · Bẫy Hậu!"',
      ].join('\n'),
      activities: [
        {
          type: 'tactical-puzzle',
          fen: 'c4 e5 Nc3 Nc6 Nf3 g6 d4 exd4 Nd5 Bg7 Bg5 Nge7 Nxd4 Bxd4',
          side: 'white',
          line: ['Qxd4', 'Nxd4', 'Nf6+', 'Kf8', 'Bh6#'],
          prompt:
            'Mô-típ 1 (Tuyệt kỹ Khai cuộc Anh): Đen ham ăn Mã d4 bằng Tượng. Tung đòn thí Hậu lịch sử kết liễu chiếu bí Vua Đen!',
          explanation:
            '8. Qxd4!! Nxd4 9. Nf6+ Kf8 10. Bh6# — pha thí Hậu nổi tiếng nhất toàn bộ Khai cuộc Anh khai thác sạch các ô đen yếu quanh Vua Đen!',
        },
        {
          type: 'tactical-puzzle',
          fen: 'c4 e5 Nc3 Nc6 g3 Nf6 Bg2 Bb4 Nd5 Nxd5 cxd5 Ne7 Nf3 d6',
          side: 'white',
          line: ['Qa4+', 'c6', 'Qxb4'],
          prompt:
            'Mô-típ 2 (Đòn Qa4+ kinh điển): Đen đi …d6 mở đường Tượng nhưng bỏ quên Tượng b4 đứng không có quân bảo vệ. Ăn sống quân ngay!',
          explanation:
            'Qa4+! là đòn chiếu đôi siêu phổ biến trong Khai cuộc Anh (nhờ tốt c đã tiến lên c4 mở sẵn đường Hậu d1–a4!): vừa chiếu Vua e8, vừa ăn gọn Tượng b4!',
        },
        {
          type: 'tactical-puzzle',
          fen: 'c4 Nf6 Nc3 e6 e4 d5 e5 d4 exf6 dxc3 bxc3 Qxf6 d4 c5 Nf3 Nc6 Bd3 cxd4 cxd4 Bb4+ Kf1 O-O',
          side: 'white',
          line: ['Bg5', 'Qxf3', 'gxf3'],
          prompt:
            'Mô-típ 3 (Bẫy Hậu Mikénas–Carls): Hậu Đen ra f6 ăn tốt quá sớm trong trung tâm mở. Tung một nước bắt sống Hậu Đen ngay lập tức!',
          explanation:
            'Bg5! khóa chết toàn bộ ô chạy của Hậu f6 — Đen buộc phải đổi Hậu lấy Mã (…Qxf3 gxf3) và thua ngay về vật chất!',
        },
        {
          type: 'tactical-puzzle',
          fen: 'c4 c5 Nf3 Nf6 Nc3 Nc6 d4 cxd4 Nxd4 e6 Ndb5 d5 Bf4 e5 cxd5 exf4',
          side: 'white',
          line: ['dxc6', 'Qxd1+', 'Rxd1'],
          prompt:
            'Mô-típ 4 (Xâm nhập Đối xứng): Sau khi đẩy Ndb5–Bf4, Trắng bỏ mặc Tượng f4 để tung đòn mở cột d + dọa chĩa Nc7+ bắt Xe a8!',
          explanation:
            'dxc6! Qxd1+ Rxd1 (+235 cp) — dù Đen ăn Tượng f4, Trắng vẫn dọa Nc7+ thắng Xe góc a8 và kiểm soát tuyệt đối cột mở d!',
        },
      ],
    },
    {
      id: 'english-w-endgame',
      title: 'Ưu thế Tàn cuộc từ Cấu trúc Khai cuộc Anh',
      body: [
        'Nguyên tắc: Khai cuộc Anh là thiên đường của những kỳ thủ thích bóp nghẹt đối thủ ở tàn cuộc — Tượng g2 cực mạnh khi bàn cờ thoáng, và cấu trúc tốt 1. c4 thường để lại cho Đen tốt cô lập d5 hoặc cánh Hậu mỏng yếu.',
        'Cách thực hiện: 3 kỹ thuật chuyển sang tàn cuộc thắng của 1. c4: (1) Tạo tốt cô lập (IQP) cho Đen ở d5 (như cxd5 trong biến Đối xứng) rồi phong tỏa d4 và dồn quân ăn tốt d5; (2) Trong Rồng Đảo ngược, dùng đa số tốt cánh Hậu (a–b vs a–b–c) hoặc cột c nửa mở áp đảo Xe Đen; (3) Đổi quân xấu để giữ lại Tượng sáng g2 đấu với Mã chậm chạp của Đen.',
        'Sai lầm hay gặp: Cho Đen đẩy thoát tốt cô lập …d4 đổi đi điểm yếu, hoặc đổi mất Tượng g2 mà không nhận lại lợi thế cấu trúc rõ rệt.',
        'Mẹo nhớ: "Biến tốt d5 Đen thành mục tiêu cô lập → Phong tỏa ô trước mặt nó → Tượng g2 càn quét cả hai cánh!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          fen: 'c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 e3 e6 Nge2 Nge7 O-O O-O d4 cxd4 Nxd4 Nxd4 exd4 d5',
          side: 'white',
          prompt:
            'Đen vừa đẩy …d5 trong biến Đối xứng. Vì sao Trắng nên ăn ngay cxd5 để kéo sang cấu trúc tốt cô lập (IQP)?',
          options: [
            'Buộc Đen ăn …exd5 tạo tốt cô lập d5 hoặc …Nxd5 để Trắng kiểm soát d5 & cột e mở, trong khi Tượng g2 bắn thẳng vào d5 cả ván',
            'Vì Trắng muốn mất tốt trung tâm',
            'Vì sau cxd5 ván cờ lập tức hòa',
          ],
          correct: 0,
          explanation:
            'cxd5! (Stockfish #1) tạo ngay mục tiêu dài hạn tại d5 cho Tượng g2, Hậu và Xe Trắng bóp nghẹt Đen suốt trung–tàn cuộc.',
        },
        {
          type: 'compare-moves',
          fen: 'c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 e3 e6 Nge2 Nge7 O-O O-O d4 cxd4 Nxd4 Nxd4 exd4 d5',
          side: 'white',
          arrows: ['cxd5', 'Bg5', 'Qd3'],
          prompt:
            'Đen vừa đẩy …d5 thách thức trung tâm. Chọn nước chuyển đổi cấu trúc chuẩn xác nhất để giữ ưu thế tàn cuộc dài hạn!',
          options: ['cxd5', 'Bg5', 'Qd3'],
          correct: 0,
          explanation:
            'cxd5! (Stockfish #1) tránh bị Đen ăn …dxc4 phá vỡ cánh Hậu, đồng thời tạo điểm yếu cấu trúc d5 bền vững cho Tượng g2 khai thác.',
        },
        {
          type: 'board-spotter',
          fen: 'c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 e3 e6 Nge2 Nge7 O-O O-O d4 cxd4 Nxd4 Nxd4 exd4 d5 cxd5 exd5',
          side: 'white',
          prompt:
            'Sau cxd5 exd5, chạm vào quân tốt yếu cô lập của Đen đang nằm thẳng trong tầm bắn đường chéo dài của Tượng g2.',
          targets: ['d5'],
          explanation:
            'Tốt d5 không còn tốt c hay tốt e che chắn và bị Tượng g2 ngắm thẳng — mọi kế hoạch trung–tàn cuộc của Trắng xoay quanh việc cô lập và tấn công d5.',
        },
        {
          type: 'live-stockfish',
          fen: 'c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 e3 e6 Nge2 Nge7 O-O O-O d4 cxd4 Nxd4 Nxd4 exd4 d5 cxd5 exd5',
          side: 'white',
          plies: 6,
          prompt:
            'Đấu thực chiến 6 nước với Stockfish: phát triển Bg5/Qb3/Re1 gây áp lực liên tục lên tốt cô lập d5 của Đen!',
          explanation:
            'Xuất sắc! Phong tỏa và chồng lực vào tốt cô lập d5 là vũ khí tàn cuộc sắc bén nhất của Khai cuộc Anh Đối xứng.',
        },
      ],
    },
    {
      id: 'english-w-gm-model',
      title: 'Ván mẫu Đại kiện tướng: Kasparov – Karpov (1987)',
      body: [
        'Nguyên tắc: Ván 24 Giải Vô địch Thế giới 1987 giữa Garry Kasparov và Anatoly Karpov là kiệt tác kinh điển nhất của Khai cuộc Anh — Kasparov BẮT BUỘC PHẢI THẮNG để giữ ngôi Vua cờ, và ông đã chọn 1. c4 để bóp nghẹt Karpov từ đầu đến cuối!',
        'Tư duy thực chiến: Quan sát cách Kasparov điều khiển trọn vẹn 1. c4: mở đầu Tân Catalan (g3–Bg2–b3–Bb2), dựng trung tâm e4–d4 đúng thời điểm, đẩy e5–d5 xé đôi bàn cờ, rồi xoay Mã d2–c4–d6 kết hợp cặp Xe đánh sập hàng 7–8 của Đen!',
        'Cách thực hiện: Tự đoán nước ở 7 bước ngoặt chiến lược quan trọng nhất của ván đấu để thấm nhuần tư duy từ khai cuộc sang đòn kết liễu.',
        'Mẹo nhớ: "Khai cuộc Anh kiểm soát từ xa → Tích lũy ưu thế từng ly → Bùng nổ e4–e5–d5 đúng một nhịp!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          fen: 'c4 e6 Nf3 d5 g3 Nf6 Bg2 Be7 O-O O-O b3 c5 cxd5 Nxd5 Bb2 b6 d4 Bf6 Qd2 Ba6 Rd1 Nd7',
          side: 'white',
          prompt:
            'Trong kiệt tác Kasparov – Karpov (1987), sau khi đặt xong cặp Tượng đôi b2–g2 và Xe d1, Kasparov đẩy ngay nước nào để cướp không gian trung tâm?',
          options: [
            'e4! đuổi Mã trung tâm d5 và mở đường cho cặp tốt e4–d4 tiến lên đè bẹp Đen',
            'Nh4 rời khỏi trung tâm',
            'a3 chờ đợi thụ động',
          ],
          correct: 0,
          explanation:
            'e4! là khoảnh khắc bùng nổ kinh điển của Khai cuộc Anh: sau 11 nước tích lũy chuẩn bị, Trắng chiếm trọn trung tâm có nhịp!',
        },
        {
          type: 'guess-move',
          fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
          side: 'white',
          prompt: 'Đoán nước kinh điển: Kasparov – Karpov (Vô địch Thế giới 1987, Ván 24)',
          explanation:
            'Kiệt tác! Bạn vừa tự tay đi lại những nước ngoặt vĩ đại nhất của Kasparov: b3–Bb2 → d4 → e4 → e5 → Nd6 → Rg4–Rg8+–Rxb7!',
          line: [
            'c4',
            'e6',
            'Nf3',
            'd5',
            'g3',
            'Nf6',
            'Bg2',
            'Be7',
            'O-O',
            'O-O',
            'b3',
            'c5',
            'cxd5',
            'Nxd5',
            'Bb2',
            'b6',
            'd4',
            'Bf6',
            'Qd2',
            'Ba6',
            'Rd1',
            'Nd7',
            'e4',
            'Nb4',
            'Bc3',
            'Nc6',
            'e5',
            'Be7',
            'd5',
            'exd5',
            'Qxd5',
            'Ndb8',
            'Qxd8',
            'Rxd8',
            'Rxd8+',
            'Bxd8',
            'Nbd2',
            'Bb7',
            'Nc4',
            'Be7',
            'Ng5',
            'Bxg5',
            'Nd6',
            'Ba6',
            'Bd5',
            'Be7',
            'Nxf7',
            'Kf8',
            'Nd6',
            'Bxd6',
            'exd6',
            'Bb7',
            'Re1',
            'Nd7',
            'Be6',
            'Rd8',
            'Re4',
            'Nf6',
            'Bxf6',
            'gxf6',
            'Rg4',
            'Rxd6',
            'Rg8+',
            'Ke7',
            'Rg7+',
            'Kxe6',
            'Rxb7',
          ],
          decisions: [16, 22, 26, 28, 42, 60, 62],
        },
      ],
    },
    {
      id: 'english-w-spar-english',
      title: 'Thực chiến Trung cuộc Khai cuộc Anh với Stockfish',
      body: [
        'Nguyên tắc: Học xong 1. c4 mà không tự đánh trung cuộc thì rất dễ rơi vào cảnh "biết xếp hình đẹp nhưng không biết công ở đâu".',
        'Lưu ý thực chiến: Ngay khi hết nước khai cuộc Anh, tự kiểm nhanh 4 câu hỏi: (1) Tượng g2 có đang bị quân mình chắn không? (2) Có cắm được Nd5 hay đẩy b4–b5 cánh Hậu không? (3) Trong Botvinnik, ô d4 có an toàn và đã mở được f4 chưa? (4) Đen có dọa …f5 hoặc …d5 phản kích không?',
        'Cách thực hiện: Thực chiến 8 nước với Stockfish ở 2 hệ thống phổ biến nhất: Rồng Đảo ngược (a3–b4) và Hệ thống Botvinnik (c4–d3–e4–Nd5).',
        'Mẹo nhớ: "Mở đường chéo g2 · Canh d5 & d4 · Chọn đúng mũi phá b4 hoặc f4!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          fen: 'c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2 Nb6 Nf3 Nc6 O-O Be7 a3 O-O b4 Be6 d3',
          side: 'white',
          prompt:
            'Từ thế trung cuộc Rồng Đảo ngược này, hai kế hoạch tiếp nối mạnh nhất của Trắng là gì?',
          options: [
            'Phát triển Be3, xoay Mã Ne4–Nc5 (mở đường chéo Tượng g2) và đưa Xe Rc1 chiếm cột c nửa mở',
            'Rút Tượng g2 về f1 rồi đẩy h4–g4 ngẫu hứng',
            'Đẩy ngay f4 để mở toang cánh Vua Trắng',
          ],
          correct: 0,
          explanation:
            'Be3 + Ne4–Nc5 + Rc1 chính là "bộ ba hủy diệt" cánh Hậu Đen trong Rồng Đảo ngược!',
        },
        {
          type: 'live-stockfish',
          fen: 'c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2 Nb6 Nf3 Nc6 O-O Be7 a3 O-O b4 Be6 d3',
          side: 'white',
          plies: 8,
          prompt:
            'Thực chiến 1 (Rồng Đảo ngược): Cầm Trắng đánh 8 nước trung cuộc với Stockfish — triển khai Be3, Rc1, Ne4–Nc5 và ép cánh Hậu Đen!',
          explanation:
            'Tuyệt vời! Bạn đã tự vận hành trơn tru cỗ máy cánh Hậu của Rồng Đảo ngược.',
        },
        {
          type: 'live-stockfish',
          fen: 'c4 e5 Nc3 Nc6 g3 g6 Bg2 Bg7 e4 d6 Nge2 f5 d3 Nf6 O-O O-O Nd5',
          side: 'white',
          plies: 8,
          prompt:
            'Thực chiến 2 (Hệ thống Botvinnik): Đánh 8 nước với Stockfish — giữ chắc tiền đồn d5, canh hố d4 và chọn đúng nhịp mở f4 hoặc b4!',
          explanation:
            'Rất bản lĩnh! Bạn đã nắm vững nhịp chuyển từ khung Botvinnik sang trung cuộc chủ động.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
