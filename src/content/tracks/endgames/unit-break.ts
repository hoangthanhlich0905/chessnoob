import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'endgames-break',
  title: 'Đột phá ba chọi ba',
  lessons: [
    {
      id: 'endgames-break-lesson',
      title: 'Đột phá ba chọi ba',
      body: [
        "Nguyên tắc: Khi hai dải tốt đối xứng đứng đối mặt nhau (như 3 chọi 3: Trắng a5–b5–c5 đấu Đen a7–b7–c7), nhiều người tưởng hòa cứng. Thực tế chỉ cần một đòn ĐỘT PHÁ THÍ TỐT (Pawn Breakthrough) chuẩn xác là tạo ra tốt thông chạy thẳng lên phong Hậu không ai cản nổi!",
        "Cách thực hiện: Đột phá 3 chọi 3 kinh điển: (1) Đẩy tốt GIỮA trước (b6!) để ép tốt biên địch lệch cột; (2) Nếu Đen ăn axb6 thì lập tức thí tốt biên ĐỐI DIỆN (c6!) kéo nốt tốt b7 lệch đi để tốt a5 lao thẳng lên a6–a7–a8! Ngoài ra, trong tàn cuộc Vua–Tốt, nắm vững kỹ thuật TAM GIÁC (Triangulation — đi Vua theo hình tam giác 3 bước để về lại đúng ô cũ nhưng đẩy lượt sang đối thủ) để thắng thế đối ứng ô!",
        "Sai lầm hay gặp: Đẩy tốt biên trước (a6?? hoặc c6??) khiến Đen chỉ cần đẩy chốt khóa chặt lại và mất sạch đòn đột phá.",
        "Mẹo nhớ: \"3 chọi 3: Đẩy tốt GIỮA trước (b6!) → ăn cánh nào thì thí tốt cánh ĐỐI DIỆN để tốt còn lại phóng lên phong Hậu!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt:
            'Trong thế ba tốt trắng a5 b5 c5 đối a7 b7 c7, đẩy tốt nào trước?',
          options: ['b6', 'a6', 'c6'],
          correct: 0,
          explanation:
            'Đẩy tốt giữa để dẫn tốt bên kia lệch cột, rồi thí tốt biên đối diện. Giữ nhịp dự trữ và dùng tam giác để đổi lượt khi hai vua tranh ô tương ứng.',
        },
        {
          type: 'board-spotter',
          fen: '7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1',
          prompt: 'Chạm ô đột phá đầu tiên.',
          targets: ['b6'],
          explanation:
            'Đẩy tốt giữa để dẫn tốt bên kia lệch cột, rồi thí tốt biên đối diện. Giữ nhịp dự trữ và dùng tam giác để đổi lượt khi hai vua tranh ô tương ứng.',
          skeleton: false,
        },
        {
          type: 'tactical-puzzle',
          fen: '7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1',
          line: ['b6', 'axb6', 'c6'],
          prompt: 'Tạo tốt thông bằng hai lần thí tốt.',
          explanation:
            'Đẩy tốt giữa để dẫn tốt bên kia lệch cột, rồi thí tốt biên đối diện. Giữ nhịp dự trữ và dùng tam giác để đổi lượt khi hai vua tranh ô tương ứng.',
        },
        {
          type: 'tactical-puzzle',
          line: ['c6', 'bxc6', 'a6'],
          fen: '7k/1pp5/1p6/P1P5/8/8/8/7K w - - 0 1',
          prompt:
            'Tốt a7 vừa bắt sang b6. Dẫn tốt b7 lệch về c6 rồi cho tốt còn lại chạy.',
          explanation:
            'Tốt a6 không thể bị tốt b6 bắt vì tốt Đen chỉ ăn theo hướng xuống.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
