import { chapter } from '../../steps'
export default chapter('black', 'slow', 'Chống Giuoco Pianissimo', [
  [
    'frame',
    'Lối lui cho tượng',
    'Dành a7 cho tượng, d6 giữ e5, h6 ngăn ghim. Không để vua chờ quá lâu.',
    'Bc5 c3 Nf6 d3 d6 O-O a6 Bb3 Ba7 Re1 O-O h3 h6',
  ],
  [
    'a-four',
    'Trước nước a4',
    'Lui tượng hoặc khóa cánh hậu bằng …a5. Tìm cơ hội mở trung tâm khi Trắng mất nhịp.',
    'Bc5 c3 Nf6 d3 d6 O-O a6 a4 Ba7 Re1 O-O Nbd2 d5|Bc5 c3 Nf6 d3 d6 O-O a6 a4 a5',
  ],
  [
    'f-file',
    'Xoay mã sang g6',
    'Nhắm f4 để hỗ trợ đòn …f5 khi mã f6 đã di chuyển.',
    'Bc5 c3 Nf6 d3 d6 O-O a6 Bb3 Ne7 Re1 Ng6 h3 O-O Nbd2 Kh8 Nf1 Nh5 Ne3 f5',
    'standard',
  ],
  [
    'slow-test',
    'Thử thách phòng thủ',
    'Cân bằng giữa hoạt động trung tâm và an toàn ở cánh vua.',
    'Bc5 c3 Nf6 d3 d6 O-O a6 Bb3 Ba7 Re1 h6',
    'core',
    3,
  ],
])
