import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'pawn-structures-hanging',
  title: 'Cặp tốt treo',
  lessons: [
    {
      id: 'pawn-structures-hanging-lesson',
      title: 'Cặp tốt treo',
      body: [
        "Nguyên tắc: Cặp tốt treo (Hanging Pawns — ví dụ tốt Trắng ở c4 và d4 không có tốt b hay e bảo vệ) giống như anh em song sinh của IQP: cực kỳ uy lực khi kiểm soát 4 ô trung tâm (b5–c5–d5–e5), nhưng lập tức trở thành mục tiêu vỡ vụn nếu bị ép đẩy sai lúc.",
        "Cách thực hiện: Bên cầm tốt treo phải giữ cặp tốt sóng đôi hỗ trợ nhau, đặt Xe phía sau (Rc1, Rd1) và chỉ đẩy d4–d5 (hoặc c4–c5) khi nước đẩy mở đường tấn công hoặc tạo tốt thông có Xe hậu thuẫn! Bên chống tốt treo phải công kích liên tục buộc MỘT trong hai tốt phải tiến lên — khi đó ô phía trước tốt còn lại sẽ biến thành tiền đồn phong tỏa vĩnh viễn.",
        "Sai lầm hay gặp: Đẩy vội c4–c5 khi chưa sẵn sàng, tự dâng không ô d5 cho Mã/Tượng đối phương khóa cứng và cô lập luôn tốt d4.",
        "Mẹo nhớ: \"Tốt treo mạnh khi đứng ngang hàng — ép một tốt nhô lên là khóa chết được tốt còn lại!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-spotter',
          fen: '4k3/8/8/8/2PP4/8/P4PPP/4K3 w - - 0 1',
          prompt:
            'Chọn tốt treo bên cánh hậu. Nên kiểm tra gì trước khi đẩy một tốt treo?',
          targets: ['c4'],
          explanation:
            'Tốt c4 và d4 ở hai cột kề nhau không có tốt biên hỗ trợ. Khi một tốt tiến, ô bên cạnh có thể thành điểm phong tỏa.',
          skeleton: true,
          options: ['Màu quân xe', 'Chỉ số lượng tốt', 'Ô yếu để lại'],
          correct: 2,
        },
        {
          type: 'board-spotter',
          fen: '4k3/8/8/8/2PP4/8/P4PPP/4K3 w - - 0 1',
          prompt: 'Chọn tốt treo bên cánh hậu.',
          targets: ['c4'],
          explanation:
            'Tốt c4 và d4 ở hai cột kề nhau không có tốt biên hỗ trợ. Khi một tốt tiến, ô bên cạnh có thể thành điểm phong tỏa.',
          skeleton: false,
        },
        {
          type: 'tactical-puzzle',
          line: ['d5', 'exd5', 'cxd5'],
          fen: '6k1/pp3ppp/4p3/8/2PP4/8/P4PPP/3R2K1 w - - 0 1',
          prompt:
            'Đẩy tốt có xe hỗ trợ. Khi Đen bắt, dùng tốt còn lại để tạo tốt thông.',
          explanation:
            'Tốt c4 sang d5, không còn tốt đen ở cột c, d hay e để ngăn nó.',
        },
        {
          type: 'board-spotter',
          targets: ['d5'],
          fen: '6k1/pp3ppp/4p3/2P5/3P4/8/P4PPP/6K1 b - - 0 1',
          prompt:
            'Trắng vừa đẩy c5. Chạm ô ngay trước tốt d4 mà tốt c không còn kiểm soát.',
          explanation:
            'Tốt c5 giờ khống chế d6 thay vì d5. Một quân đen có thể dùng d5 làm điểm chặn.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
