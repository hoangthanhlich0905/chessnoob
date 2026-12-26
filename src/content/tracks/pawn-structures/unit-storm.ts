import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'pawn-structures-storm',
  title: 'Bão tốt trước thành vua',
  lessons: [
    {
      id: 'pawn-structures-storm-lesson',
      title: 'Bão tốt trước thành vua',
      body: [
        "Nguyên tắc: Bão tốt trước thành Vua (Pawn Storm) không nhằm mục đích ăn tốt — mục tiêu tối thượng là ĐỔI TỐT ĐỂ MỞ CỘT DỌC (cột g, cột h) cho Xe và Hậu xông thẳng vào Vua địch chiếu bí!",
        "Cách thực hiện: Khi hai Vua đứng khác cánh, hãy phóng các tốt cánh đối diện lên nhanh nhất có thể (h4–h5, g4–g5), ưu tiên húc thẳng vào \"điểm móc tốt\" mà địch đã đẩy lên (g6/h6) và sẵn sàng thí tốt phá vỡ vỏ bọc. Luôn giữ trung tâm khóa kín hoặc được kiểm soát chắc để địch không kịp chọc thủng trục giữa phản công.",
        "Sai lầm hay gặp: Đẩy bão tốt khi trung tâm vẫn mở toang (dính phản đòn trung tâm vỡ trận), hoặc ngại thí 1 tốt nên đẩy tốt vượt qua làm KHÓA KÍN mất cánh Vua (tự đóng cửa không cho Xe mình vào!).",
        "Mẹo nhớ: \"Bão tốt để MỞ CỘT chứ không để đóng kín — sẵn sàng thí tốt phá vỏ bọc Vua địch!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-spotter',
          fen: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 O-O-O',
          prompt:
            'Chọn ô đẩy tốt h hai bước. Mục tiêu chính của bão tốt là gì?',
          targets: ['h4'],
          explanation:
            'Khi hai vua khác cánh, đẩy tốt để đổi mở cột chứ không nhất thiết ăn quân. Giữ trung tâm đủ chắc để vua mình không bị phản đòn.',
          skeleton: true,
          options: [
            'Mở đường cho xe và hậu',
            'Phong cấp bằng mọi giá',
            'Đưa vua ra cột mở',
          ],
          correct: 0,
        },
        {
          type: 'board-spotter',
          fen: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 O-O-O',
          prompt: 'Chọn ô đẩy tốt h hai bước.',
          targets: ['h4'],
          explanation:
            'Khi hai vua khác cánh, đẩy tốt để đổi mở cột chứ không nhất thiết ăn quân. Giữ trung tâm đủ chắc để vua mình không bị phản đòn.',
          skeleton: false,
        },
        {
          type: 'tactical-puzzle',
          line: ['h4'],
          fen: 'r4rk1/ppp2ppp/8/8/8/8/PPP2PPP/2KR3R w - - 0 1',
          prompt: 'Hai vua khác cánh. Đẩy tốt h hai ô về phía vua Đen.',
          explanation:
            'Vua Trắng ở c1 nên mở cột h sẽ giúp xe h1 hướng về khu vực vua Đen.',
        },
        {
          type: 'tactical-puzzle',
          line: ['h3', 'gxh3', 'Rxh3'],
          fen: '2kr3r/ppp2ppp/8/8/6p1/8/PPP2P1P/2KR3R w - - 0 1',
          prompt: 'Mời đối thủ đổi tốt g4 để mở cột h cho xe. Bắt lại bằng xe.',
          explanation:
            'Khi tốt hai bên rời cột h, xe có thể đi thẳng tới hàng ba.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
