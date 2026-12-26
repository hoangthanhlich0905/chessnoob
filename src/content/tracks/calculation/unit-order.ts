import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'calculation-order',
  title: 'Đảo thứ tự nước đi',
  lessons: [
    {
      id: 'calculation-order-lesson',
      title: 'Đảo thứ tự nước đi',
      body: [
        'Nguyên tắc: Trong cờ vua, cùng hai nước đi A và B nhưng thứ tự A → B có thể THẮNG NGAY, trong khi B → A lại HÒA hoặc THUA! Khả năng đảo thứ tự nước đi (Move Order) là thứ phân biệt rõ rệt giữa 1600 và 2000+.',
        'Cách thực hiện: Khi thấy một đòn phối hợp "thiếu đúng một nhịp" vì đối thủ kịp phòng thủ ở nước 2, đừng vội bỏ ý tưởng đó. Hãy thử ĐẢO NGƯỢC THỨ TỰ: đi nước B trước nước A, hoặc chèn một nước chiếu làm thay đổi vị trí quân phòng thủ của địch rồi mới thực hiện đòn chính.',
        'Sai lầm hay gặp: Bỏ cuộc ngay khi thấy thứ tự đầu tiên bị đối thủ hóa giải, mà quên thử đảo thứ tự hai nước tấn công của chính mình.',
        'Mẹo nhớ: "Đòn hay mà hụt một nhịp? Đừng vội bỏ — hãy thử đảo A ↔ B!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Tại sao đảo thứ tự bằng cách tung nước chiếu trước khi ăn đổi thường tạo ra bước ngoặt quyết định?',
          options: [
            'Để không cần phải tính tiếp',
            'Vì chiếu lúc nào cũng thắng',
            'Vì nước chiếu ép quân phòng thủ của đối thủ bị kéo lệch hoặc mất nhịp ứng cứu mục tiêu chính',
          ],
          correct: 2,
          explanation:
            'Một nước chiếu đi trước có thể buộc quân phòng thủ phải rời vị trí trọng yếu hoặc ép Vua vào vị trí bất lợi, khiến nước thứ 2 trở nên không thể chống đỡ.',
        },
        {
          type: 'blind-calc',
          fen: 'f3',
          line: ['e5', 'g4', 'Qh4#'],
          prompt: 'Sau …e5 g4, Hậu Đen chiếu bí ở ô nào?',
          options: ['h4', 'g5'],
          correct: 0,
          explanation:
            'Đường chéo h4–e1 đã mở hoàn toàn do tốt f3 và g4 rời vị trí — Hậu đáp xuống h4 chiếu bí ngay lập tức.',
        },
        {
          type: 'tactical-puzzle',
          fen: '4r1k1/3q1pp1/7p/7Q/2B5/7P/5PP1/4R1K1 w - - 0 1',
          line: ['Qxf7+', 'Qxf7', 'Rxe8+', 'Kh7', 'Bxf7'],
          prompt: 'Đảo thứ tự quyết định: Nếu 1. Rxe8+?? thì Qxe8 giữ cả f7! Hãy đảo thứ tự để lời trọn một Xe!',
          explanation:
            'Nếu 1. Rxe8+?? Qxe8 thì Hậu Đen phòng thủ luôn f7. Đảo thứ tự chơi 1. Qxf7+! trước: nếu Qxf7 thì Rxe8+ Kh7 Bxf7 lời trọn một Xe; nếu Kh8 thì Rxe8+ Qxe8 Qxe8+ thắng Hậu!',
        },
      ],
    },
  ],
} satisfies UnitDefinition
