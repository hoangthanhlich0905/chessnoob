import { modernChapter } from './steps'

export default modernChapter('flank-traps', 'Chống 1. c4 / 1. Nf3 & Cạm bẫy', [
  [
    'vs-english',
    'Chống Khai cuộc Anh (1. c4 g6)',
    'Dùng chính bộ khung …g6–…Bg7–…d6–…e5–…Ne7–…Nbc6 chống lại Khai cuộc Anh: vừa chắc chắn không bị ép sân, vừa luôn sẵn sàng đẩy …f5 phản công cánh vua!',
    'c4 g6 Nc3 Bg7 g3 d6 Bg2 e5 d3 Ne7 Nf3 O-O O-O Nbc6|c4 g6 d4 Bg7 Nc3 d6 e4 Nc6 Be3 e5',
  ],
  [
    'vs-reti',
    'Chống Réti (1. Nf3) & bẫy 1. b3',
    'Gặp 1. Nf3 g6, Đen dựng khung …Bg7–…e5–…d6–…Ne7 rất thoải mái. ĐẶC BIỆT LƯU Ý: gặp 1. b3 thì KHÔNG đi 1…g6 (tránh đối đầu bất lợi với Bb2) mà chiếm ngay 1…e5!',
    'Nf3 g6 g3 Bg7 Bg2 e5 d3 d6 O-O Ne7 c4 O-O|b3 e5 Bb2 d6 e3 Nf6 d4 Nbd7',
  ],
  [
    'traps',
    'Ba đòn bẫy sống còn của Hiện đại',
    'Nắm chắc 3 đòn chiến thuật ăn điểm ngay khai cuộc: (1) Bẫy kinh điển Bh6?? Bxh6! Qxh6?? Nxh6 ăn trọn Hậu nhờ trì hoãn …Nf6; (2) Đòn Pterodactyl …Bxc3+ và …Qa5 làm nát cánh hậu; (3) Đổi …Bg4–…Bxf3 chiếm trọn ô d4 khi Trắng chơi Bc4 chủ quan!',
    'e4 g6 d4 Bg7 Nc3 d6 Be3 a6 Qd2 Nd7 Bh6 Bxh6 Qxh6 Nxh6|e4 g6 d4 Bg7 Nc3 c5 dxc5 Bxc3+ bxc3 Qa5 Qd4 Nf6|e4 g6 d4 Bg7 Bc4 d6 Nf3 Nf6 Qe2 O-O O-O Bg4 h3 Bxf3 Qxf3 Nc6',
    'standard',
  ],
  [
    'anti-unusual',
    'Chống nước lạ 4. h4 & 4. Bg5',
    'Gặp đối thủ hung hăng đẩy sớm 4. h4, Đen đáp chuẩn 4…Nf6 và chặn ngay bằng …h5 + …Bg4! Gặp 4. Bg5, Đen chơi linh hoạt …c6–…b5–…Nd7 tránh hoàn toàn đòn ghim.',
    'e4 g6 d4 Bg7 Nc3 d6 h4 Nf6 Be2 h5 Nf3 Bg4|e4 g6 d4 Bg7 Nc3 d6 Bg5 c6 Qd2 b5 Nf3 Nd7',
    'standard',
  ],
])
