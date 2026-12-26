import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'pawn-structures-iqp',
  title: 'Hai mặt của tốt d cô lập',
  lessons: [
    {
      id: 'pawn-structures-iqp-lesson',
      title: 'Hai mặt của tốt d cô lập',
      body: [
        "Nguyên tắc: Tốt d cô lập (IQP — Isolated Queen Pawn, thường là tốt d4 của Trắng không có tốt c hay e bên cạnh) là cấu trúc kinh điển nhất trong giáo trình 2000+, mang hai mặt đối lập: ĐỘNG LỰC TẤN CÔNG cực mạnh ở trung cuộc vs ĐIỂM YẾU CỐ ĐỊNH ở tàn cuộc.",
        "Cách thực hiện: Nếu BẠN cầm IQP (d4): tránh đổi quân, tận dụng hai ô tiền đồn e5/c5 cùng hai cột nửa mở e/c để đánh thẳng cánh Vua, và luôn canh thời cơ tung đòn giải phóng d4–d5! Nếu BẠN chống IQP: phong tỏa cứng ô d5 ngay trước mặt nó bằng Mã (Nd5!), đổi dần quân nhẹ và Hậu để kéo về tàn cuộc rồi chồng Xe ăn gục tốt d4.",
        "Sai lầm hay gặp: Cầm IQP nhưng lại vui vẻ đổi hết quân nhẹ và Hậu (tự chui đầu vào tàn cuộc thua!), hoặc chống IQP nhưng để đối thủ đẩy d4–d5 giải phóng toàn bộ quân cờ.",
        "Mẹo nhớ: \"Cầm IQP: Giữ quân tấn công + canh đẩy d5! Chống IQP: Khóa cứng ô d5 + đổi quân về tàn cuộc!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-spotter',
          fen: '4k3/8/8/8/3P4/8/PP3PPP/4K3 b - - 0 1',
          prompt:
            'Chọn ô phong tỏa dọc cột d. Bên chống tốt trắng d4 cô lập nên chiếm ô nào?',
          targets: ['d5'],
          explanation:
            'Bên có tốt d4 cô lập cần giữ quân và tìm d5 để mở đường. Bên chống nên phong tỏa d5 bằng mã, đổi quân nhẹ rồi công kích d4.',
          skeleton: true,
          options: ['d3', 'd5', 'a1'],
          correct: 1,
        },
        {
          type: 'board-spotter',
          fen: '4k3/8/8/8/3P4/8/PP3PPP/4K3 b - - 0 1',
          prompt: 'Chọn ô phong tỏa dọc cột d.',
          targets: ['d5'],
          explanation:
            'Bên có tốt d4 cô lập cần giữ quân và tìm d5 để mở đường. Bên chống nên phong tỏa d5 bằng mã, đổi quân nhẹ rồi công kích d4.',
          skeleton: false,
        },
        {
          type: 'tactical-puzzle',
          line: ['Nd5'],
          fen: '6k1/pp3ppp/5n2/8/3P4/8/PP3PPP/6K1 b - - 0 1',
          prompt: 'Dùng mã chiếm ô ngay trước tốt cô lập.',
          explanation:
            'Mã d5 chặn tốt trắng. Không có tốt c hay e nào đuổi được mã.',
        },
        {
          type: 'tactical-puzzle',
          line: ['d5'],
          fen: '6k1/pp3ppp/8/7n/3P4/8/PP3PPP/3R2K1 w - - 0 1',
          prompt:
            'Mã đen đang ở biên. Đẩy tốt cô lập lên trước khi bị phong tỏa.',
          explanation: 'Tốt d5 được xe hỗ trợ và bắt đầu khống chế c6, e6.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
