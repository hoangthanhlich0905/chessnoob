import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'opening-principles-transpose',
  title: 'Chuyển thứ tự nước đi',
  lessons: [
    {
      id: 'opening-principles-transpose-lesson',
      title: 'Chuyển thứ tự nước đi',
      body: [
        "Nguyên tắc: Chuyển vị (Transposition) xảy ra khi hai thứ tự nước đi khác nhau dẫn về CÙNG MỘT hình cờ. Hiểu chuyển vị giúp bạn tránh được các biến khó chịu của đối thủ và lái ván cờ về lãnh địa quen thuộc của mình.",
        "Cách thực hiện: Trước khi áp dụng một kế hoạch quen thuộc vào hình cờ \"trông rất giống sách\", luôn kiểm tra nhanh 4 điểm khác biệt ẩn: (1) Đến lượt bên nào đi? (2) Cả hai bên còn nguyên quyền nhập thành không? (3) Có quyền bắt tốt qua đường (en passant) không? (4) Có quân nào đứng lệch đúng 1 ô làm thay đổi chiến thuật (ví dụ h6 hay a6)?",
        "Sai lầm hay gặp: Đi nước \"theo sách\" một cách máy móc mà quên mất đối thủ đã đi thêm một nước phòng ngừa (như ...h6 hoặc ...a6), khiến bẫy khai cuộc quen thuộc biến thành pha biếu quân.",
        "Mẹo nhớ: \"Hình cờ giống 95% vẫn có thể khác 100% về chiến thuật — luôn kiểm tra lượt đi, quyền nhập thành và các nước tốt biên!\"",
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt:
            'Cùng vị trí quân nhưng một vua từng di chuyển. Điều gì đã đổi?',
          options: ['Quyền nhập thành', 'Giá trị quân mã', 'Màu ô của tượng'],
          correct: 0,
          explanation:
            'Hai đường khác nhau có thể về cùng thế. So vị trí, lượt đi, quyền nhập thành và quyền bắt tốt qua đường trước khi dùng kế hoạch quen.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'Nf3 Nc6 e4 e5',
          line: ['Bc4'],
          prompt: 'Đưa ván đấu về khai cuộc Ý bằng tượng.',
          explanation:
            'Hai đường khác nhau có thể về cùng thế. So vị trí, lượt đi, quyền nhập thành và quyền bắt tốt qua đường trước khi dùng kế hoạch quen.',
        },
        {
          type: 'board-spotter',
          fen: 'Nf3 Nc6 e4 e5',
          prompt: 'Đâu là điểm yếu cạnh vua Đen ở hàng bảy?',
          targets: ['f7'],
          explanation:
            'Hai đường khác nhau có thể về cùng thế. So vị trí, lượt đi, quyền nhập thành và quyền bắt tốt qua đường trước khi dùng kế hoạch quen.',
          skeleton: false,
        },
      ],
    },
  ],
} satisfies UnitDefinition
