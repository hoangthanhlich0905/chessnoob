import { chapter } from '../../steps'
export default chapter('black', 'gambits', 'Chống gambit', [
  [
    'evans',
    'Trả lời Evans',
    'Từ chối bằng …Bb6 hoặc nhận tốt rồi dùng hậu d7 che đường chiếu.',
    'Bc5 b4 Bb6|Bc5 b4 Bxb4 c3 Ba5 d4 d6 Qb3 Qd7',
  ],
  [
    'scotch',
    'Chặn tốt e5',
    'Phản công tượng trước khi lùi mã để không mất thời gian.',
    'Nf6 d4 exd4 e5 d5|Bc5 d4 exd4 O-O Nf6',
    'standard',
  ],
  [
    'lange',
    'Thoát hiểm Max Lange',
    'Trước khi lấy lại tốt f6, chặn chiếu và giữ liên lạc giữa các quân.',
    'Nf6 d4 exd4 O-O Bc5 e5 d5 exf6 dxc4 Re1+ Be6 Ng5 Qd5',
    'deep',
  ],
  [
    'test-gambit',
    'Thử thách chống gambit',
    'Giữ chắc f7 rồi tìm thời điểm trả lại vật chất.',
    'Bc5 b4 Bxb4 c3 Ba5 d4 d6 O-O Bb6',
    'core',
    3,
  ],
])
