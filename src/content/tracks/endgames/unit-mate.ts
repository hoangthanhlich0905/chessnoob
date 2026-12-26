import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'endgames-mate',
  title: 'Chiếu bí kỹ thuật',
  lessons: [
    {
      id: 'endgames-mate-lesson',
      title: 'Chiếu bí kỹ thuật',
      body: [
        'Nguyên tắc: Mọi công sức đánh trung cuộc hay đến đâu cũng đổ sông đổ bể nếu bạn không thể kết liễu tàn cuộc hơn Hậu, hơn Xe hoặc hơn hai Tượng trong vòng dưới 20 giây — hoặc tệ hơn, để đối thủ hòa hết nước đi (Stalemate).',
        'Cách thực hiện: Với 2 Xe, siết từng hàng theo kiểu bậc thang (Ladder Mate). Với 1 Hậu, đẩy Hậu theo bước chữ L (cách Vua địch đúng một nước Mã) để thu nhỏ cái hộp, dừng lại khi Vua địch sát biên rồi đưa Vua mình tới hỗ trợ (nhớ chừa tối thiểu 2 ô cho Vua địch thở để tránh hòa!). Với 1 Xe, dùng kỹ thuật "cắt đường + đối vua + nước chờ" để đẩy Vua địch lùi từng hàng tới mép bàn cờ.',
        'Sai lầm hay gặp: Cứ chiếu liên tục bằng Xe hoặc Hậu một mình (không đẩy được Vua địch ra biên), hoặc nhốt Vua địch vào góc chỉ còn đúng 1 ô rồi vô tình bịt nốt ô cuối bằng Hậu dẫn tới hòa Stalemate.',
        'Mẹo nhớ: "Thu nhỏ hộp trước — Đưa Vua mình lên hỗ trợ — Luôn kiểm tra Vua địch còn ít nhất 1 ô chạy trước nước chiếu bí".',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Khi thực hiện chiếu bí bằng Vua + Hậu chống Vua đơn độc, sai lầm nguy hiểm nhất cần tuyệt đối tránh là gì?',
          options: ['Để đối thủ hòa do hết nước đi (Stalemate)', 'Bị đối thủ đổi tốt', 'Đối thủ nhập thành'],
          correct: 0,
          explanation:
            'Hậu kiểm soát tới 8 hướng cùng lúc nên rất dễ vô tình khóa sạch ô đi của Vua địch khi chưa chiếu — luôn để lại ít nhất 1 ô trống cho Vua địch di chuyển cho tới nước chiếu bí cuối cùng.',
        },
        {
          type: 'board-spotter',
          fen: '3k4/8/3K4/8/8/8/8/7R w - - 0 1',
          prompt: 'Hai Vua đang đối mặt nhau ở cột d. Chạm ô mà Xe h1 cần tiến lên để chiếu bí ngay lập tức!',
          targets: ['h8'],
          explanation:
            'Vua Trắng ở d6 đã khóa chặt cả 3 ô c7, d7, e7 phía trước Vua Đen — Xe lên hàng 8 tại h8 lập tức chiếu bí hoàn hảo.',
          skeleton: false,
        },
        {
          type: 'tactical-puzzle',
          fen: '3k4/8/3K4/8/8/8/8/7R w - - 0 1',
          line: ['Rh8#'],
          prompt: 'Hoàn tất thế chiếu bí Vua + Xe bằng thế Đối Vua chuẩn mực.',
          explanation:
            'Rh8# chiếu bí hàng 8 vì Vua Trắng ở d6 đã tước sạch ba ô thoát c7, d7, e7 của Vua Đen.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
