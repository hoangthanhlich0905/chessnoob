import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'positional-bishops',
  title: 'Tượng tốt và tượng xấu',
  lessons: [
    {
      id: 'positional-bishops-lesson',
      title: 'Tượng tốt và tượng xấu',
      body: [
        "Nguyên tắc: Không phải Tượng nào cũng giá trị 3 điểm! Tượng TỐT (Good Bishop) đứng ngoài xích tốt, có các tốt mình đặt KHÁC MÀU để đường chéo mở rộng; Tượng XẤU (Bad Bishop) bị chính dãy tốt cùng màu của mình nhốt kín như một \"con tốt khổng lồ\".",
        "Cách thực hiện: Nếu bạn lỡ có một Tượng xấu, hãy xử lý bằng 3 cách: (1) Đưa nó RA NGOÀI xích tốt trước khi khóa chốt; (2) Đổi nó lấy quân nhẹ tích cực của đối phương; (3) Thay đổi màu ô các tốt trung tâm bằng đòn đẩy phá. Đặc biệt nhớ: ở TRUNG CUỘC còn Hậu/Xe, Tượng khác màu cực kỳ có lợi cho BÊN TẤN CÔNG (vì Tượng địch không thể phòng thủ màu ô đó!).",
        "Sai lầm hay gặp: Tự đẩy hết tốt trung tâm lên ô cùng màu với Tượng còn lại của mình, biến Tượng thành phế phẩm ở tàn cuộc.",
        "Mẹo nhớ: \"Tốt đặt KHÁC MÀU với Tượng của bạn — Tượng xấu thì đưa ra ngoài xích hoặc tìm cách đổi đi!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Cách giải phóng tượng bị xích tốt chặn?',
          options: [
            'Khóa thêm tốt cùng màu',
            'Đưa ra ngoài xích',
            'Đổi xe duy nhất',
          ],
          correct: 1,
          explanation:
            'Tượng vướng xích tốt cùng màu sẽ yếu nếu bị nhốt bên trong. Đưa nó ra ngoài xích hoặc đổi đi. Khi còn hậu, tượng khác màu thường giúp bên tấn công.',
        },
        {
          type: 'compare-moves',
          fen: 'd4 d5 Bf4 Nf6',
          arrows: ['e3', 'Bc1', 'h4'],
          prompt:
            'Tượng đã ra ngoài xích. Nước nào củng cố d4 và mở đường cho tượng f1?',
          explanation: 'e3 giữ d4, còn tượng f4 không bị nhốt ở c1.',
          options: ['e3', 'Bc1', 'h4'],
          correct: 0,
        },
        {
          type: 'board-spotter',
          fen: 'd4 d5 Bf4 Nf6',
          prompt: 'Chọn ô mà tốt e cần đến để bảo vệ d4.',
          targets: ['e3'],
          explanation: 'e3 giữ d4, còn tượng f4 không bị nhốt ở c1.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
