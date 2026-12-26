import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'mental-os-signals',
  title: 'Bảy dấu hiệu chiến thuật',
  lessons: [
    {
      id: 'mental-os-signals-lesson',
      title: 'Bảy dấu hiệu chiến thuật',
      body: [
        'Nguyên tắc: Chiến thuật không rơi từ trên trời xuống — nó chỉ xuất hiện khi bàn cờ phát ra "tín hiệu đỏ". Bậc 2000+ không phải lúc nào cũng tính sâu hơn bạn; họ chỉ giỏi nhận ra dấu hiệu chiến thuật để biết ĐÚNG LÚC NÀO cần dừng lại tính sâu.',
        'Cách thực hiện: Ghi nhớ 7 dấu hiệu báo động: (1) Quân đứng lỏng không có bảo vệ (LPDO — Loose Pieces Drop Off); (2) Vua/Hậu/Xe đứng thẳng hàng hoặc cùng đường chéo; (3) Quân quá tải gánh 2 nhiệm vụ; (4) Hàng đáy yếu không có ô thoát cho Vua; (5) Điểm f7/f2 hoặc h7/h2 yếu; (6) Quân bị kẹt ít ô chạy; (7) Tốt sắp phong cấp. Thấy từ 2 dấu hiệu trở lên → dừng ngay lại quét CCT!',
        'Sai lầm hay gặp: Đi lướt qua thế cờ có 2–3 dấu hiệu đỏ (như hàng đáy yếu + quân quá tải) bằng một nước phát triển vô hại, bỏ lỡ đòn thắng ngay lập tức.',
        'Mẹo nhớ: "Quân lỏng — Thẳng hàng — Quá tải — Hàng đáy yếu — Vua hở". Thấy 2 tín hiệu cùng lúc là chắc chắn có đòn!',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt:
            'Một quân Xe của đối thủ vừa phải bảo vệ Tượng vừa phải canh hàng đáy chống chiếu bí. Đó là dấu hiệu chiến thuật nào?',
          options: ['Thiếu không gian', 'Quân quá tải (Overloaded Piece)', 'Đối vua'],
          correct: 1,
          explanation:
            'Khi một quân gánh hai nhiệm vụ cùng lúc, nó không thể thực hiện cả hai trong cùng một nước — đánh vào một mục tiêu sẽ kéo sập mục tiêu kia.',
        },
        {
          type: 'blunder-timer',
          seconds: 8,
          fen: '4r1k1/5ppp/8/8/8/1b3Q2/5PPP/4R1K1 w - - 0 1',
          candidateSan: 'Qxb3',
          line: ['Rxe1#'],
          prompt: 'Qxb3 ăn Tượng lỏng có an toàn không?',
          explanation:
            'Sai lầm! Hậu f3 đang quá tải giữ ô e1. Qxb3?? bỏ mặc hàng đáy và dính ngay Rxe1#.',
          options: ['An toàn', 'Sai lầm'],
          correct: 1,
        },
        {
          type: 'board-spotter',
          fen: '4r1k1/1q3ppp/8/4b3/8/7P/5PP1/3QR1K1 w - - 0 1',
          prompt: 'Chạm vào quân Xe Đen đang bị quá tải (vừa giữ Tượng e5 vừa canh hàng đáy).',
          targets: ['e8'],
          explanation:
            'Xe e8 là điểm quá tải rõ rệt: nếu rời hàng 8 để ăn lại ở e5, Vua Đen sẽ mất sạch bảo vệ hàng đáy.',
          skeleton: false,
        },
        {
          type: 'tactical-puzzle',
          fen: '4r1k1/1q3ppp/8/4b3/8/7P/5PP1/3QR1K1 w - - 0 1',
          line: ['Rxe5', 'Rxe5', 'Qd8+'],
          prompt: 'Khai thác tín hiệu đỏ (Hàng đáy yếu + Xe e8 quá tải): Thắng ngay quân Tượng!',
          explanation:
            'Rxe5! Nếu Đen ăn lại Rxe5 thì Qd8+ Re8 Qxe8# chiếu bí hàng đáy. Đen buộc bỏ Tượng e5.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
