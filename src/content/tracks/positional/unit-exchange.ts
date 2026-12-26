import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'positional-exchange',
  title: 'Nghệ thuật đổi quân',
  lessons: [
    {
      id: 'positional-exchange-lesson',
      title: 'Nghệ thuật đổi quân',
      body: [
        "Nguyên tắc: Đổi quân (Trading Pieces) là một trong những quyết định chiến lược khó nhất cờ vua. Quy tắc cốt lõi không phải \"mình đổi quân gì\" mà là \"QUÂN NÀO CÒN LẠI TRÊN BÀN SAU KHI ĐỔI!\"",
        "Cách thực hiện: Hãy chủ động ĐỔI QUÂN khi: (1) Bạn đang hơn vật chất (đổi quân không đổi tốt); (2) Bạn bị thiếu không gian chật chội (đổi bớt quân giúp đỡ vướng víu); (3) Bạn đổi được quân TỐT NHẤT của đối thủ lấy quân XẤU của mình (như đổi Tượng xấu lấy Mã tiền đồn địch); (4) Bạn đổi Hậu khi tàn cuộc còn lại thắng rõ nhờ tốt yếu của đối phương. Tránh đổi quân khi bạn đang tấn công Vua địch hoặc cầm tốt cô lập!",
        "Sai lầm hay gặp: Đổi quân một cách vô thức vì sợ rắc rối (\"cứ thấy đổi được là đổi\"), vô tình giúp đối thủ giải tỏa thế bị ép sân hoặc để lại cho mình quân Tượng xấu chống Mã mạnh.",
        "Mẹo nhớ: \"Đừng nhìn quân rời bàn — hãy nhìn những quân CÒN LẠI trên bàn sau khi đổi!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Khi nào phế chất có cơ sở?',
          options: [
            'Chỉ vì xe chưa di chuyển',
            'Đổi lấy phong tỏa bền và loại mối đe dọa',
            'Mọi khi hơn giờ',
          ],
          correct: 1,
          explanation:
            'Trước khi đổi hậu, hãy đánh giá tàn cuộc còn lại. Petrosian có thể nhường xe lấy quân nhẹ để loại mũi tấn công và giữ ô phong tỏa lâu dài.',
        },
        {
          type: 'compare-moves',
          fen: 'e4 e5 Nf3 d6 d4 exd4',
          arrows: ['Nxd4', 'Bb5+', 'Qxd4'],
          prompt: 'Muốn đề nghị đổi hậu ngay trên cột d. Chọn cách bắt lại.',
          explanation:
            'Qxd4 đặt hai hậu trên cùng cột mở, Đen có thể đổi lấy nhịp.',
          options: ['Nxd4', 'Bb5+', 'Qxd4'],
          correct: 2,
        },
        {
          type: 'board-spotter',
          fen: 'e4 e5 Nf3 d6 d4 exd4',
          prompt: 'Chạm quân sắp được bắt lại.',
          targets: ['d4'],
          explanation:
            'Qxd4 đặt hai hậu trên cùng cột mở, Đen có thể đổi lấy nhịp.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
