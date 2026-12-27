import { Chess } from 'chess.js'
import type { OpeningMoveStep, OpeningVariation } from '@models/opening.types'
import type { Side } from '@models/chess.types'
import type { UnitDefinition } from '@models/track.types'
import { words } from '@engine/chess-core'
import { buildOpeningVisuals } from './visuals'

const notes: Record<string, string> = {
  e4: 'Chiếm trung tâm và mở đường chéo cho Tượng f1 cùng Hậu d1.',
  e5: 'Giành phần đất cân bằng ở trung tâm và khống chế ô d4.',
  c4: 'Khai cuộc Anh, khống chế ô d5 từ bên sườn cánh hậu.',
  c5: 'Phòng thủ Sicilia, phản công bất đối xứng vào ô d4.',
  e6: 'Phòng thủ Pháp, giữ chắc trung tâm và chuẩn bị đẩy …d5.',
  c6: 'Củng cố trung tâm d5 hoặc đuổi Tượng Trắng khỏi đường chéo tấn công.',
  Nf3: 'Phát triển Mã, kiểm soát d4 và nhắm trực tiếp tốt e5.',
  Nc6: 'Đưa Mã vào cuộc, bảo vệ tốt e5 và kiểm soát trung tâm d4.',
  Nc3: 'Phát triển Mã cánh hậu, gia cố tốt e4 và kiểm soát hai ô trung tâm d5–e4.',
  Bb5: 'Tấn công Mã c6 bảo vệ e5, tạo sức ép lên trung tâm và cánh hậu Đen.',
  Bc4: 'Đặt Tượng lên đường chéo a2–g8 nhắm thẳng điểm yếu tử huyệt f7.',
  Bc5: 'Phát triển Tượng chủ động, kiểm soát d4 và ngắm vào điểm yếu f2.',
  Nf6: 'Phát triển Mã cánh vua với nhịp tấn công trực tiếp vào tốt e4.',
  c3: 'Chuẩn bị đẩy tốt d2–d4 chiếm trung tâm và chừa lối lui c2 cho Tượng.',
  d3: 'Gia cố vững chắc tốt e4 và mở đường chéo cho Tượng c1.',
  d6: 'Củng cố tốt e5 và giải phóng đường chéo cho Tượng c8.',
  d4: 'Thách thức trung tâm trực diện, mở đường cho quân nặng và buộc đối thủ phản ứng.',
  d5: 'Phản kích ngay vào trung tâm, cắt đường Tượng c4 và mở đường cho quân phía sau.',
  a3: 'Phòng ngừa …Bb4 và chuẩn bị mở rộng không gian cánh hậu bằng b4.',
  a5: 'Cố định cấu trúc cánh hậu, chặn tốt Trắng đẩy b4 mở rộng không gian.',
  a6: 'Mở ô rút lui a7 cho Tượng trước khi Trắng đẩy tốt b4/a4 đuổi Tượng.',
  a4: 'Hạn chế đòn …b5 của Đen và tạo đường lui an toàn a2 cho Tượng.',
  Bb3: 'Rút Tượng về vị trí an toàn khỏi tầm đuổi của tốt nhưng vẫn giữ đường chéo nhắm f7.',
  Ba7: 'Đưa Tượng về a7 giữ nguyên đường chéo tấn công f2 và tránh bị đuổi mất nhịp.',
  h3: 'Kiểm soát ô g4 để ngăn …Bg4 ghim Mã f3, đồng thời tạo ô thoát cho Vua.',
  h6: 'Kiểm soát ô g5 ngăn Tượng/Mã Trắng xâm nhập và mở ô thoát cho Vua Đen.',
  Ng5: 'Phối hợp Mã và Tượng dồn lực đánh thẳng điểm yếu f7.',
  Na5: 'Phản công đuổi Tượng c4 khỏi đường chéo nguy hiểm và giành lại quyền chủ động.',
  Re1: 'Đưa Xe ra cột e hỗ trợ tốt trung tâm và chuẩn bị mở cột khi trung tâm nổ ra.',
  b4: 'Đẩy tốt b lấy nhịp, dẫn dụ Tượng Đen rời khỏi trung tâm (ý tưởng Gambit Evans).',
  Nbd2: 'Phát triển Mã d2 hỗ trợ e4 và mở đầu hành trình xoay Mã sang cánh vua (Nf1–Ng3).',
  Nf1: 'Đưa Mã qua f1 để chuẩn bị đáp xuống các ô tấn công đẹp ở g3 hoặc e3.',
  Ng3: 'Đưa Mã sát cánh vua, nhắm trực tiếp tiền đồn vàng f5.',
  Qb3: 'Phối hợp cùng Tượng c4 tạo áp lực kép lên điểm yếu b7 và f7.',
  Be2: 'Lùi Tượng về e2 bảo vệ trung tâm, giữ chắc tốt hơn và tránh đòn đuổi nhịp của Đen.',
  Bd3: 'Đặt Tượng ở d3 bảo vệ tốt e4 và nhắm thẳng về phía cánh vua đối phương.',
  Qf3: 'Đưa Hậu lên f3 vừa giữ tốt c3/e4 vừa tạo áp lực chiếu mở hoặc đánh thẳng vào trục f.',
  'O-O': 'Đưa Vua vào thành an toàn và kết nối Xe f vào trung tâm.',
}

const sideNotes: Record<string, string> = {
  // === WHITE MOVES ===
  'white:Ba3': 'Cắm Tượng cắt ngang đường chéo a3–f8, không cho Vua Đen nhập thành (vì ô f8 bị khống chế).',
  'white:Bb3': 'Chủ động lùi Tượng trước để không bị tốt Đen đẩy …b5 đuổi mất nhịp, đồng thời nếu Đen nhảy …Na5 đòi đổi Tượng thì còn ô c2 để rút về giữ sống quân Tượng Ý.',
  'white:Bb5': 'Ghim chặt Mã c6 vào Vua Đen để làm suy yếu quân bảo vệ trung tâm sau khi tốt e5 đã đuổi Mã f6.',
  'white:Bb5+': 'Chiếu giãn đội hình Đen để lấy nhịp trước khi xử lý tốt d5.',
  'white:Bc2': 'Rút Tượng về c2 tránh bị Mã Đen đổi mất — giữ sống con Tượng Ý mạnh nhất trên đường chéo nhắm cánh vua.',
  'white:Bc4': 'Đưa Tượng lên ô đẹp nhất: vừa kiểm soát trung tâm d5, vừa nhắm thẳng ô yếu f7 (ô ban đầu chỉ có mình Vua Đen bảo vệ).',
  'white:Bd2': 'Chắn chiếu …Bb4+ chắc chắn và thách đổi luôn quân Tượng mạnh nhất của Đen.',
  'white:Bd3': 'Lùi Tượng về d3 để giữ chắc tốt e4, chuẩn bị nhập thành và bảo toàn lợi thế hơn tốt.',
  'white:Be2': 'Lùi Tượng về e2 tránh bị tốt Đen đẩy …b5 đuổi mất nhịp liên tiếp, giữ vững lợi thế hơn tốt.',
  'white:Be3': 'Phát triển Tượng c1 tranh đường chéo a7–g1; nếu Đen đổi Tượng ở e3, Trắng ăn lại bằng tốt f sẽ mở toang cột f cho Xe tấn công.',
  'white:Bf1': 'Rút Tượng về tận f1 để tránh bị tốt b5 đuổi thêm nhịp — giữ chắc tốt hơn trước rồi mới đẩy d4 phản kích.',
  'white:Bg5': 'Ghim chặt Mã f6 vào Hậu Đen, làm tê liệt quân bảo vệ trung tâm d5.',
  'white:Bxb4': 'Ăn lại Tượng b4 khi Đen tham ăn tốt e4 — mở đường tung đòn Bxf7+ trừng phạt Vua Đen ngay sau đó.',
  'white:Bxd5': 'Ăn Mã d5 bằng Tượng, giữ nguyên thế tấn công lên Vua Đen đang kẹt giữa bàn.',
  'white:Bxd5+': 'Ăn Mã d5 có chiếu, giữ thế công áp đảo khi Vua Đen đã bị lột trần khỏi thành.',
  'white:Bxe6': 'Đổi Tượng ở e6 để phá cấu trúc tốt Đen thành tốt chồng xấu ở cột e (lưu ý đổi lại Đen sẽ mở được cột f cho Xe).',
  'white:Bxf5': 'Ăn lại Hậu bằng Tượng để giữ nguyên hàng tốt cánh vua lành lặn bước vào tàn cuộc.',
  'white:Bxf7+': 'Thí Tượng phá nát lá chắn trước Vua Đen, ép Vua mất nhập thành và lộ mặt giữa bàn.',
  'white:Bxh6': 'Phá tung lá chắn tốt h6 quanh Vua Đen để dọn đường cho Hậu và Mã tràn vào chiếu bí.',
  'white:Na3': 'Đi đường vòng hiện đại Na3 → Nc2 → Ne3 để không chắn đường Tượng c1 như Nbd2, từ e3 Mã vừa giữ d5 vừa nhắm f5.',
  'white:Nbd2': 'Vì tốt c3 đã chiếm ô đẹp c3, Mã cánh hậu đi đường vòng kinh điển d2 → f1 → g3 để sang cánh vua, đồng thời giữ thêm tốt e4.',
  'white:Nbxd2': 'Ăn lại bằng Mã để vừa phát triển thêm 1 quân vừa giữ nguyên cặp Tượng và tốt trung tâm d4.',
  'white:Nc2': 'Chặng giữa của tuyến xoay Mã Na3 → Nc2 → Ne3: vừa canh ô d4 vừa chuẩn bị nhảy vào e3/f5.',
  'white:Nc3': 'Phát triển Mã cánh hậu hỗ trợ trung tâm và sẵn sàng nhảy vào ô trống d5 khi cờ mở.',
  'white:Nd5': 'Cắm Mã vào ô giữa d5 làm điểm tựa cực khó chịu, uy hiếp đồng thời f6 và c7.',
  'white:Nd5#': 'Chiếu bí kiểu Légal! Hai Mã và Tượng f7 khóa sạch mọi đường thoát của Vua Đen.',
  'white:Ne3': 'Hoàn tất tuyến xoay Mã hiện đại — từ e3 Mã vừa canh d5 vừa sẵn sàng nhảy vào ô vàng f5.',
  'white:Ne5': 'Đen đẩy …e4 đuổi Mã nên Trắng nhảy thẳng vào trung tâm e5, phản kích cả c6 lẫn điểm yếu f7.',
  'white:Nf1': 'Bước đệm trong hành trình xoay Mã (d2 → f1 → g3) để dồn thêm hỏa lực sang cánh vua Đen.',
  'white:Nf5': 'Cắm Mã vào tiền đồn vàng f5 sát thành Vua Đen — uy hiếp g7, h6 và bóp nghẹt cánh vua!',
  'white:Ng3': 'Đưa Mã áp sát cánh vua, nhắm thẳng tiền đồn vàng f5.',
  'white:Ng5': 'Phối hợp cùng Tượng c4 đánh hội đồng ô f7 (ô yếu nhất vì chỉ có mình Vua giữ), buộc Đen phải chọn cách chặn đường chéo.',
  'white:Nh4': 'Đưa Mã sang h4 nhắm ô f5 và mở thông đường cho Hậu d1 tràn sang cánh vua.',
  'white:Nhf5': 'Cắm tiếp quân Mã thứ hai lên f5 khóa cứng cánh vua Đen, sẵn sàng phá lá chắn bằng Nxh6!',
  'white:Nxh6': 'Dùng Mã f5 phá tung lá chắn h6 quanh Vua Đen trong khi vẫn giữ nguyên Tượng c1 chĩa thẳng vào thành Vua.',
  'white:Nxc6': 'Đổi Mã c6 để làm gọn thế cờ và chuẩn bị khai thác cột e mở.',
  'white:Nxd4': 'Ăn lại bằng Mã để chiếm ngay tâm bàn cờ và mở thoáng đường cho Hậu cùng Tượng.',
  'white:Nxe4': 'Ăn lại ở e4 giữ vững trung tâm và duy trì nhịp phát triển.',
  'white:Nxe5': 'Chớp lấy tốt e5 đang bỏ ngỏ — vừa hơn tốt vừa mở đường đe dọa thẳng điểm yếu f7.',
  'white:Nxf7': 'Đòn thí Mã Gan Chiên (Fried Liver)! Chĩa đôi Hậu và Xe ép Vua Đen phải ăn ra f7 chịu đòn chiếu kép Qf3+.',
  'white:O-O': 'Nhập thành đưa Vua vào chỗ an toàn và kéo Xe f1 ra sẵn sàng chiếm cột giữa e.',
  'white:Qb3': 'Đòn tấn công kép khó chịu: cùng lúc đánh điểm yếu b7 (do Tượng c8 rời nhà hoặc bị cản) và chồng lực đánh f7.',
  'white:Qf3': 'Đưa Hậu lên f3 gây áp lực dọc cột f và hỗ trợ kiểm soát trục giữa.',
  'white:Qf3+': 'Chiếu Vua Đen đang phơi ở f7 đồng thời đánh thẳng vào Mã d5 đang bị ghim chặt vào Vua!',
  'white:Qf5': 'Đưa Hậu chiếm ô trung tâm f5 mời đổi Hậu thuận lợi để bước vào tàn cuộc có lợi.',
  'white:Qxb7': 'Thu tốt b7 và tấn công thẳng Xe góc a8, ép Đen phải co quân về đỡ.',
  'white:Rae1': 'Đưa quân Xe cuối cùng lên cột e mở — tập trung toàn bộ hỏa lực vào trục giữa.',
  'white:Rc1': 'Đặt Xe lên cột c nửa mở gây sức ép thẳng vào tốt cô lập c6 của Đen.',
  'white:Re1+': 'Đưa Xe lên cột e mở có chiếu — ghim chặt quân Đen dọc cột e vào Vua e8!',
  'white:Re1': 'Đặt Xe sau tốt e4 để bảo vệ vững trục giữa, chừa ô f1 cho Mã xoay sang cánh vua và chuẩn bị đẩy d4.',
  'white:Rxe8+': 'Đổi Xe có chiếu để giữ quyền kiểm soát cột e mở.',
  'white:a4': 'Đen vừa đẩy …a6 làm bệ đỡ cho …b5 đuổi Tượng — đẩy a4 chặn đứng …b5 ngay lập tức, đồng thời mở sẵn cửa thoát a2 cho Tượng.',
  'white:b4': 'Gambit Evans: thí tốt b4 để kéo Tượng c5 lệch đường, nhờ đó Trắng đẩy c3 đuổi Tượng có nhịp rồi chiếm trọn trung tâm bằng d4.',
  'white:bxc3': 'Ăn lại bằng tốt b để giữ chắc tốt d4 và mở đường chéo c1–a3 cắt quyền nhập thành của Vua Đen.',
  'white:c3': 'Dựng bệ đỡ bằng tốt c3 để chuẩn bị đẩy d4 lấy cặp tốt trung tâm; đồng thời mở sẵn ô c2 làm chỗ trốn cho Tượng khi Đen nhảy …Na5.',
  'white:cxd4': 'Ăn lại bằng tốt c để giữ nguyên cặp tốt trung tâm d4–e4 kiểm soát toàn bộ tuyến 5.',
  'white:d3': 'Chơi chắc kiểu Ý chậm (Giuoco Pianissimo): giữ vững tốt e4 đang bị Mã f6 hỏi thăm và mở đường cho Tượng c1.',
  'white:d4': 'Đánh thẳng vào trung tâm để mở đường cho toàn bộ quân Trắng và giành ưu thế không gian.',
  'white:d5': 'Đẩy tốt d5 đuổi Mã c6 và chia cắt đội hình Đen trước khi chúng kịp kết nối.',
  'white:dxc6': 'Ăn tốt c6 kéo tốt b7 lệch cột làm rách cánh hậu Đen, giữ nguyên lợi thế hơn tốt.',
  'white:dxe5': 'Ăn mở trung tâm khi Đen không giữ e5, buộc Đen mất nhịp phòng thủ.',
  'white:e4': 'Chiếm trung tâm ngay nước 1 và mở đường cho Tượng f1 cùng Hậu d1 ra trận.',
  'white:e5': 'Đẩy tốt e5 đuổi Mã f6 khỏi ô phòng thủ tốt nhất và chiếm trọn không gian cánh vua.',
  'white:exd5': 'Ăn tốt d5 ép Đen tốn nhịp ăn lại (hoặc dụ Đen lọt vào bẫy mở cột e / Gan Chiên).',
  'white:Ng5+': 'Chiếu bằng Mã lấy nhịp sau khi phá thành f7, mở đường cho Hậu d1 ăn Mã g4 của Đen.',
  'white:Qb3+': 'Chiếu Vua Đen đang phơi ở f7 đồng thời đe dọa ăn lại Mã b4 ở nước sau!',
  'white:Qb5+': 'Đòn chiếu đôi thắng quân: vừa chiếu Vua e8 vừa bắt sống cả Tượng c5 lẫn Mã a5!',
  'white:Qxa8': 'Đen tham ăn Tượng b5 làm hở đường chéo dài — ăn ngay Xe góc a8 để hơn chất!',
  'white:Qxb4': 'Thu lại quân Mã b4, giữ trung tâm vững chắc trong khi Vua Đen đã mất hoàn toàn quyền nhập thành.',
  'white:Qxc5': 'Thu hoạch Tượng c5 sau đòn chiếu đôi Qb5+ — Trắng thắng gọn một quân!',
  'white:Rfe1': 'Đưa Xe f1 sang cột e mở gây áp lực liên tục dọc trục trung tâm.',
  'white:Rxe4': 'Ăn lại Mã e4 bằng Xe, hoàn tất đòn Möller và giữ cột e mở tấn công.',
  'white:a3': 'Đuổi Mã b4 ra rìa bàn cờ để giữ vững Tượng b3 đang khóa chặt thế cờ Đen.',
  'white:a5': 'Đẩy tốt a5 khóa cứng cánh hậu và dồn Tượng Đen tụt sâu về a7.',
  'white:exf6': 'Ăn Mã f6 phá vỡ vỏ bọc cánh vua Đen trong biến Tấn công Max Lange.',
  'white:fxe3': 'Ăn lại bằng tốt f để mở thông cột f cho Xe f1 và tăng thêm lực kiểm soát ô d4.',
  'white:g4': 'Phản kích táo bạo đuổi Tượng ghim h5, giải phóng hoàn toàn Mã f3 khỏi thế ghim.',
  'white:h3': 'Chặn Tượng Đen xuống g4 ghim Mã f3 vào Hậu — nếu bị ghim, Trắng sẽ mất quyền giữ trung tâm d4 và khó xoay Mã.',

  // === BLACK MOVES ===
  'black:Ba5': 'Đen lùi Tượng về a5 giữ đường chéo tấn công và ghim tốt c3.',
  'black:Ba7': 'Đen rút Tượng về tổ a7 đã mở sẵn nhờ tốt a6 — vừa tránh bị đuổi, vừa giữ nguyên đường bắn về f2.',
  'black:Bb4+': 'Đen chiếu phản công giành nhịp phát triển ngay khi trung tâm vừa mở.',
  'black:Bb6': 'Đen rút Tượng về b6 tránh bị tốt đuổi, giữ đường chéo nhắm d4 và f2.',
  'black:Bc5': 'Đen ra Tượng đối xứng kiểm soát ô trung tâm d4 và ngắm thẳng điểm yếu f2 của Trắng.',
  'black:Bd6': 'Đen đặt Tượng ở d6 cản tốt Trắng tiến, bảo vệ e5 và chuẩn bị nhập thành.',
  'black:Be6': 'Đen đưa Tượng lên e6 thách đổi con Tượng Ý của Trắng (nếu đổi, Đen ăn lại bằng tốt f sẽ mở được cột f cho Xe).',
  'black:Bf6': 'Đen lùi Tượng về f6 che chắn cánh vua để tắt đòn công Möller của Trắng.',
  'black:Bf8': 'Đen lùi Tượng tận về f8 giữ ô g7 và tránh bị Trắng đẩy b5 đuổi tiếp.',
  'black:Bxb4': 'Đen chấp nhận ăn tốt thí Gambit Evans — đổi lấy rủi ro bị Trắng ra quân nhanh hơn nhiều nhịp.',
  'black:Bxc3': 'Đen ăn tốt c3 phá vỡ cặp tốt trung tâm của Trắng và loại bỏ quân bảo vệ quan trọng.',
  'black:Bxd2+': 'Đen đổi Tượng có chiếu để giảm bớt quân tấn công của Trắng và mở đường đẩy …d5.',
  'black:Bxd5': 'Đen lập tức đổi mất Mã tiền đồn d5 — không để Trắng cắm cọc giữa bàn.',
  'black:Bxe3': 'Đen chủ động đổi Tượng e3 làm Trắng có tốt chồng ở cột e (nhưng đổi lại mở cột f cho Trắng).',
  'black:Ke7': 'Trong biến Traxler, Đen chấp nhận mất nhập thành để giữ Vua gần quân và phản công vào f2.',
  'black:Kh8': 'Đen lùi Vua vào góc h8 để mở đường đẩy …f5 phản công cánh vua.',
  'black:Na5': 'Đen nhảy Mã ra a5 đuổi con Tượng Ý — vừa tránh bẫy f7 vừa giành lại thế chủ động.',
  'black:Na6': 'Đen buộc lùi Mã ra biên a6 sau khi bị a3 đuổi khỏi b4 — quân bị đẩy dạt khỏi trung tâm.',
  'black:Nb4': 'Nước đỡ tốt nhất của Đen trong Fried Liver: giữ chặt Mã d5, đồng thời ghim tốt c2.',
  'black:Nb6': 'Đen lùi Mã về b6 giữ b7 nhưng bỏ ngỏ điểm yếu f7 trước Hậu b3 và Tượng c4!',
  'black:Nc6': 'Đen ra Mã bảo vệ tốt e5 đang bị Mã f3 dọa ăn và khống chế trung tâm d4.',
  'black:Nce7': 'Đen kéo Mã c6 về e7 gia cố Mã d5 và che chắn điểm yếu f7.',
  'black:Nd4': 'Đen phóng Mã vào ô trống d4 phản công trung tâm.',
  'black:Nd5': 'Đen đặt Mã giữa bàn d5 khóa thế cờ và phản công quân Trắng.',
  'black:Ne4': 'Đen cắm Mã vào tiền đồn e4 phản công vào c3 và f2 sau khi Trắng đẩy e5.',
  'black:Ne7': 'Đen xoay Mã sang e7 để đưa về g6 giữ cánh vua hoặc chuẩn bị đẩy …c6–…d5.',
  'black:Nf6': 'Đen ra Mã tấn công thẳng vào tốt e4 của Trắng để giành nhịp.',
  'black:Ng6': 'Đen đưa Mã sang g6 giữ chắc tốt e5, bảo vệ thành Vua và rình nhảy f4.',
  'black:Nh5': 'Đen mở đường đẩy …f5 phản công cánh vua và nhắm tiền đồn f4.',
  'black:Nxc3': 'Đen đổi Mã ăn tốt c3 làm vỡ cặp tốt trung tâm của Trắng.',
  'black:Nxd5': 'Đen ăn lại tốt d5 bằng Mã — nhưng trong biến Ng5 nước này mở cửa cho đòn thí Mã Nxf7!',
  'black:Nxe4': 'Đen ăn tốt e4 khi Mã c3 đang bị Tượng b4 ghim cứng vào Vua Trắng.',
  'black:O-O': 'Đen nhập thành ngắn đưa Vua vào thành an toàn và kết nối Xe ra trung tâm.',
  'black:Qc7': 'Đen đưa Hậu lên c7 kết nối hai Xe, bảo vệ e5 và canh trục giữa.',
  'black:Qd5': 'Đen đưa Hậu chiếm tâm bàn d5 phản công Mã g5 trong biến Max Lange.',
  'black:Qd6': 'Đen giữ Hậu ở d6 bảo vệ các ô trung tâm và nối hai Xe.',
  'black:Qd7': 'Đen đưa Hậu lên d7 giữ chắc b7/c6 và mở đường cho Xe cánh hậu tham chiến.',
  'black:Qe6': 'Đen đặt Hậu trung tâm e6 tranh cột e mở và hỗ trợ đẩy tốt phản kích.',
  'black:Qxc6': 'Đen ăn lại bằng Hậu để giữ cấu trúc tốt cánh hậu gọn gàng không bị tốt chồng.',
  'black:Qxf5': 'Đen đổi Hậu để chuyển về tàn cuộc mà Xe Đen dễ xâm nhập hàng 2.',
  'black:Rad8': 'Đen đưa Xe lên cột d gây áp lực thẳng vào tốt trung tâm của Trắng.',
  'black:Rb8': 'Đen đặt Xe vào cột b nửa mở phản công tốt b2 và gây áp lực lên Tượng b5.',
  'black:Re2': 'Đen cắm Xe xuống hàng 2 tấn công toàn bộ tốt gốc của Trắng.',
  'black:Re8': 'Đen đưa Xe ra cột e giữ chắc tốt e5 và chuẩn bị đẩy …d5 mở trung tâm.',
  'black:Rf8': 'Đen đưa Xe ra cột f nửa mở tạo phản công dọc trục f sau khi Vua chạy sang e7.',
  'black:Rfe8': 'Đen dồn Xe thứ hai lên cột e mở tranh quyền kiểm soát trục giữa.',
  'black:Rxe6': 'Đen ăn lại Tượng bằng Xe giữ tốt nguyên vẹn — nhưng đổi lại bỏ trống hoàn toàn ô vàng f5 cho Mã Trắng!',
  'black:Rxe8': 'Đen ăn lại Xe để không cho Trắng độc chiếm cột e mở.',
  'black:a5': 'Đen đẩy …a5 chặn Trắng mở rộng cánh hậu, nhưng đổi lại bỏ trống vĩnh viễn ô b5 cho quân Trắng cắm vào sau này.',
  'black:a6': 'Đen đẩy tốt biên a6 với 2 ý đồ: mở sẵn tổ trốn a7 cho Tượng c5, đồng thời làm bệ đỡ chuẩn bị đẩy …b5 đuổi Tượng Trắng và dọa …Na5 đổi Tượng.',
  'black:b5': 'Đen tung đòn phản kích Ulvestad/Fritz: đẩy thẳng tốt b5 đuổi Tượng c4 để cướp thế chủ động.',
  'black:bxc6': 'Đen ăn lại bằng tốt b để mở cột b cho Xe, đuổi Tượng b5 và giữ chắc tốt d5.',
  'black:c6': 'Đen đẩy c6 đuổi Tượng b5 lấy nhịp và chuẩn bị phản công trung tâm.',
  'black:cxb5': 'Đen tham ăn Tượng b5 — để hở hoàn toàn đường chéo dài cho Hậu f3 ăn Xe góc a8!',
  'black:cxd5': 'Đen ăn lại bằng tốt c giữ cặp tốt trung tâm vững chắc.',
  'black:d5': 'Đen phản kích ngay trung tâm bằng …d5: cắt đứt đường Tượng c4 và mở toang ván cờ.',
  'black:d6': 'Đen củng cố vững tốt e5 và mở đường cho Tượng c8 phát triển.',
  'black:dxc3': 'Đen ăn tiếp tốt c3 (Phòng thủ mạo hiểm Evans) — chấp nhận chậm phát triển để ôm thêm tốt.',
  'black:dxc4': 'Đen ăn Tượng c4 nhận quân trong biến Max Lange trước khi co về đỡ.',
  'black:e4': 'Đen đẩy tốt e4 đuổi Mã f3 khỏi ô đẹp, chia cắt quân Trắng và giành không gian.',
  'black:e5': 'Đen chiếm phần đất cân bằng ở trung tâm và khống chế ô d4.',
  'black:exd4': 'Đen ăn tốt d4 phá trung tâm Trắng trước khi tung chiếu …Bb4+ phản công.',
  'black:f5': 'Đen mở phản công cánh vua táo bạo trên cột f (Gambit Rousseau) nhưng tự làm hở đường chéo Vua.',
  'black:fxe6': 'Đen chấp nhận tốt chồng cột e để mở toang cột f cho Xe f8 và tăng quân giữ ô d5.',
  'black:h6': 'Đen đẩy tốt biên h6 ngăn quân Trắng nhảy g5 (nhưng mất 1 nhịp không phát triển quân ra trung tâm).',
  'black:Be7': 'Phòng thủ Hungary chắc chắn — Đen giữ Tượng kín đáo ở e7 tránh bẫy f7 nhưng nhường không gian trung tâm cho Trắng.',
  'black:Bg4': 'Đen đưa Tượng xuống g4 ghim chặt Mã f3 vào Hậu d1, làm Trắng khó xoay quân ở trung tâm.',
  'black:Bh5': 'Đen lùi Tượng về h5 giữ nguyên thế ghim lên Mã f3 sau khi bị tốt h3 hỏi thăm.',
  'black:Bxa1': 'Đen tham ăn Xe góc a1 — bỏ ngỏ Vua cho đòn Bxf7+ chí mạng của Trắng!',
  'black:Bxd1': 'Đen mắc bẫy tham ăn Hậu d1 (bẫy Légal) — lập tức dính chiếu bí 2 nước Bxf7+ Ke7 Nd5#!',
  'black:Ke6': 'Vua Đen buộc bước lên e6 (biến chính Fried Liver) để tự giữ Mã d5 đang bị ghim kép.',
  'black:Ke8': 'Vua Đen lùi về e8 giữ cấu trúc nhưng mất hoàn toàn quyền nhập thành và bỏ rơi Mã d5.',
  'black:Kf8': 'Vua Đen chạy sang f8 tránh chiếu, tự nhốt luôn Xe h8 trong góc.',
  'black:Kg8': 'Vua Đen chạy về g8 trốn chiếu nhưng bỏ mặc Mã d5 rơi vào thế bị ăn có chiếu.',
  'black:Kh7': 'Vua Đen lùi sang h7 tránh cột g nhưng cánh vua bị hở sườn.',
  'black:Kxf7': 'Vua Đen buộc ăn Mã f7 trong đòn Fried Liver, tự phơi mình giữa bàn trước Hậu Qf3+.',
  'black:Ng4': 'Đen đưa Mã sang g4 rình giăng bẫy Cần Câu (…h5) hoặc gây sức ép lên f2.',
  'black:Nge7': 'Đen ra Mã e7 thay vì f6 để khỏi cản tốt f7, nhưng chậm tranh chấp trung tâm d4.',
  'black:Nxb4': 'Đen ăn tốt b4 bằng Mã, cố giữ chất nhưng để Trắng xây trung tâm c3–d4 siêu nhanh.',
  'black:Qe7': 'Đen đưa Hậu lên e7 giữ chắc tốt e5, nhưng tự chặn đường ra của Tượng f8.',
  'black:Qf6': 'Đen kéo Hậu ra sớm định phản kích cánh vua — dễ bị Trắng ra quân đuổi Hậu lấy nhịp.',
  'black:g6': 'Đen đẩy g6 để định đưa Tượng lên g7 (hoặc chặn f5), nhưng làm yếu các ô đen quanh Vua.',
  'black:h5': 'Bẫy Cần Câu (Fishing Pole)! Đen cố tình bỏ Mã g4 nhử Trắng ăn hxg4?? để mở toang cột h cho Xe h8 và Hậu h4 chiếu bí!',
}

const exactNotes: Record<string, string> = {
  // === GIUOCO PIANISSIMO & BẢN CHẤT LÙI TƯỢNG / XOAY MÃ ===
  'white:O-O a6:Bb3':
    'Chủ động lùi Tượng về b3 trước khi Đen đẩy …b5 đuổi mất nhịp; quan trọng hơn, từ b3 nếu Đen nhảy …Na5 đòi đổi Tượng thì Trắng còn ô c2 để rút về giữ sống con Tượng Ý!',
  'white:O-O a6:a4':
    'Đen vừa đẩy …a6 làm bệ đỡ chuẩn bị đẩy …b5 đuổi Tượng — đẩy ngay a4 chặn đứng …b5 và mở sẵn cửa thoát a2 nếu Đen nhảy …Na5.',
  'black:a6 Bb3:Na5':
    'Đen nhảy Mã ra biên a5 để đòi đổi lấy con Tượng Ý mạnh nhất của Trắng — đây chính là lý do ta phải đi c3 và Bb3 từ trước!',
  'white:Bb3 Na5:Bc2':
    'Nhờ đã đi c3 từ nước 4 và lùi Bb3 từ nước 7, Tượng rút êm về c2 giữ sống trên đường chéo vàng, còn Mã a5 của Đen đứng trơ trọi ở biên!',
  'white:Re1 O-O:h3':
    'Chặn Tượng Đen nhảy xuống g4 ghim Mã f3 vào Hậu — nếu bị ghim, Trắng sẽ mất kiểm soát ô d4 và không xoay được Mã cánh hậu.',
  'white:h3 h6:Nbd2':
    'Tốt c3 đã chiếm ô c3 nên Mã cánh hậu đi đường vòng kinh điển d2 → f1 → g3 sang cánh vua nhắm tiền đồn f5, đồng thời giữ thêm tốt e4.',
  'white:h3 h6:Na3':
    'Đường vòng hiện đại Na3 → Nc2 → Ne3: không che đường Tượng c1 như Nbd2, từ e3 Mã vừa canh trung tâm d5 vừa rình nhảy f5.',
  'white:a4 a5:Re1':
    'Đen vừa đẩy …a5 nên bỏ trống vĩnh viễn ô b5; Trắng bình tĩnh đặt Xe cột e giữ e4 rồi từ từ khai thác ô yếu b5 và đẩy d4.',
  'white:Ng3 Be6:Bxe6':
    'Phải đổi Tượng ở e6 trước để xóa sạch quân Đen canh giữ ô f5 — dọn đường cho Mã g3 nhảy thẳng vào tiền đồn vàng f5!',
  'white:Be6 Rxe6:Nf5':
    'Ô f5 đã hoàn toàn bỏ ngỏ sau khi đổi Tượng e6 — cắm Mã vào f5 khóa chặt cánh vua Đen!',
  'white:c3 Nf6:d3':
    'Chơi chắc kiểu Ý chậm (Giuoco Pianissimo): giữ vững tốt e4 đang bị Mã f6 tấn công, chưa vội mở trung tâm mà xây đội hình rồi mới đánh.',
  'white:c3 Nf6:d4':
    'Giuoco Piano cổ điển: bùng nổ trung tâm ngay lập tức! Tốt d4 đánh cả Tượng c5 lẫn tốt e5, ép Đen đổi tốt để Trắng chiếm trọn trung tâm.',
  'white:cxd4 Bb6:d5':
    'Đen quên chiếu …Bb4+ mà lùi Tượng thụ động — lập tức đẩy d5 đuổi Mã c6, mở đường cho làn sóng tốt d5–e5 đè nghẹt đội hình Đen!',
  'white:d5 Ne7:e5':
    'Đẩy tiếp tốt e5 đuổi luôn Mã f6 — cặp tốt d5–e5 của Trắng đẩy lùi toàn bộ quân Đen về hàng cuối!',

  // === PHẢN ĐÒN & CHIẾN THUẬT THEN CHỐT ===
  'white:Qb3 Bxa1:Bxf7+':
    'Bỏ mặc Xe a1 làm mồi nhử! Bxf7+ phá tan thành Vua Đen và mở màn cho Bg5 dồn ép chí mạng.',
  'white:Bxb4 Nxb4:Bxf7+':
    'Trừng phạt Đen vội ăn …Nxe4! Thí Tượng f7 kéo Vua Đen ra rồi chiếu đôi Qb3+ đòi lại Mã b4.',
  'white:Qb3 Nb6:Bxf7+':
    'Phạt ngay nước …Nb6 bỏ ngỏ f7! Hậu b3 và Tượng c4 phối hợp phá nát thành Vua Đen.',
  'white:dxe5 Ng4:Bxf7+':
    'Phạt ngay nước lùi …Bb6 và …Ng4! Thí Tượng f7 mở màn cho Ng5+ rồi ăn lại Mã g4.',
  'white:Ng5 Bc5:Bxf7+':
    'Gặp phản công Traxler, TUYỆT ĐỐI không tham ăn Nxf7?? (dính …Bxf2+!) — ăn bằng Tượng Bxf7+ có chiếu trước để Vua Đen mất nhập thành mà Trắng an toàn.',
  'white:Bxf7+ Ke7:Bb3':
    'Rút Tượng về b3 an toàn khỏi tầm tấn công, giữ vững ưu thế khi Vua Đen đã kẹt giữa bàn ở e7.',
  'white:Qf3 Rb8:Be2':
    'Xe Đen vừa ra b8 phối hợp tốt c6 dọa ăn mất Tượng b5 — rút ngay Tượng về e2 giữ quân và giữ thế hơn tốt.',
  'white:h3 Bh5:Nxe5':
    'Đòn thí Hậu kinh điển Légal! Nếu Đen ham ăn Hậu …Bxd1?? sẽ dính chiếu bí 2 nước Bxf7+ Ke7 Nd5#; còn nếu Đen ăn Mã …Nxe5 thì Trắng ăn lại Qxh5 lãi hẳn 1 tốt!',
  'white:exd5 cxd5:Nxe5':
    'Chớp lấy tốt trung tâm e5 khi trung tâm mở toang, đặt Mã vào vị trí thống trị.',
  'white:dxc6 bxc6:Qf3':
    'Biến Hậu Qf3 chống Polerio: bảo vệ tốt e4, ép tốt cô lập c6 và chĩa thẳng tới Xe góc a8 (nếu Đen tham …cxb5 sẽ mất ngay Xe a8!).',
  'white:Nxc6 Qxc6:Qf3':
    'Đưa Hậu lên f3 kiểm soát cột f và kết nối hai Xe tranh cột e mở.',
  'white:O-O Bg4:h3':
    'Hỏi ý ngay Tượng g4 đang ghim Mã f3 — buộc Tượng phải đổi hoặc lùi về h5 để Trắng chủ động tháo ghim.',
  'white:Nc3 Bg4:h3':
    'Hỏi ý ngay Tượng g4 đang ghim Mã f3 — buộc Tượng phải đổi hoặc lùi về h5.',
  'white:Re1+ Be6:Ng5':
    'Dồn thêm Mã đánh thẳng Tượng e6 đang bị Xe e1 ghim cứng vào Vua Đen trên cột e!',
  'white:exd5 Nxd5:Qb3':
    'Tạo sức ép kép lên tốt b7 (vừa bị hở) và chồng lực đánh Mã d5 cùng điểm yếu f7!',
  'white:cxd4 Bb4+:Nbd2':
    'Chắn chiếu bằng Mã d2 (biến cổ điển) — giữ nguyên Tượng c1 và sẵn sàng đẩy d5 phản kích nếu Đen ăn e4.',

  // === PHÁ BẪY & BIẾN PHỤ ===
  'white:Bc4 Nd4:Nxd4':
    'Phá bẫy Blackburne! Đen cố tình bỏ tốt e5 nhử Trắng ăn 4.Nxe5?? để tung 4...Qg5! đánh cả Mã lẫn g2 — đổi ngay Nxd4 vừa dẹp bẫy vừa vượt trước về phát triển.',
  'white:Bc4 f5:d3':
    'Chống Gambit Rousseau: không tham ăn exf5 (để Đen đẩy …d5 chiếm trung tâm và mở cột f phản công) — giữ chắc e4 bằng d3 để Đen tự làm hở cánh vua.',
  'white:Bc4 h6:d4':
    'Đen tốn 1 nhịp đi tốt biên …h6 không tranh trung tâm — lập tức đánh mở trung tâm bằng d4 để phát triển quân nhanh hơn.',
  'white:Bc4 g6:d4':
    'Đen chưa ra quân trung tâm mà chuẩn bị đẩy Tượng g7 — tranh thủ chiếm ngay trung tâm bằng d4!',
  'white:Bc4 Be7:d4':
    'Đen phòng thủ Hungary kín đáo nên không gây áp lực lên d4 — lập tức đẩy d4 chiếm trọn trung tâm.',
  'white:Bc4 d6:d4':
    'Đen đi …d6 hơi thụ động làm nghẽn Tượng f8 — đánh thẳng d4 mở cờ khi quân Trắng linh hoạt hơn.',
  'white:Bc4 Nge7:d4':
    'Mã e7 chặn đường Tượng f8 và không áp lực vào e4 — lập tức chiếm trung tâm bằng d4!',
  'white:Bc4 a6:d4':
    'Đen đi …a6 quá sớm khi chưa phát triển quân — đánh ngay d4 trừng phạt nước chậm.',
  'white:Bc4 Nf6:d3':
    'Giữ chắc tốt e4 bằng tốt d3 — tránh bẫy 4.Nc3?? Nxe4! 5.Nxe4 d5! bị Đen chĩa đôi cả Tượng c4 lẫn Mã e4.',
  'white:h3 h5:c3':
    'Tuyệt đối không mắc bẫy Cần Câu (hxg4?? mở cột h cho Xe h8 và Hậu h4 chiếu bí) — lờ đi con Mã g4 và tiếp tục xây trung tâm bằng c3!',

  // === NƯỚC ĐEN THEN CHỐT ===
  'black:Nxd5 Qb3:Na5':
    'Đen nhảy Mã a5 định đuổi Hậu b3 và Tượng c4 — nhưng vô tình mở đường cho đòn chiếu đôi Qb5+ bắt sống cả Tượng c5 lẫn Mã a5!',
  'black:d5 exd5:Na5':
    'Biến chính Polerio: Đen KHÔNG dám ăn …Nxd5?? (vì dính thí Mã Nxf7! kéo Vua ra giữa bàn), nên thí hẳn 1 tốt nhảy …Na5 đuổi Tượng c4 để cắt đòn công f7.',
  'black:Bxd5 exd5:Ne7':
    'Đen chuyển Mã sang e7 chuẩn bị nhảy lên g6/f5 hoặc lấy lại tốt d5 một cách thoải mái.',
  'black:a6 Bb3:Ne7':
    'Đen kéo Mã sang cánh vua (Ne7–Ng6) để canh ô f4/e5 — nhưng bỏ bớt quân kiểm soát trung tâm d4.',
  'black:Bxc3 Qb3:d5':
    'Đen chặn đường chéo b3–f7 của Hậu và Tượng Trắng, đồng thời phản kích ngược Tượng c4.',
  'black:Nxe4 Nxe4:d5':
    'Đòn chĩa đôi trung tâm! Tốt d5 tấn công đồng thời cả Tượng c4 lẫn Mã e4 để đòi lại quân ngay lập tức.',
  'black:bxc6 Bb3:d5':
    'Đen phản công mở trung tâm bằng …d5, thách thức tốt e4 và giải phóng quân.',
  'black:Nf6 Nc3:Nxe4':
    'Đòn chĩa trung tâm: Đen đổi Mã lấy tốt e4 để nếu Trắng ăn lại Nxe4 thì tung …d5 chĩa đôi Tượng c4 và Mã e4!',
  'black:Bb6 a4:a6':
    'Đen mở sẵn tổ a7 cho Tượng b6 để không bị tốt Trắng đẩy a5 bẫy chết Tượng.',
  'black:Nc6 Bc4:a6':
    'Đen đi …a6 quá sớm khi chưa ra quân cánh vua — mở cơ hội cho Trắng đánh thẳng trung tâm bằng d4!',
  'black:Bxd1 Bxf7+:Ke7':
    'Vua Đen buộc chạy lên e7 tránh chiếu, nhưng lập tức dính Nd5# chiếu bí kiểu Légal!',
}

const alternatives: Record<string, string[]> = {
  '': ['e4', 'd4', 'Nf3', 'c4'],
  e4: ['e5', 'c5', 'e6', 'c6', 'd5'],
  'e4 e5': ['Nf3', 'Nc3', 'Bc4'],
  'e4 e5 Nf3': ['Nc6', 'Nf6', 'd6'],
  'e4 e5 Nf3 Nc6': ['Bc4', 'Bb5', 'd4', 'Nc3'],
  'e4 e5 Nf3 Nc6 Bc4': ['Bc5', 'Nf6'],
  'e4 e5 Nf3 Nc6 Bc4 Bc5': ['c3', 'd3', 'O-O', 'Nc3', 'b4'],
  'e4 e5 Nf3 Nc6 Bc4 Nf6': ['d3', 'Ng5', 'd4'],
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6': ['d3', 'd4'],
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6': ['Bb3', 'a4', 'h3', 'a3'],
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6 a4': ['Ba7', 'a5', 'O-O'],
  'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6': [
    'Be2',
    'Bd3',
    'Qf3',
  ],
}

const traps: Record<string, [string, string, string]> = {
  'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 Ng4 h3 h5': [
    'hxg4',
    'Bẫy cần câu mở cột h cho xe. Khi mã f3 lùi, hậu Đen vào h4 với đòn tấn công trực diện.',
    'hxg4 Nh2 Qh4',
  ],
  'e4 e5 Nf3': [
    'f6',
    'Tốt f rời vị trí làm lộ vua. Mã có thể thí ở e5 để hậu vào h5.',
    'Nxe5 fxe5 Qh5+',
  ],
  'e4 e5 Nf3 Nc6': [
    'Nxe5',
    'Tốt e5 được mã c6 bảo vệ. Đổi mã lấy một tốt khiến Trắng thiệt quân.',
    'Nxe5 d4 Ng6',
  ],
  'e4 e5 Nf3 Nc6 Bc4 Nf6': [
    'Nc3',
    'Bỏ qua đòn chĩa tốt. Đen đổi mã lấy tốt trước rồi tấn công cả hai quân.',
    'Nxe4 Nxe4 d5',
  ],
  'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5': [
    'Nxd5',
    'Mã d5 dễ bị kéo khỏi vị trí khi vua phải ra f7.',
    'Nxf7 Kxf7 Qf3+',
  ],
  'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5': [
    'Nxf7',
    'Mải chĩa hậu và xe, bạn quên rằng đối thủ có thể chiếu trước.',
    'Bxf2+ Kxf2 Nxe4+',
  ],
  'e4 e5 Nf3 Nc6 Bc4 Nd4': [
    'Nxe5',
    'Hậu đen phản kích vào g2 và mã e5.',
    'Qg5 Nxf7 Qxg2',
  ],
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Nxc3 bxc3 Bxc3 Qb3':
    [
      'Bxa1',
      'Xe góc là mồi nhử. Tượng trắng phá lá chắn của vua.',
      'Bxf7+ Kf8 Bg5',
    ],
}

export function steps(
  seq: string[],
  side: Side,
  goal: string,
): OpeningMoveStep[] {
  const board = new Chess()
  return seq.map((san, i) => {
    const key = seq.slice(0, i).join(' '),
      prev2 = seq.slice(Math.max(0, i - 2), i).join(' '),
      mover: Side = i % 2 ? 'black' : 'white',
      trap = traps[key]
    const target = san.match(/[a-h][1-8]/)?.[0]
    const thinking =
      exactNotes[`${mover}:${prev2}:${san}`] ??
      sideNotes[`${mover}:${san}`] ??
      notes[san] ??
      (san.includes('#')
        ? 'Chiếu bí kết liễu ván đấu ngay lập tức.'
        : san.includes('+')
          ? 'Tung nước chiếu giành nhịp, ép đối thủ lo an toàn Vua trước.'
          : goal)
    const before = new Chess(board.fen())
    const move = board.move(san)
    const after = new Chess(board.fen())
    const visuals = buildOpeningVisuals({
      before,
      after,
      move,
      mover,
      prev2,
      goal: thinking,
    })
    return {
      san,
      actor: mover === side ? 'user' : 'opponent',
      goal: thinking,
      thinking: goal,
      hintText: target
        ? 'Tìm nước hướng đến ' + target + '.'
        : 'Đưa vua về nơi an toàn.',
      visuals,
      acceptableAlternatives: alternatives[key]
        ?.filter((a) => a !== san)
        .map((a) => ({
          san: a,
          note:
            sideNotes[`${mover}:${a}`] ??
            notes[a] ??
            'Một hướng triển khai hợp lý khác.',
        })),
      commonMistakes:
        trap && trap[0] !== san
          ? [
              {
                wrongSan: trap[0],
                whyWrong: trap[1],
                refutationLine: words(trap[2]),
              },
            ]
          : [],
    }
  })
}

type Row = [
  string,
  string,
  string,
  string,
  ('core' | 'standard' | 'deep')?,
  number?,
]

export function chapter(
  side: Side,
  id: string,
  title: string,
  rows: Row[],
): UnitDefinition {
  const prefix = side === 'white' ? 'italian-w-' : 'italian-b-'
  return {
    id: prefix + id,
    title,
    lessons: rows.map(
      ([slug, name, body, raw, frequency = 'core', challenge]) => {
        const lines = raw.split('|').map((line): OpeningVariation => ({
          id:
            prefix +
            slug +
            '-' +
            line.replace(/[^A-Za-z0-9]/g, '').toLowerCase(),
          title: name,
          frequency,
          side,
          summaryPlan: body,
          moves: steps(words('e4 e5 Nf3 Nc6 Bc4 ' + line), side, body),
        }))
        return {
          id: prefix + slug,
          title: name,
          body,
          lines,
          challenge,
          activities: [],
        }
      },
    ),
  }
}
