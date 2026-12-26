import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'positional-exchange-sac',
  title: 'Thí chất thế trận & Cặp Tượng chủ động',
  lessons: [
    {
      id: 'positional-exchange-sac-lesson',
      title: 'Thí chất thế trận & Cặp Tượng chủ động',
      body: [
        'Nguyên tắc: Ở mức 1500, người chơi giữ Xe như giữ mạng vì "Xe 5 điểm > Tượng/Mã 3 điểm". Nhưng ở mức 2000+, Thí chất thế trận (Positional Exchange Sacrifice — thương hiệu của Tigran Petrosian và Garry Kasparov) và kiểm soát Cặp Tượng (Bishop Pair) là hai công cụ chiến lược tối thượng giúp nghiền nát những thế cờ bế tắc.',
        'Cách thực hiện: Bạn có đủ cơ sở thí Xe lấy Tượng/Mã khi đạt ít nhất 2 trong 4 điều kiện sau: (1) Phá tan lá chắn Vua đối phương hoặc loại bỏ quân phòng thủ chủ chốt (như Rxf6! gxf6); (2) Chiếm trọn quyền thống trị một hệ màu ô (ô đen/ô trắng) cùng một tiền đồn bất khả xâm phạm; (3) Xe của đối phương KHÔNG CÓ CỘT MỞ để hoạt động; (4) Đổi lấy 1–2 tốt kèm cặp Tượng cắt nát toàn bàn cờ. Với Cặp Tượng, quy tắc vàng là: mở trung tâm bằng đòn phá tốt để hai Tượng bắn xuyên hai cánh!',
        'Sai lầm hay gặp: Thí chất khi đối thủ vẫn còn nhiều cột mở cho hai Xe xâm nhập hàng 7, hoặc cầm Cặp Tượng mà để đối thủ đóng kín trung tâm rồi tự đổi mất một Tượng không có lý do.',
        'Mẹo nhớ: "Xe chỉ mạnh khi có cột mở — nếu Xe địch bị nhốt còn ta nắm màu ô, cặp Tượng hoặc thành Vua địch vỡ nát, hãy tự tin thí chất!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt:
            'Điều kiện chiến lược QUAN TRỌNG NHẤT giúp một pha Thí chất thế trận (đổi Xe lấy Tượng hoặc Mã) mang lại ưu thế lâu dài là gì?',
          options: [
            'Xe đối thủ không có cột mở để phát huy sức mạnh, trong khi bạn giành trọn hệ màu ô, tiền đồn vững hoặc phá vỡ thành Vua địch',
            'Bạn đang kém thời gian nên muốn đổi bớt quân cho đỡ phải nghĩ',
            'Chỉ cần đổi Xe lấy Mã ở nước thứ 10 là lúc nào cũng tốt',
          ],
          correct: 0,
          explanation:
            'Sức mạnh của Xe phụ thuộc vào cột mở và hàng 7. Khi bạn loại bỏ quân phòng thủ trọng yếu hoặc khóa sạch cột mở, một quân nhẹ + hệ màu ô / cặp Tượng hoàn toàn có thể áp đảo quân Xe.',
        },
        {
          type: 'compare-moves',
          fen: 'r4rk1/ppqb1ppp/2n1pn2/3p4/3P4/2PB1R2/PP1N1PPP/R1BQ2K1 w - - 0 12',
          arrows: ['Rxf6', 'Qe2', 'Nf1'],
          prompt: 'Mã f6 là quân duy nhất bảo vệ cánh Vua Đen, còn Tượng d3 + Hậu d1 + Cặp Tượng Trắng đang chĩa thẳng sang cánh Vua. Chọn đòn chiến lược mạnh nhất!',
          explanation:
            'Rxf6!! là pha thí chất kinh điển phá nát thành Vua Đen: sau gxf6 Qh5, Đen vỡ sạch cấu trúc cánh Vua, bị yếu toàn bộ ô đen và dính đòn công chí mạng dù hơn chất.',
          options: ['Rxf6', 'Qe2', 'Nf1'],
          correct: 0,
        },
        {
          type: 'board-spotter',
          fen: 'r4rk1/ppqb1ppp/2n1pn2/3p4/3P4/2PB1R2/PP1N1PPP/R1BQ2K1 w - - 0 12',
          prompt: 'Chạm vào quân phòng thủ then chốt duy nhất của thành Vua Đen mà Xe f3 sẵn sàng thí chất để loại bỏ.',
          targets: ['f6'],
          explanation:
            'Mã f6 bảo vệ cả ô h7 lẫn ô g4/h5. Loại bỏ nó bằng Rxf6! kéo tốt g7 lệch cột, mở toang đường cho Hậu và Cặp Tượng Trắng tràn vào.',
        },
        {
          type: 'tactical-puzzle',
          fen: 'r4rk1/ppqb1ppp/2n1pn2/3p4/3P4/2PB1R2/PP1N1PPP/R1BQ2K1 w - - 0 12',
          line: ['Rxf6', 'gxf6', 'Qh5'],
          prompt: 'Thực hành Thí chất phá thành Vua: Loại bỏ Mã f6 và lập tức đưa Hậu tràn vào cánh Vua tan vỡ!',
          explanation:
            'Rxf6! gxf6 Qh5! đe dọa Qxh7# và mở màn cho Cặp Tượng (Bd3 + Bc1–h6) nghiền nát hệ ô đen quanh Vua Đen.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
