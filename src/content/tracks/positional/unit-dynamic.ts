import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'positional-dynamic',
  title: 'Ưu thế động và tĩnh',
  lessons: [
    {
      id: 'positional-dynamic-lesson',
      title: 'Ưu thế động và tĩnh',
      body: [
        "Nguyên tắc: Mọi ưu thế trên bàn cờ chia làm hai loại: Ưu thế ĐỘNG (Dynamic: phát triển nhanh, quyền chủ động, đòn tấn công Vua — dễ bay hơi nếu đi chậm!) và Ưu thế TĨNH (Static: cấu trúc tốt đẹp hơn, cặp Tượng, tốt thông, tiền đồn bền vững — tồn tại lâu dài tới tận tàn cuộc!).",
        "Cách thực hiện: Nếu bạn nắm Ưu thế ĐỘNG (như dẫn trước phát triển hoặc thí tốt lấy thế công): hãy chơi KHẨN TRƯƠNG, mở đường, tạo đe dọa liên tục trước khi ưu thế biến mất. Nếu bạn nắm Ưu thế TĨNH (như đối thủ có tốt yếu chồng chéo): hãy đánh chắc chắn, dập tắt phản công của địch và kiên nhẫn chuyển về tàn cuộc. Đừng quên sự cân bằng quân: 2 quân nhẹ phối hợp thường mạnh hơn Xe + tốt ở trung cuộc!",
        "Sai lầm hay gặp: Nắm ưu thế động nhưng đánh rề rà để đối thủ kịp nhập thành giữ chặt vật chất; hoặc nắm ưu thế tĩnh nhưng lại lao vào đánh nhau hỗn loạn tự đánh mất thế cờ chắc thắng.",
        "Mẹo nhớ: \"Ưu thế ĐỘNG phải dùng NGAY kẻo nguội — Ưu thế TĨNH càng đánh chậm và đổi quân càng mạnh!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Ưu thế nào cần tận dụng sớm?',
          options: [
            'Có tốt thông xa',
            'Đối phương có tốt chồng',
            'Đi trước ba nhịp phát triển',
          ],
          correct: 2,
          explanation:
            'Hai quân nhẹ phối hợp có thể mạnh hơn xe và tốt. Ba quân nhẹ cần chỗ đứng chắc để chống hậu. Lợi thế phát triển dễ mất, còn tốt yếu thường tồn tại lâu.',
        },
        {
          type: 'compare-moves',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6',
          arrows: ['h3', 'd4', 'a3'],
          prompt:
            'Muốn đánh ngay vào tượng c5 bằng tốt ở trung tâm, chọn nước nào?',
          explanation: 'Tốt d4 tấn công cả tượng lẫn tốt e5.',
          options: ['h3', 'd4', 'a3'],
          correct: 1,
        },
        {
          type: 'board-spotter',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6',
          prompt: 'Chạm tượng đen bị tốt d4 đuổi.',
          targets: ['c5'],
          explanation: 'Tốt d4 tấn công cả tượng lẫn tốt e5.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
