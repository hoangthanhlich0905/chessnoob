import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'positional-outpost',
  title: 'Tiền đồn và hàng bảy',
  lessons: [
    {
      id: 'positional-outpost-lesson',
      title: 'Tiền đồn và hàng bảy',
      body: [
        "Nguyên tắc: Hai \"vị trí vàng\" định đoạt phần lớn trung cuộc 2000+ là TIỀN ĐỒN (Outpost) cho Mã và HÀNG 7 (7th Rank) cho Xe. Một quân Mã đứng ở tiền đồn hàng 5/6 được tốt bảo vệ có sức mạnh không kém gì một quân Xe!",
        "Cách thực hiện: Tiền đồn bền vững là ô ở phần sân địch (thường hàng 5 hoặc 6) được tốt MÌNH bảo vệ và KHÔNG CÒN TỐT ĐỊCH nào ở cột bên cạnh có thể đẩy lên đuổi đi (ví dụ ô d5 khi Đen đã mất tốt c và e). Với Xe: hãy giành cột mở trước rồi cắm thẳng Xe xuống hàng 7 (hàng 2 nếu cầm Đen) để cùng lúc càn quét dãy tốt gốc và nhốt Vua địch ở hàng đáy!",
        "Sai lầm hay gặp: Đặt Mã lên một ô trung tâm tưởng là tiền đồn nhưng lập tức bị tốt đối phương đẩy lên đuổi về mất 2 nhịp, hoặc giữ Xe thụ động ở hàng 1 thay vì tranh cột mở tiến xuống hàng 7.",
        "Mẹo nhớ: \"Tiền đồn = Được tốt mình giữ + Không tốt địch đuổi nổi; Xe cột mở → cắm thẳng hàng 7!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Đâu là đặc điểm của tiền đồn bền vững?',
          options: [
            'Mã ở góc',
            'Ô bị hai tốt địch đánh',
            'Tốt đối phương không đuổi được mã',
          ],
          correct: 2,
          explanation:
            'Đặt mã vào ô được tốt mình giữ và tốt đối thủ không thể đuổi. Dùng cột mở đưa xe đến hàng bảy tấn công nhiều tốt cùng lúc.',
        },
        {
          type: 'compare-moves',
          fen: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Bg7 Nc3 d6',
          arrows: ['Nd5', 'Ncb5', 'h3'],
          prompt: 'Đưa mã c3 tới ô được cả hai tốt giữ.',
          explanation: 'Hai tốt c4 và e4 cùng kiểm soát d5.',
          options: ['Nd5', 'Ncb5', 'h3'],
          correct: 0,
        },
        {
          type: 'board-spotter',
          fen: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Bg7 Nc3 d6',
          prompt: 'Tìm ô cả c4 và e4 đang giữ.',
          targets: ['d5'],
          explanation: 'Hai tốt c4 và e4 cùng kiểm soát d5.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
