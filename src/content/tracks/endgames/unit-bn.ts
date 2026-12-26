import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'endgames-bn',
  title: 'Tượng đấu Mã & Đối vua xa',
  lessons: [
    {
      id: 'endgames-bn-lesson',
      title: 'Tượng đấu Mã & Đối vua xa',
      body: [
        'Nguyên tắc: Cuộc đấu Tượng với Mã ở tàn cuộc quyết định bởi HÌNH DÁNG CẤU TRÚC TỐT, không phải sở thích cá nhân. Tượng là vua của thế cờ MỞ có tốt ở CẢ HAI CÁNH (tầm bắn dài, có khả năng "nhường lượt" — zugzwang, và có thể khống chế sạch mọi ô nhảy của Mã ở biên!). Ngược lại, Mã vượt trội trong thế cờ KÍN, tốt dồn về MỘT CÁNH, hoặc khi tốt đối phương bị khóa cứng trên ô cùng màu Tượng của họ.',
        'Cách thực hiện: Khi cầm Tượng chống Mã, giữ tốt mở ở cả hai cánh và đặt Tượng cách Mã biên đúng 3 ô trên cùng hàng/cột để cướp sạch cả 4 ô chạy của Mã (kỹ thuật Thống trị — Domination). Ở tàn cuộc Vua–Tốt, khi hai Vua còn đứng cách xa nhau, hãy dùng ĐỐI VUA XA (giữ khoảng cách LẺ: 3 hoặc 5 ô trống giữa hai Vua trên cùng hàng/cột) để khi Vua địch tiến lên, bạn tự động chuyển về Đối Vua trực tiếp và giành quyền xâm nhập!',
        'Sai lầm hay gặp: Cầm Tượng nhưng tự đẩy tốt của mình lên ô cùng màu Tượng (tự nhốt Tượng), hoặc ở tàn cuộc Vua–Tốt cứ lao Vua lên bừa bãi mà quên đếm số ô chẵn/lẻ nên mất Đối Vua xa.',
        'Mẹo nhớ: "Tượng ưa 2 cánh mở + thống trị Mã biên; Mã ưa 1 cánh kín + tiền đồn cố định; Đối vua xa luôn giữ số ô trống LẺ (1–3–5)".',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt:
            'Cấu trúc bàn cờ tàn cuộc nào mang lại lợi thế áp đảo rõ rệt nhất cho quân Tượng so với quân Mã?',
          options: [
            'Thế cờ mở có tốt nằm rải rác ở cả cánh Vua lẫn cánh Hậu',
            'Thế cờ kín có xích tốt khóa chặt trung tâm và chỉ chơi trên một cánh',
            'Thế cờ mà toàn bộ tốt của bên cầm Tượng nằm cùng màu ô với Tượng',
          ],
          correct: 0,
          explanation:
            'Tượng quét xuyên suốt cả hai cánh chỉ trong 1 nước đi, trong khi Mã chân ngắn phải mất 3–4 nhịp mới chạy từ cánh này sang cánh kia.',
        },
        {
          type: 'tactical-puzzle',
          fen: '8/k7/8/8/5P1n/8/2BK4/8 w - - 0 1',
          line: ['Be4'],
          prompt:
            'Kỹ thuật Thống trị (Bishop Dominates Knight): Đặt Tượng đúng 1 ô để cướp sạch CẢ 4 Ô NHẢY của Mã h4!',
          explanation:
            'Be4!! (đặt Tượng cách Mã biên h4 đúng 3 ô trên cùng hàng ngang) lập tức kiểm soát cả 4 ô thoát f5, g6, g2, f3. Mã Đen chết đứng và Vua Trắng ung dung sang bắt gọn!',
        },
        {
          type: 'tactical-puzzle',
          fen: '8/2k5/8/4p3/4P3/8/8/3K4 w - - 0 1',
          line: ['Kc1'],
          prompt:
            'Đối vua xa (Distant Opposition): Vua Đen đang ở c7. Chọn ô giữ khoảng cách LẺ (5 ô trống) trên cột c để khống chế hoàn toàn đường tiến của Đen!',
          explanation:
            'Kc1! thiết lập Đối Vua xa trên cột c (5 ô trống c2–c6). Dù Vua Đen tiến sang c6, b6 hay d6, Vua Trắng luôn đáp tương ứng để chuyển về Đối Vua trực tiếp giữ thế chắc chắn.',
        },
        {
          type: 'live-stockfish',
          fen: '8/k7/8/8/5P1n/8/2BK4/8 w - - 0 1',
          plies: 8,
          prompt: 'Đánh thử với máy 4 nước từ thế Tượng thống trị Mã biên để chuyển hóa thành chiến thắng.',
          explanation:
            'Chơi Be4 khóa chết Mã h4 rồi kéo Vua tới săn Mã và đẩy tốt f4 lên phong cấp.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
