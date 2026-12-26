import { start } from '@engine/chess-core'

// Every exercise starts from an independent position. Keep IDs stable if reordered.
export const basics = [
  {
    id: 'basics-pawn',
    title: 'Bước đầu của tốt',
    fen: start,
    san: 'e4',
    prompt:
      'Chạm tốt ở e2 rồi chạm ô e4. Bạn cũng có thể kéo quân theo mũi tên.',
    why: 'Tốt đi thẳng một ô. Ở vị trí xuất phát, tốt có thể đi hai ô nếu đường trống.',
  },
  {
    id: 'basics-capture',
    title: 'Tốt bắt chéo',
    fen: '4k3/8/8/3p4/4P3/8/8/4K3 w - - 0 1',
    san: 'exd5',
    prompt: 'Dùng tốt trắng bắt tốt đen. Khi ăn quân, tốt tiến chéo một ô.',
    why: 'Ký hiệu exd5 cho biết tốt ở cột e đã bắt quân trên d5. Chữ x là dấu bắt quân.',
  },
  {
    id: 'basics-rook',
    title: 'Xe đi thẳng',
    fen: '6k1/8/8/2p5/8/8/8/2R3K1 w - - 0 1',
    san: 'Rxc5',
    prompt:
      'Xe đi ngang hoặc dọc đến khi gặp quân khác. Hãy dùng xe lấy tốt c5.',
    why: 'R là ký hiệu của xe. Xe có thể đi xa khi cột hoặc hàng trước mặt không bị chặn.',
  },
  {
    id: 'basics-bishop',
    title: 'Tượng đi chéo',
    fen: '6k1/8/8/7p/8/8/8/3B2K1 w - - 0 1',
    san: 'Bxh5',
    prompt:
      'Dùng tượng d1 bắt tốt đen. Hãy tìm đường chéo cùng màu ô xuất phát.',
    why: 'B là ký hiệu của tượng. Suốt ván cờ, mỗi tượng chỉ đi trên các ô cùng màu.',
  },
  {
    id: 'basics-knight',
    title: 'Mã nhảy chữ L',
    fen: start,
    san: 'Nf3',
    prompt:
      'Đưa mã g1 lên f3. Mã nhảy hai ô theo một hướng rồi rẽ ngang một ô. Mã được nhảy qua quân khác.',
    why: 'N là ký hiệu của mã. Nf3 nghĩa là mã tới ô f3. Mỗi lần nhảy, mã đổi màu ô.',
  },
  {
    id: 'basics-queen',
    title: 'Hậu kết hợp xe và tượng',
    fen: '6k1/8/8/8/8/8/8/3Q2K1 w - - 0 1',
    san: 'Qd5+',
    prompt:
      'Đưa hậu lên d5 để chiếu vua theo đường chéo. Hậu đi ngang, dọc hoặc chéo.',
    why: 'Q là ký hiệu của hậu. Dấu + cho biết vua đối phương đang bị chiếu và phải thoát chiếu ngay.',
  },
  {
    id: 'basics-king',
    title: 'Vua thoát chiếu',
    fen: '4r1k1/8/8/8/8/8/8/4K3 w - - 0 1',
    san: 'Kf1',
    prompt:
      'Vua chỉ đi một ô và không được vào ô bị tấn công. Rời cột e bằng cách đưa vua sang f1.',
    why: 'K là ký hiệu của vua. Khi bị chiếu, bạn có thể dời vua, bắt quân chiếu hoặc chắn đường chiếu nếu luật cho phép.',
  },
  {
    id: 'basics-castle',
    title: 'Nhập thành gần',
    fen: '4k3/8/8/8/8/8/8/4K2R w K - 0 1',
    san: 'O-O',
    prompt: 'Đưa vua từ e1 đến g1. Xe h1 sẽ tự sang f1.',
    why: 'Để nhập thành, vua và xe đó phải chưa di chuyển, giữa hai quân phải trống. Vua không được đang bị chiếu, đi qua hay dừng ở ô bị tấn công.',
  },
  {
    id: 'basics-en-passant',
    title: 'Bắt tốt qua đường',
    fen: '6k1/8/8/3pP3/8/8/8/6K1 w - d6 0 2',
    san: 'exd6',
    prompt:
      'Tốt đen vừa đi hai ô từ d7 đến d5. Đưa tốt e5 sang d6 để bắt nó như thể nó chỉ đi một ô.',
    why: 'Chỉ được bắt qua đường ngay sau nước tốt đối thủ tiến hai ô và dừng cạnh tốt của bạn.',
  },
  {
    id: 'basics-promote',
    title: 'Phong cấp',
    fen: '8/4P3/8/6k1/8/8/8/6K1 w - - 0 1',
    san: 'e8=Q',
    prompt: 'Đẩy tốt lên hàng cuối rồi chọn Hậu trong bảng phong cấp.',
    why: 'Tốt tới hàng cuối phải đổi thành hậu, xe, tượng hoặc mã cùng màu. Bạn vẫn có thể chọn hậu khi đã có một hậu.',
  },
  {
    id: 'basics-black',
    title: 'Đến lượt Đen',
    fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
    san: 'e5',
    prompt: 'Bàn cờ đã xoay. Cầm Đen, đưa tốt từ e7 đến e5 để tranh trung tâm.',
    why: 'Trắng luôn đi trước. Tên các ô giữ nguyên khi bạn đổi bên. Góc gần bên phải của người chơi luôn là ô sáng.',
  },
  {
    id: 'basics-mate',
    title: 'Chiếu bí đầu tiên',
    fen: '6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1',
    san: 'Ra8#',
    prompt:
      'Ba tốt đen đang chặn đường vua chạy. Đưa xe lên hàng cuối để chiếu bí.',
    why: 'Vua bị chiếu, không thể chạy, chắn hoặc bắt xe. Đó là chiếu bí, ký hiệu #. Nếu bên tới lượt hết nước hợp lệ mà vua không bị chiếu, ván cờ hòa.',
  },
]
