import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'mental-os-safety',
  title: 'Ba nhịp trước khi đi',
  lessons: [
    {
      id: 'mental-os-safety-lesson',
      title: 'Ba nhịp trước khi đi',
      body: [
        'Nguyên tắc: Ở mức 1200–1800, hơn 60% ván thua không đến từ chiến lược kém mà từ một khoảnh khắc "đi tay nhanh hơn não". Quy trình Ba nhịp (Blunder Check) khóa chặt hầu hết lỗi biếu quân một nước.',
        'Cách thực hiện: Trước khi nhấp chuột, dừng đúng 3 giây và tự kiểm 3 câu: (1) Ô cũ quân mình sắp rời đi đang bảo vệ quân/ô trọng yếu nào? (2) Ô mới nó đáp xuống có bị quân tầm xa của địch canh sẵn không? (3) Đối thủ có nước chiếu, ăn quân, hoặc dọa bí ngay sau nước này không?',
        'Sai lầm hay gặp: Mải mê tính đòn tấn công đẹp mắt của mình rồi quên kiểm tra một nước phản chiếu đơn giản (như bí hàng đáy hoặc mất Hậu trên cột mở) của đối thủ.',
        'Mẹo nhớ: "Nhìn ô cũ — Soi ô mới — Quét chiếu/ăn/dọa của địch". Làm đủ 3 nhịp, Elo tự nhảy vọt.',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Sau khi đã chọn xong nước đi ứng viên, bước kiểm tra an toàn cuối cùng trước khi đặt tay là gì?',
          options: [
            'Xem lại giá trị quân đắt nhất của mình',
            'Quét nước chiếu, bắt quân và đe dọa mạnh nhất của đối thủ trong hình cờ mới',
            'Đếm lại thời gian đã dùng ở khai cuộc',
          ],
          correct: 1,
          explanation:
            'Bất kỳ nước đi nào cũng thay đổi mạng lưới phòng thủ trên bàn cờ. Luôn hình dung thế cờ SAU nước đi và kiểm tra phản đòn mạnh nhất của đối phương.',
        },
        {
          type: 'blunder-timer',
          seconds: 8,
          fen: 'e4 e5 Nf3 Nc6',
          candidateSan: 'Nxe5',
          line: ['Nxe5'],
          prompt: 'Nxe5 có làm mất quân hoặc bị chiếu bí ngay?',
          explanation: 'Mã c6 đang bảo vệ tốt e5 — Nxe5?? mất không quân Mã.',
          options: ['An toàn', 'Sai lầm'],
          correct: 1,
        },
        {
          type: 'tactical-puzzle',
          fen: 'r1b1k2r/ppp2ppp/2n5/2b1q3/2B5/2N5/PPP2PPP/R1BQ1RK1 w kq - 0 8',
          line: ['Re1'],
          prompt: 'Đen quên kiểm tra an toàn Vua khi đưa Hậu ra e5 trên cột mở. Trừng phạt ngay!',
          explanation:
            'Re1 ghim thẳng Hậu e5 vào Vua e8 chưa nhập thành. Đen không còn cách cứu Hậu mà không mất nặng.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
