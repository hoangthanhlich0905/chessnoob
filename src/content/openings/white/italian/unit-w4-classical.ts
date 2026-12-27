import { chapter } from '../../steps'
export default chapter('white', 'classical', 'Giuoco Piano cổ điển', [
  [
    'centre',
    'Đột phá c3 và d4',
    'Khi Đen chiếu …Bb4+, chắn bằng Bd2 hoặc Nbd2 (nếu Đen vội ăn …Nxe4 thì tung ngay Bxf7+ phá vua). Nếu Đen không chiếu mà lùi …Bb6 thụ động, đẩy ngay d5–e5 đè trung tâm.',
    'Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 Qb3|Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Nxe4 Bxb4 Nxb4 Bxf7+ Kxf7 Qb3+ d5 Qxb4|Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nbd2 d5 exd5 Nxd5 O-O|Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 d5 Ne7 e5',
  ],
  [
    'greco',
    'Gambit Greco',
    'Đổi vật chất lấy nhịp. Nếu Đen tham xe ở a1, chiếu ở f7 để kéo vua ra.',
    'Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Nxc3 bxc3 Bxc3 Qb3 Bxa1 Bxf7+ Kf8 Bg5',
  ],
  [
    'moller',
    'Đòn Möller',
    'Đẩy d5 tấn công mã trước khi bắt lại. Sau khi xe ra e1, ăn lại mã e4 và cắm tượng g5 giữ thế công.',
    'Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3 d5 Bf6 Re1 Ne7 Rxe4 d6 Bg5',
    'standard',
  ],
  [
    'aitken',
    'Biến Aitken',
    'Tượng ra a3 ngăn nhập thành. Hãy nhìn đường chéo a3–f8.',
    'Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Nxc3 bxc3 Bxc3 Ba3 d6 Rc1',
    'deep',
  ],
  [
    'dubov',
    'Sveshnikov và Dubov',
    'Đẩy e5 chiếm không gian, b4 đuổi tượng, hoặc phạt …Bb6 bằng dxe5 và Bxf7+.',
    'Bc5 c3 Nf6 d4 exd4 e5 d5 Bb5 Ne4 cxd4|Bc5 c3 Nf6 d4 exd4 b4 Bf8 e5|Bc5 c3 Nf6 d4 Bb6 dxe5 Ng4 Bxf7+ Kxf7 Ng5+|Bc5 c3 Qe7 d4 Bb6 O-O',
    'deep',
    4,
  ],
])
