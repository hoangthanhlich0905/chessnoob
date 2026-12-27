import { chapter } from '../../steps'
export default chapter('white', 'two-knights', 'Hai mã và cuộc tấn công Ng5', [
  [
    'liver',
    'Fried Liver',
    'Thí mã kéo vua đến f7, chiếu bằng hậu rồi tăng quân đánh mã d5. Khi Đen đáp …Nb4, rút tượng về b3 giữ thế công.',
    'Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 Bb3|Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Kg8 Bxd5+|Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke8 Bxd5',
  ],
  [
    'lolli',
    'Đòn Lolli',
    'Đẩy d4 rồi nhập thành trước khi thí mã f7 để kéo vua đen vào thế chiếu cột f và đường chéo.',
    'Nf6 Ng5 d5 exd5 Nxd5 d4 exd4 O-O Be7 Nxf7 Kxf7 Qf3+',
    'standard',
  ],
  [
    'polerio',
    'Polerio với Be2',
    'Rút tượng khỏi đòn tốt, để mã lui f3 rồi lên e5. Đen có nhịp phát triển bù tốt.',
    'Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 e4 Ne5 Bd6 d4',
  ],
  [
    'bishop',
    'Tượng về d3',
    'Tượng giữ e4, nhưng tạm thời chặn tốt d. Hãy tính đường đưa tượng trở lại.',
    'Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Bd3 Nd5 Nf3',
    'standard',
  ],
  [
    'queen',
    'Hậu ra f3',
    'Hậu ép tốt c6 và nhắm xe a8. Khi Đen ra …Rb8 dọa ăn tượng b5, rút tượng về e2 kịp thời; nếu Đen tham …cxb5 thì ăn ngay Qxa8.',
    'Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Qf3 Rb8 Be2|Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Qf3 Qc7 Bd3|Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Qf3 cxb5 Qxa8',
    'standard',
  ],
  [
    'knight-test',
    'Thử thách hai mã',
    'Phân biệt hai lựa chọn của mã đen ở nước thứ năm trước khi ra đòn.',
    'Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 e4 Ne5',
    'core',
    4,
  ],
])
