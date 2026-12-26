import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'positional-outpost',
  title: 'Tiền đồn và hàng bảy',
  lessons: [
    {
      id: 'positional-outpost-lesson',
      title: 'Tiền đồn và hàng bảy',
      body: 'Đặt mã vào ô được tốt mình giữ và tốt đối thủ không thể đuổi. Dùng cột mở đưa xe đến hàng bảy tấn công nhiều tốt cùng lúc.',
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
