import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'pawn-structures-storm',
  title: 'Bão tốt trước thành vua',
  lessons: [
    {
      id: 'pawn-structures-storm-lesson',
      title: 'Bão tốt trước thành vua',
      body: 'Khi hai vua khác cánh, đẩy tốt để đổi mở cột chứ không nhất thiết ăn quân. Giữ trung tâm đủ chắc để vua mình không bị phản đòn.',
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
