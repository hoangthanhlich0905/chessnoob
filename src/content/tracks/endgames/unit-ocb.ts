import type { UnitDefinition } from '@models/track.types'
export default {
  id: 'endgames-ocb',
  title: 'Tượng khác màu & Tốt biên sai màu',
  lessons: [
    {
      id: 'endgames-ocb-lesson',
      title: 'Tượng khác màu & Tốt biên sai màu',
      body: [
        'Nguyên tắc: Tàn cuộc Tượng khác màu (Opposite-Colored Bishops) có xu hướng hòa rất mạnh — ngay cả khi hơn 1 tốt, thậm chí hơn 2 tốt liền cột, bạn vẫn thường hòa nếu đối thủ phong tỏa trên ô cùng màu Tượng của họ. Ngược lại, khi còn Trung cuộc (còn Hậu/Xe), Tượng khác màu lại ưu ái BÊN TẤN CÔNG vì Tượng tấn công đánh vào màu ô mà Tượng địch không bao giờ phòng thủ được!',
        'Cách thực hiện: Muốn THẮNG tàn cuộc Tượng khác màu thuần túy khi hơn 2 tốt, hãy giữ hai tốt thông CÁCH NHAU ÍT NHẤT 2 CỘT để kéo giãn Vua và Tượng địch sang hai cánh đối lập. Với thế Tốt biên (cột a/h) + Tượng KHÔNG cùng màu ô phong cấp (Wrong-Colored Rook Pawn), bên thủ chỉ cần chạy Vua vào góc phong cấp là hòa cứng — nên bên tấn công bắt buộc phải cắt đứt đường Vua địch vào góc trước khi đẩy tốt!',
        'Sai lầm hay gặp: Cố giữ hai tốt thông dính sát nhau (ví dụ c5 và d5) để rồi bị Vua + Tượng đối phương khóa chết cả hai tốt trên một đường chéo duy nhất, hoặc vội đẩy tốt biên a6 khi chưa chặn Vua Đen chui vào góc a8.',
        'Mẹo nhớ: "Tượng khác màu: 2 tốt cách xa mới thắng — Tốt biên sai màu: chặn Vua địch vào góc trước khi đẩy tốt!"',
      ].join('\n'),
      activities: [
        {
          type: 'board-quiz',
          prompt:
            'Trong tàn cuộc thuần Tượng khác màu (không còn Xe/Hậu), điều kiện cốt lõi nào giúp bên hơn 2 tốt thông giành chiến thắng?',
          options: [
            'Hai tốt thông đứng càng xa nhau càng tốt (cách nhau ít nhất 2 cột) để Vua và Tượng địch không thể phong tỏa cùng lúc',
            'Hai tốt thông đứng liền kề nhau để tự bảo vệ lẫn nhau',
            'Luôn đổi hết các tốt còn lại trên bàn cờ để chỉ giữ đúng 1 tốt biên',
          ],
          correct: 0,
          explanation:
            'Hai tốt liền kề dễ bị Tượng khác màu cùng Vua khóa chết trên cùng một đường chéo. Khi hai tốt thông cách nhau ít nhất 2 cột, Tượng địch không thể canh cả hai đường phong cấp cùng lúc.',
        },
        {
          type: 'board-spotter',
          fen: '8/8/3bk3/2PP4/8/4K3/8/5B2 b - - 0 1',
          prompt:
            'Chạm vào ô phong tỏa tốt nhất trên đường chéo đen. Vì sao Đen dễ dàng giữ hòa dù kém hai tốt liền cột?',
          targets: ['e5', 'd6'],
          options: [
            'Vua và Tượng đen khóa cứng hai tốt trên ô tối mà Tượng sáng của Trắng không bao giờ đuổi được',
            'Đen sắp chiếu bí Trắng ở góc bàn cờ',
            'Tốt Trắng tự cản đường nhau không thể đi thêm bước nào',
          ],
          correct: 0,
          explanation:
            'Hai tốt liền cột c5–d5 không thể xuyên qua hàng rào ô đen (d6/e5) vì Tượng ô sáng của Trắng bất lực hoàn toàn trước các ô tối.',
          skeleton: false,
        },
        {
          type: 'tactical-puzzle',
          fen: '8/5k2/3b4/1P3P2/6K1/8/8/5B2 w - - 0 1',
          line: ['b6', 'Kf6', 'b7'],
          prompt:
            'Tượng khác màu với 2 tốt thông tách xa (b5 và f5): Đẩy tốt nào ngay để kéo giãn Tượng Đen không kịp giữ cả hai cánh?',
          explanation:
            'b6! đẩy thẳng tốt xa Vua Đen nhất. Tượng d6 không thể vừa chặn tốt b7–b8 vừa chặn tốt f5 tiến lên khi Vua Trắng áp sát.',
        },
        {
          type: 'tactical-puzzle',
          fen: '8/3k4/1K6/P7/8/4B3/8/8 w - - 0 1',
          line: ['Kb7'],
          prompt:
            'Tốt biên sai màu (Tượng e3 ô đen, ô phong cấp a8 màu trắng): Chặn ngay đường Vua Đen chui vào góc hòa a8!',
          explanation:
            'Kb7! cắt đứt hoàn toàn mọi lối vào góc a8 của Vua Đen (nếu vội a6?? thì Kc8–Kb8 vào góc hòa cứng). Giờ tốt a5 tiến thẳng lên a8 thắng tuyệt đối.',
        },
        {
          type: 'live-stockfish',
          fen: '8/5k2/3b4/1P3P2/6K1/8/8/5B2 w - - 0 1',
          plies: 8,
          prompt: 'Giữ ưu thế thắng trong 4 nước ở thế tàn cuộc Tượng khác màu hai tốt thông xa.',
          explanation:
            'Đẩy tốt b6 kéo giãn Tượng Đen rồi dùng Vua và Tượng hộ tống tốt thông còn lại lên phong cấp.',
        },
      ],
    },
  ],
} satisfies UnitDefinition
