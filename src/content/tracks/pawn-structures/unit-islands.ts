import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'pawn-structures-islands',
  title: 'Đảo tốt và tốt yếu',
  lessons: [
    {
      id: 'pawn-structures-islands-lesson',
      title: 'Đảo tốt và tốt yếu',
      body: [
        "Nguyên tắc: Tốt là linh hồn của cờ vua (Philidor) vì TỐT KHÔNG THỂ ĐI LÙI. Mỗi nhóm tốt đứng liền cột là một \"Đảo tốt\" (Pawn Island). Càng ít đảo tốt (lý tưởng là 1–2 đảo), cấu trúc càng vững chắc vì tốt tự bảo vệ lẫn nhau; càng nhiều đảo tốt (3–4 đảo), bạn càng phải cột chân Xe/quân lớn về giữ các tốt cô lập hoặc tốt lạc hậu.",
        "Cách thực hiện: Trước mỗi pha đổi quân làm biến dạng cấu trúc tốt (như chấp nhận tốt chồng hoặc tốt cô lập), hãy đếm số đảo tốt hai bên và kiểm tra xem bạn có nhận lại được CỘT MỞ, CẶP TƯỢNG hay SỨC ÉP CHỦ ĐỘNG đủ bù đắp không. Khi đối thủ có 3–4 đảo tốt, hãy đổi Hậu về tàn cuộc để các điểm yếu đó lộ nguyên hình!",
        "Sai lầm hay gặp: Tự tạo ra tốt chồng cô lập vô nghĩa hoặc sợ tốt chồng một cách thái quá (đôi khi tốt chồng ở trung tâm lại kiểm soát thêm ô mạnh và mở cột cho Xe!).",
        "Mẹo nhớ: \"Ít đảo tốt = Tàn cuộc khỏe. Thấy đối thủ nhiều đảo tốt + tốt cô lập → đổi quân mạnh về tàn cuộc khai thác!\"",
      ].join('\n'),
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
