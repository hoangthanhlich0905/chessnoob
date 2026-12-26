import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'tactics-intuition',
  title: 'Có đòn hay không?',
  lessons: [
    {
      id: 'tactics-intuition-lesson',
      title: 'Có đòn hay không?',
      body: [
        'Nguyên tắc: Khi giải bài tập puzzle, bạn BIẾT CHẮC có đòn nên cứ thế thí quân. Nhưng trong ván đấu thật, phần lớn thế cờ KHÔNG có đòn thí — thí bừa khi đối thủ còn quân phòng thủ ẩn sẽ khiến bạn tự thua ngay lập tức.',
        'Cách thực hiện: Trước khi thí quân vào h7, f7 hay hàng đáy, luôn chạy 2 bước kiểm chứng nhanh: (1) Đếm quân phòng thủ quanh Vua địch (như Mã f6 hoặc Tượng canh hàng đáy); (2) Tính phương án đối thủ từ chối hoặc ăn lại bằng quân bất ngờ. Nếu không thấy thắng rõ ràng, giữ quân lại và cải thiện vị trí.',
        'Sai lầm hay gặp: Yêu một ý tưởng thí quân đẹp mắt ("Món quà Hy Lạp Bxh7+") rồi nhắm mắt thí dù Mã f6 của Đen vẫn đang ngồi chễm chệ canh ô h7 và g5.',
        'Mẹo nhớ: Trực giác gợi ý đòn thí — nhưng TÍNH TOÁN mới là thứ cấp phép cho phép thí.',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Một đòn thí chỉ thắng nếu đối thủ ngoan ngoãn ăn quân thí. Trước khi đi, bạn bắt buộc phải tính thêm điều gì?',
          options: [
            'Mọi phương án từ chối hoặc phản đòn của đối thủ',
            'Chỉ tính nhánh Vua ăn quân thí',
            'Chỉ đếm điểm quân trước lúc thí',
          ],
          correct: 0,
          explanation:
            'Đối thủ không có nghĩa vụ ăn quân thí. Đòn thí chỉ hợp lệ khi thắng trước cả phương án ăn lẫn mọi phương án từ chối.',
        },
        {
          type: 'real-intuition',
          fen: 'r2q1rk1/pbpn1ppp/1p2p3/3pP3/1b1P4/3B1N2/PPP2PPP/R1BQ1RK1 w - - 0 10',
          candidateSan: 'Bxh7+',
          line: ['Kxh7', 'Ng5+'],
          prompt: 'Đòn thí Bxh7+ (Món quà Hy Lạp) ở thế này có thực sự hiệu quả không?',
          explanation:
            'Có! Đen không còn Mã f6 bảo vệ h7/g5 và tốt e5 đã khóa chặt đường về của quân Đen. Sau Kxh7 Ng5+, Trắng có Qh5 tiếp ứng đánh sập thành Vua.',
          options: ['Có', 'Không'],
          correct: 0,
        },
        {
          type: 'real-intuition',
          fen: 'r2q1rk1/pbpnbppp/1p2pn2/3p4/3P4/2NBPN2/PPP2PPP/R1BQ1RK1 w - - 0 10',
          candidateSan: 'Bxh7+',
          line: ['Nxh7'],
          prompt: 'Đòn thí Bxh7+ ở thế này có hiệu quả không?',
          explanation:
            'Không! Mã f6 của Đen vẫn đang bảo vệ cả h7 lẫn g5 (và Tượng e7 cũng canh g5). Sau Nxh7, Trắng mất trắng một quân Tượng mà không có đòn nối.',
          options: ['Có', 'Không'],
          correct: 1,
        },
        {
          type: 'real-intuition',
          fen: '2r3k1/4qppp/8/8/8/2Q4P/5PP1/2R3K1 w - - 0 1',
          candidateSan: 'Qxc8+',
          line: ['Qf8', 'Qxf8+'],
          prompt: 'Qxc8+ có phải đòn ăn Xe thắng quân thực sự không?',
          explanation:
            'Có! Hậu e7 không bảo vệ c8, và Trắng đã có ô thoát h3 nên không sợ bí hàng đáy. Qxc8+ buộc Qf8 rồi Qxf8+ Kxf8, Trắng lời trọn một Xe.',
          options: ['Có', 'Không'],
          correct: 0,
        },
        {
          type: 'real-intuition',
          fen: '2r3k1/5ppp/8/5b2/8/7P/5PP1/2R3K1 w - - 0 1',
          candidateSan: 'Rxc8+',
          line: ['Bxc8'],
          prompt: 'Rxc8+ có chiếu bí hàng đáy hay thắng chất được không?',
          explanation:
            'Không! Tượng f5 của Đen đang lặng lẽ canh đường chéo h3–c8. Rxc8+?? bị Bxc8 ăn mất không cả Xe.',
          options: ['Có', 'Không'],
          correct: 1,
        },
      ],
    },
  ],
} satisfies UnitDefinition
