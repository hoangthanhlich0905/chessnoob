import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'pawn-structures-islands',
  title: 'Đảo tốt và tốt yếu',
  lessons: [
    {
      id: 'pawn-structures-islands-lesson',
      title: 'Đảo tốt và tốt yếu',
      body: 'Mỗi nhóm cột liền nhau có tốt cùng màu là một đảo. Tốt cô lập không được tốt bên cạnh bảo vệ nên đôi khi phải dùng quân lớn canh giữ.',
      activities: [
        {
          type: 'board-spotter',
          fen: '4k3/8/8/8/7P/1P6/P2P4/4K3 w - - 0 1',
          prompt:
            'Chạm tốt cô lập trên cột d. Tốt trắng ở a2, b3, d4 và h2 tạo mấy đảo?',
          targets: ['d2'],
          explanation:
            'Mỗi nhóm cột liền nhau có tốt cùng màu là một đảo. Tốt cô lập không được tốt bên cạnh bảo vệ nên đôi khi phải dùng quân lớn canh giữ.',
          skeleton: true,
          options: ['Hai', 'Bốn', 'Ba'],
          correct: 2,
        },
        {
          type: 'board-spotter',
          fen: '4k3/8/8/8/7P/1P6/P2P4/4K3 w - - 0 1',
          prompt: 'Chạm tốt cô lập trên cột d.',
          targets: ['d2'],
          explanation:
            'Mỗi nhóm cột liền nhau có tốt cùng màu là một đảo. Tốt cô lập không được tốt bên cạnh bảo vệ nên đôi khi phải dùng quân lớn canh giữ.',
          skeleton: false,
        },
        {
          type: 'board-spotter',
          targets: ['d4'],
          fen: '6k1/pp3ppp/2p5/8/3P4/8/PP3PPP/3R2K1 b - - 0 1',
          prompt: 'Chạm tốt trắng không có bạn ở hai cột bên cạnh.',
          explanation: 'Cả cột c và e đều trống nên tốt d4 phải dựa vào xe.',
        },
        {
          type: 'tactical-puzzle',
          line: ['Rd1'],
          fen: '3r2k1/pp3ppp/8/8/3P4/8/PP3PPP/5RK1 w - - 0 1',
          prompt:
            'Tốt cô lập đang bị xe nhắm tới. Đưa xe trắng ra sau tốt để bảo vệ.',
          explanation:
            'Xe d1 giữ d4 từ xa. Nếu tốt tiến, xe cũng có thêm khoảng hoạt động.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
