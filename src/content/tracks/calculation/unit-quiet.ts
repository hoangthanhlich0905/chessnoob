import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'calculation-quiet',
  title: 'Nước đi thầm lặng',
  lessons: [
    {
      id: 'calculation-quiet-lesson',
      title: 'Nước đi thầm lặng',
      body: [
        'Nguyên tắc: Đây là dấu ấn đặc trưng của kỳ thủ 2000+: khi mọi nước chiếu trực diện đều hết lực hoặc để Vua địch chạy thoát, nước mạnh nhất thường là một NƯỚC ĐI THẦM LẶNG (Quiet Move) — không chiếu, không ăn quân, nhưng âm thầm khóa sạch ô thoát hoặc đặt lưới chiếu bí không thể đỡ.',
        'Cách thực hiện: Khi thấy Vua đối thủ đang ở sát biên hoặc bị bao vây nhưng chưa thể chiếu bí bằng chuỗi chiếu liên tục, hãy dừng lại tìm nước: (1) Cắt nốt ô chạy cuối cùng của Vua địch; (2) Đưa Hậu/Xe sát vào vị trí dọa bí nước sau; (3) Chuẩn bị một đe dọa kép mà đối thủ không thể đỡ nổi cả hai cùng lúc. Nhớ kiểm tra nước phản chiếu của địch vì nước thầm lặng không ép buộc bằng chiếu!',
        'Sai lầm hay gặp: Cứ thấy chiếu là chiếu ("patzer sees a check, gives a check"), vô tình đẩy Vua đối thủ chạy sang vùng an toàn thay vì bình tĩnh đóng lưới.',
        'Mẹo nhớ: "Hết chiếu chưa phải hết đòn — kiểm tra nước thầm lặng khóa ô thoát và tạo dọa bí bất khả kháng".',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Vua đối thủ bị dồn sát góc nhưng mọi nước chiếu trực tiếp đều không bí. Bạn nên thử tìm kiểu nước nào?',
          options: [
            'Lùi hết quân về phòng thủ',
            'Đổi sạch tốt trên bàn cờ',
            'Nước đi thầm lặng khóa ô thoát hoặc đặt mối đe dọa chiếu bí không thể ngăn cản',
          ],
          correct: 2,
          explanation:
            'Nước đi thầm lặng tuy không chiếu ngay nhưng tước hết phương án phòng thủ của đối phương — cực kỳ sắc bén trong các đòn tấn công thành Vua.',
        },
        {
          type: 'blind-calc',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5',
          line: ['d5', 'exd5', 'Na5'],
          prompt: 'Sau …d5 exd5 Na5, quân Mã nào của Đen vừa đi ra biên?',
          options: ['Mã c6', 'Mã f6'],
          correct: 0,
          explanation:
            'Mã c6 nhảy sang a5 để đuổi Tượng c4 (biến chính Polerio trong Phòng thủ Hai Mã), tránh ăn bẫy Nxd5??.',
        },
        {
          type: 'tactical-puzzle',
          fen: '2b2rk1/5p2/5Bp1/7p/5Q2/6P1/5P1P/6K1 w - - 0 1',
          line: ['Qh6', 'Re8', 'Qg7#'],
          prompt: 'Nước đi thầm lặng (Quiet Move): Không có nước chiếu bí ngay. Hãy đi một nước êm ái nhưng Đen hết đường đỡ!',
          explanation:
            'Qh6!! (không chiếu, không ăn quân) nhưng phối hợp cùng Tượng f6 khóa chặt mọi ô đen quanh Vua g8. Đe dọa Qg7# hoàn toàn không thể cản phá!',
        },
      ],
    },
  ],
} satisfies UnitDefinition
