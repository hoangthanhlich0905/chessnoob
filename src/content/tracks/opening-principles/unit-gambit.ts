import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'opening-principles-gambit',
  title: 'Nhận hay từ chối tốt thí',
  lessons: [
    {
      id: 'opening-principles-gambit-lesson',
      title: 'Nhận hay từ chối tốt thí',
      body: [
        "Nguyên tắc: Gambit là việc chủ động thí 1 tốt (hoặc hơn) ngay khai cuộc để đổi lấy nhịp phát triển vượt trội, cột mở và quyền tấn công sớm. Người chơi mạnh không bao giờ tham ăn mù quáng hay sợ hãi từ chối theo cảm tính.",
        "Cách thực hiện: Khi đối mặt Gambit, hãy tính kỹ 3 phương án: (1) NHẬN TỐT (Accept) nếu bạn chịu được sức ép và giữ an toàn Vua; (2) TỪ CHỐI (Decline) để giữ phát triển chắc chắn; (3) NHẬN RỒI TRẢ LẠI TỐT ĐÚNG LÚC (Give back the pawn) để hoàn tất phát triển, đổi bớt quân mạnh và triệt tiêu toàn bộ thế công của địch!",
        "Sai lầm hay gặp: Bám sống bám chết giữ bằng được 1 tốt thí ở cánh, để Hậu bị đuổi 3–4 nhịp và Vua kẹt cứng ở e8/e1 chịu đòn chiếu bí sớm.",
        "Mẹo nhớ: \"Nguyên tắc vàng chống Gambit: Nhận tốt được, nhưng sẵn sàng TRẢ LẠI TỐT để kịp nhập thành và cướp lại thế chủ động!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt: 'Ăn thêm tốt khiến hậu bị đuổi ba nhịp. Nên cân nhắc gì?',
          options: [
            'Đưa cả xe đi giữ tốt',
            'Trả tốt để phát triển',
            'Đổi vua lấy nhịp',
          ],
          correct: 1,
          explanation:
            'Tính số nhịp phải dùng để giữ tốt. Nếu hậu có thể bị nhốt hoặc vua kẹt giữa, trả tốt để kịp phát triển.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4',
          line: ['Bxb4'],
          prompt: 'Nhận tốt thí bằng tượng.',
          explanation:
            'Tính số nhịp phải dùng để giữ tốt. Nếu hậu có thể bị nhốt hoặc vua kẹt giữa, trả tốt để kịp phát triển.',
        },
        {
          type: 'board-spotter',
          fen: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4',
          prompt: 'Tốt nào vừa tấn công tượng?',
          targets: ['b4'],
          explanation:
            'Tính số nhịp phải dùng để giữ tốt. Nếu hậu có thể bị nhốt hoặc vua kẹt giữa, trả tốt để kịp phát triển.',
          skeleton: false,
        },
      ],
    },
  ],
} satisfies UnitDefinition
