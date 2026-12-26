import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'opening-principles-castle',
  title: 'Chọn hướng nhập thành',
  lessons: [
    {
      id: 'opening-principles-castle-lesson',
      title: 'Chọn hướng nhập thành',
      body: [
        "Nguyên tắc: Nhập thành (O-O hoặc O-O-O) là nước đi độc nhất trong cờ vua vừa giấu Vua khỏi trục trung tâm nguy hiểm, vừa lập tức kích hoạt Xe góc vào trận chiến.",
        "Cách thực hiện: Quan sát lá chắn tốt (f2–g2–h2) và cột mở trung tâm trước khi chọn cánh nhập thành. Nhập thành GẦN (O-O) nhanh và chắc hơn, phù hợp đa số ván đấu. Nhập thành XA (O-O-O) khi bạn muốn biến thế cờ thành cuộc đua tấn công bão tốt khác cánh hoặc cần đưa Xe a1 lên ngay cột d mở.",
        "Sai lầm hay gặp: Chần chừ không chịu nhập thành để tham ăn một tốt ở cánh hậu (dính đòn mở cột e vào Vua ở e1/e8), hoặc tùy tiện đẩy tốt f/g/h trước Vua đã nhập thành cùng cánh làm hở đường chéo chiếu bí.",
        "Mẹo nhớ: \"Đừng giữ Vua ở trung tâm khi cột e/d sắp mở — giữ nguyên lá chắn 3 tốt trước Vua khi nhập thành cùng cánh!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Khi hai vua cùng cánh, đẩy tốt trước vua có rủi ro gì?',
          options: [
            'Mất quyền phong cấp',
            'Mở đường vào chính vua mình',
            'Mã không thể lùi',
          ],
          correct: 1,
          explanation:
            'Quan sát lá chắn tốt và cột mở trước khi nhập thành. Khác cánh cho phép đẩy tốt tấn công mà ít làm lộ vua mình. Cùng cánh phải tính đường phản kích.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5',
          line: ['O-O'],
          prompt: 'Đưa vua Trắng về nơi an toàn.',
          explanation:
            'Quan sát lá chắn tốt và cột mở trước khi nhập thành. Khác cánh cho phép đẩy tốt tấn công mà ít làm lộ vua mình. Cùng cánh phải tính đường phản kích.',
        },
        {
          type: 'board-spotter',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5',
          prompt: 'Sau nhập thành gần, xe ở ô nào?',
          targets: ['f1'],
          explanation:
            'Quan sát lá chắn tốt và cột mở trước khi nhập thành. Khác cánh cho phép đẩy tốt tấn công mà ít làm lộ vua mình. Cùng cánh phải tính đường phản kích.',
          skeleton: false,
        },
      ],
    },
  ],
} satisfies UnitDefinition
