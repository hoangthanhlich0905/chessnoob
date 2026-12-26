import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'pawn-structures-carlsbad',
  title: 'Carlsbad và đòn thiểu số',
  lessons: [
    {
      id: 'pawn-structures-carlsbad-lesson',
      title: 'Carlsbad và đòn thiểu số',
      body: [
        "Nguyên tắc: Cấu trúc Carlsbad (thường gặp từ Gambit Hậu đổi tốt: Trắng có cột e nửa mở và tốt a2–b2–c3–d4 đấu với Đen có tốt a7–b7–c6–d5–e6) dạy cho bạn một trong những vũ khí chiến lược sắc bén nhất cờ vua: TẤN CÔNG THIỂU SỐ (Minority Attack).",
        "Cách thực hiện: Trắng dùng 2 tốt cánh hậu (a–b) xông lên bẻ gãy 3 tốt Đen bằng kế hoạch chuẩn mực: Rb1 → b4 → b5 → bxc6! Dù Đen ăn lại bằng tốt b7 (tạo ra tốt yếu c6 lạc hậu trên cột c mở cho Xe Trắng công phá) hay ăn ...bxc6 rồi chịu điểm yếu trên cột c, Trắng đều giành mục tiêu tấn công lâu dài. Ngược lại, Đen phản công bằng cách chiếm ô e4 (Ne4) và đẩy bão quân sang cánh Vua!",
        "Sai lầm hay gặp: Cầm Trắng đánh Carlsbad nhưng không biết dùng b4–b5 nên đánh loanh quanh mất phương hướng; hoặc cầm Đen thủ thụ động cánh hậu mà quên phản công cánh Vua.",
        "Mẹo nhớ: \"Carlsbad: Trắng dùng 2 tốt (a–b) đánh sập 3 tốt Đen bằng b4–b5–bxc6 tạo mục tiêu c6; Đen phản công cánh Vua!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-spotter',
          fen: 'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5',
          prompt:
            'Chạm ô đẩy tốt b hai bước. Đòn b4–b5 thường muốn tạo điểm yếu nào?',
          targets: ['b4'],
          explanation:
            'Dùng hai tốt biên bẻ ba tốt bên kia. Sau b4 và b5, đổi ở c6 để tạo mục tiêu cho xe trên cột c.',
          skeleton: true,
          options: ['Vua e1', 'Tốt h2', 'Tốt c6'],
          correct: 2,
        },
        {
          type: 'board-spotter',
          fen: 'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5',
          prompt: 'Chạm ô đẩy tốt b hai bước.',
          targets: ['b4'],
          explanation:
            'Dùng hai tốt biên bẻ ba tốt bên kia. Sau b4 và b5, đổi ở c6 để tạo mục tiêu cho xe trên cột c.',
          skeleton: false,
        },
        {
          type: 'tactical-puzzle',
          line: ['b4'],
          fen: '6k1/pp3ppp/2p5/3p4/3P4/4P3/PP3PPP/2R3K1 w - - 0 1',
          prompt: 'Bắt đầu tấn công thiểu số. Đưa tốt b lên hàng tư.',
          explanation:
            'Mục tiêu là b5. Sau khi đổi ở c6, xe c1 có thể tạo áp lực trên cột c.',
        },
        {
          type: 'tactical-puzzle',
          line: ['bxc6', 'bxc6', 'Rxc6'],
          fen: '6k1/pp3ppp/2p5/1P1p4/3P4/4P3/P4PPP/2R3K1 w - - 0 1',
          prompt: 'Đổi ở c6 rồi dùng xe khai thác tốt không được bảo vệ.',
          explanation:
            'Khi tốt b7 bị kéo sang c6, xe c1 có đường thẳng tới đó. Trong thực chiến, Đen thường bố trí quân giữ c6 trước.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
