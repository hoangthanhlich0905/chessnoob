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
  'white:Ba3': 'Cắm Tượng lên đường chéo a3–f8 cắt đứt hoàn toàn quyền nhập thành của Vua Đen.',
  'white:Bb3': 'Rút Tượng khỏi tầm tấn công cánh hậu nhưng vẫn giữ áp lực đều đặn lên f7.',
  'white:Bb5': 'Ghim Mã c6 và gây sức ép lên trung tâm sau khi tốt e đã tiến đuổi Mã f6.',
  'white:Bb5+': 'Chiếu giãn đội hình Đen bằng nhịp Tượng trước khi xử lý tốt d5.',
  'white:Bc2': 'Lùi Tượng về c2 tránh bị đổi quân và giữ nguyên đường chéo vàng b1–h7.',
  'white:Bc4': 'Đưa Tượng lên c4 kiểm soát trung tâm và nhắm trực diện vào ô yếu f7.',
  'white:Bd2': 'Chặn nước chiếu …Bb4+ một cách chắc chắn, sẵn sàng đổi Tượng đen mạnh nhất của đối thủ.',
  'white:Bd3': 'Đưa Tượng về d3 bảo vệ vững tốt e4 và chuẩn bị nhập thành giữ lợi thế tốt hơn.',
  'white:Be2': 'Lùi Tượng về e2 tránh mất nhịp trước …c6–…b5 và giữ chắc tốt hơn ở trung tâm.',
  'white:Be3': 'Phát triển Tượng c1 tranh quyền kiểm soát đường chéo a7–g1, sẵn sàng đổi Tượng c5 để mở cột f.',
  'white:Bf1': 'Rút Tượng về f1 bình tĩnh (chống biến Ulvestad/Fritz) — giữ chắc tốt hơn và chờ đẩy d4 phản kích.',
  'white:Bg5': 'Ghim chặt Mã f6 vào Hậu hoặc dọa nhảy Nd5 chồng lực đánh vỡ trục trung tâm Đen.',
  'white:Bxb4': 'Ăn Tượng b4 mở đường phát triển và giữ thế chủ động sau khi Đen bỏ qua đổi Tượng.',
  'white:Bxd5': 'Dùng Tượng ăn Mã d5, giữ áp lực ghim dọc cột d/đường chéo vào Vua Đen ở e8.',
  'white:Bxd5+': 'Ăn lại Mã d5 có chiếu, giữ thế tấn công áp đảo lên Vua Đen đã bị lột trần.',
  'white:Bxe6': 'Đổi Tượng tại e6 để làm hỏng cấu trúc tốt Đen (tạo tốt chồng e6), dù Đen mở được cột f.',
  'white:Bxf5': 'Ăn lại Hậu bằng Tượng giữ cấu trúc tốt cánh vua nguyên vẹn bước vào tàn cuộc.',
  'white:Bxf7+': 'Thí/ăn tốt f7 có chiếu phá nát lá chắn Vua Đen và tước quyền nhập thành vĩnh viễn.',
  'white:Bxh6': 'Phá tung lá chắn tốt h6 quanh Vua Đen để dọn đường cho Hậu và Mã tràn vào chiếu bí!',
  'white:Na3': 'Lộ trình xoay Mã hiện đại (Na3–Nc2–Ne3) không làm cản đường Tượng c1 hay Hậu d1.',
  'white:Nbd2': 'Phát triển Mã về d2 hỗ trợ e4 và khởi động tuyến xoay Mã kinh điển d2–f1–g3.',
  'white:Nbxd2': 'Ăn lại bằng Mã b1 để vừa phát triển quân vừa giữ nguyên cặp Tượng và tốt d4.',
  'white:Nc2': 'Chặng thứ hai trong tuyến Na3–Nc2–Ne3: kiểm soát d4 và chuẩn bị tiến vào e3/f5.',
  'white:Nc3': 'Phát triển Mã cánh hậu hỗ trợ trung tâm và sẵn sàng nhảy lên d5 khi cột mở.',
  'white:Nd5': 'Cắm Mã vào tiền đồn trung tâm d5 gây áp lực lên f6/c7 và khóa chặt thế cờ Đen.',
  'white:Nd5#': 'Chiếu bí kiểu Légal (Légal’s Mate)! Hai Mã và Tượng f7 khóa sạch mọi ô thoát của Vua Đen.',
  'white:Ne3': 'Hoàn tất tuyến xoay Mã hiện đại — từ e3 Mã vừa kiểm soát d5 vừa sẵn sàng nhảy f5.',
  'white:Ne5': 'Cắm Mã vào trung tâm e5 tấn công c6 và f7 sau khi Đen đẩy …e4 đuổi Mã.',
  'white:Nf1': 'Bước đệm trong tuyến xoay Mã (Nbd2–Nf1–Ng3) chuẩn bị dồn quân sang cánh vua.',
  'white:Nf3': 'Phát triển Mã cánh vua, kiểm soát trung tâm d4 và tấn công tốt e5.',
  'white:Nf5': 'Cắm Mã vào tiền đồn vàng f5 — uy hiếp cả g7, h6 lẫn trung tâm cánh vua Đen!',
  'white:Ng3': 'Đưa Mã lên g3 nhắm thẳng ô tiền đồn f5 và tăng quân cho mặt trận cánh vua.',
  'white:Ng5': 'Phối hợp với Tượng c4 tạo đe dọa trực diện lên tốt f7 (Khởi đầu đòn Tấn công Gan Chiên).',
  'white:Nh4': 'Đẩy Mã sang h4 nhắm ô f5 và mở đường cho Hậu d1 lên g4/h5 tham chiến.',
  'white:Nhf5': 'Cắm tiếp quân Mã lên f5 khóa cứng cánh vua Đen và chuẩn bị phá thành bằng Nxh6!',
  'white:Nxh6': 'Phá tung lá chắn tốt h6 bằng Mã f5 trong khi vẫn giữ nguyên Tượng c1 uy hiếp cánh vua Đen!',
  'white:Nxc6': 'Đổi Mã tại c6 để phá cấu trúc trung tâm và giữ thế quân gọn gàng trước khi khai thác cột e.',
  'white:Nxd4': 'Ăn lại ở d4 bằng Mã để đặt Mã ngay tâm bàn cờ và giải phóng đường cho Hậu.',
  'white:Nxe4': 'Trắng ăn lại tốt/Mã ở e4, giữ nhịp kiểm soát trung tâm và đường chéo tấn công.',
  'white:Nxe5': 'Chớp lấy tốt trung tâm e5 và mở đường tấn công thẳng vào điểm yếu f7 hoặc Hậu Đen.',
  'white:Nxf7': 'Đòn thí Mã Gan Chiên (Fried Liver)! Kéo Vua Đen ra giữa bàn cờ chịu đòn công khốc liệt.',
  'white:O-O': 'Nhập thành đưa Vua vào nơi an toàn và nối Xe f1 sẵn sàng tham chiến cột e.',
  'white:Qb3': 'Tạo đòn tấn công kép cực khó chịu lên cả điểm yếu b7 lẫn tử huyệt f7.',
  'white:Qf3': 'Đưa Hậu ra f3 gây áp lực dọc cột f và hỗ trợ kiểm soát trung tâm.',
  'white:Qf3+': 'Chiếu Vua Đen đang kẹt ở f7 đồng thời chồng sức ép gấp đôi lên Mã d5 bị ghim!',
  'white:Qf5': 'Đưa Hậu chiếm ô mạnh f5 đề nghị đổi Hậu thuận lợi hoặc ép quân Đen co cụm.',
  'white:Qxb7': 'Thu hoạch tốt b7 và tấn công thẳng Xe a8, buộc Đen phải co về phòng thủ.',
  'white:Rae1': 'Đưa quân Xe cuối cùng lên cột e mở — tập trung toàn bộ hỏa lực vào trục giữa.',
  'white:Rc1': 'Đặt Xe lên cột c nửa mở gây sức ép trực diện vào tốt c6 và cánh hậu Đen.',
  'white:Re1': 'Đặt Xe sau tốt e4, chuẩn bị mở trung tâm bằng d4 và giữ cột e sẵn sàng bùng nổ.',
  'white:Re1+': 'Đưa Xe ra cột e mở có chiếu — ghim chặt quân Đen trên trục e vào Vua e8!',
  'white:Rxe8+': 'Đổi Xe có chiếu để kiểm soát cột e mở và giữ quyền chủ động trên bàn cờ.',
  'white:a4': 'Ngăn Đen mở rộng bằng …b5, cố định cánh hậu và mở sẵn cửa thoát a2 cho Tượng.',
  'white:b4': 'Thí tốt b4 (Gambit Evans) lấy nhịp phát triển cực nhanh và xây pháo đài trung tâm c3–d4.',
  'white:bxc3': 'Ăn lại bằng tốt b để củng cố vững chắc tốt d4 và mở đường chéo cho Tượng c1–a3.',
  'white:c3': 'Chuẩn bị đẩy d4 tạo cặp tốt trung tâm hùng mạnh và mở ô rút lui c2 cho Tượng.',
  'white:cxd4': 'Ăn lại bằng tốt c để giữ nguyên cặp tốt trung tâm đẹp d4–e4 kiểm soát toàn tuyến 5.',
  'white:d3': 'Gia cố chắc chắn tốt e4 (Giuoco Pianissimo) và mở đường phát triển Tượng c1.',
  'white:d4': 'Đẩy tốt trung tâm đúng thời điểm để mở đường cho toàn quân và giành không gian.',
  'white:d5': 'Đẩy tốt d5 chặn đường quân Đen và tạo mũi nhọn chia cắt bàn cờ (Đòn tấn công Möller).',
  'white:dxc6': 'Ăn tốt c6 kéo tốt b7 lệch cột, phá vỡ cấu trúc cánh hậu Đen và giữ lợi thế tốt.',
  'white:dxe5': 'Ăn mở trung tâm khi Đen không phòng thủ e5, tạo áp lực đổi Hậu hoặc thắng nhịp.',
  'white:e4': 'Chiếm trung tâm ngay nước 1 và mở đường chéo thoáng cho Tượng f1 cùng Hậu.',
  'white:e5': 'Đẩy tốt e5 đuổi Mã f6 khỏi ô phòng thủ đẹp và chiếm trọn không gian cánh vua.',
  'white:exd5': 'Ăn tốt d5 để buộc quân Đen phải tiêu nhịp ăn lại hoặc lọt vào bẫy mở cột e.',
  'white:Ng5+': 'Tung chiếu bằng Mã lấy nhịp để mở đường cho Hậu d1 thu hồi quân và giữ thế công áp đảo!',
  'white:Qb3+': 'Chiếu Vua Đen đang phơi ở f7 đồng thời đe dọa bắt lại Mã b4 ở nước kế tiếp!',
  'white:Qb5+': 'Đòn chiếu đôi chí mạng: vừa chiếu Vua e8 vừa bắt sống cả Tượng c5 lẫn Mã a5!',
  'white:Qxa8': 'Ăn ngay Xe góc a8 khi Đen tham ăn Tượng b5 — Trắng hơn chất và vẫn giữ sức ép mạnh!',
  'white:Qxb4': 'Thu lại quân Mã b4, giữ trung tâm vững chắc trong khi Vua Đen đã mất hoàn toàn quyền nhập thành.',
  'white:Qxc5': 'Thu hoạch Tượng c5 sau đòn chiếu đôi Qb5+ — Trắng thắng trọn một quân!',
  'white:Rfe1': 'Đưa Xe f1 sang cột e mở gây áp lực liên tục dọc trục trung tâm.',
  'white:Rxe4': 'Ăn lại Mã e4 bằng Xe, giữ cột e mở và hoàn tất đòn phản công Möller.',
  'white:a3': 'Đuổi Mã b4 ra rìa bàn cờ để giữ vững Tượng b3 đang ghim chặt thế cờ Đen.',
  'white:a5': 'Đẩy tốt a5 khóa chặt cánh hậu và ép Tượng Đen lùi về a7 trong Gambit Evans bị từ chối.',
  'white:exf6': 'Ăn Mã f6 phá vỡ vỏ bọc cánh vua Đen trong biến Tấn công Max Lange sắc bén!',
  'white:fxe3': 'Ăn lại bằng tốt f để mở thông cột f cho Xe f1 và tăng thêm lực kiểm soát ô d4.',
  'white:g4': 'Phản kích táo bạo đuổi Tượng ghim h5, giải phóng hoàn toàn Mã f3 khỏi thế ghim.',
  'white:h3': 'Kiểm soát ô g4 ngăn …Bg4 ghim Mã f3, đồng thời mở ô thở an toàn cho Vua Trắng.',

  // === BLACK MOVES ===
  'black:Ba5': 'Lùi Tượng về a5 giữ đường chéo tấn công, đồng thời ghim tốt c3 nếu cần.',
  'black:Ba7': 'Rút Tượng về tổ a7 an toàn khỏi các đòn đuổi tốt, vẫn giữ tầm bắn xuyên suốt về f2.',
  'black:Bb4+': 'Chiếu phản kích vào Vua Trắng để giành lại nhịp phát triển khi trung tâm vừa mở.',
  'black:Bb6': 'Lùi Tượng về b6 an toàn khỏi đòn tốt, vẫn giữ chặt đường chéo gây áp lực lên d4 và f2.',
  'black:Bc5': 'Phát triển Tượng chủ động kiểm soát ô trung tâm d4 và ngắm vào điểm yếu f2.',
  'black:Bd6': 'Đặt Tượng ở d6 cản đường tốt/Mã Trắng, bảo vệ tốt e5 và chuẩn bị nhập thành chắc chắn.',
  'black:Be6': 'Phát triển Tượng c8 thách thức thẳng Tượng Trắng trên đường chéo lớn (sẵn sàng đổi mở cột f).',
  'black:Bf6': 'Rút Tượng về f6 bảo vệ vững chắc cánh vua và vô hiệu hóa đòn công Möller của Trắng.',
  'black:Bf8': 'Rút Tượng về f8 giữ chắc ô g7 và tránh bị Trắng đuổi tiếp bằng b5.',
  'black:Bxb4': 'Nhận tốt thí Gambit Evans — chấp nhận thử thách để sau đó trả lại tốt đúng lúc nếu cần.',
  'black:Bxc3': 'Ăn tốt c3 phá vỡ cấu trúc trung tâm của Trắng và loại bỏ quân bảo vệ quan trọng.',
  'black:Bxd2+': 'Đổi Tượng có chiếu để giảm bớt hỏa lực Trắng và dọn đường phản kích …d5.',
  'black:Bxd5': 'Dùng Tượng ăn ngay Mã tiền đồn d5 — không để Trắng cắm cọc vĩnh viễn ở trung tâm.',
  'black:Bxe3': 'Chủ động đổi Tượng e3 để làm đôi tốt e của Trắng và giảm bớt áp lực cánh vua.',
  'black:Ke7': 'Chấp nhận mất quyền nhập thành (biến Traxler) để giữ Vua gần quân và tung đòn phản công dữ dội vào f2!',
  'black:Kh8': 'Lùi Vua vào góc h8 mở thông cột g/f để chuẩn bị đẩy …f5 phản công cánh vua!',
  'black:Na5': 'Đòn phản công kinh điển Polerio: lập tức đuổi Tượng c4 khỏi đường chéo chết f7 và giành nhịp!',
  'black:Na6': 'Lùi Mã ra biên a6 sau khi bị a3 đuổi khỏi b4 — quân Đen bị đẩy dạt khỏi trung tâm.',
  'black:Nb4': 'Nước phòng thủ tốt nhất của Đen trong Fried Liver: giữ chặt Mã d5, đồng thời ghim tốt c2.',
  'black:Nb6': 'Lùi Mã về b6 giữ b7 nhưng bỏ ngỏ đường chéo f7 trước Hậu b3 và Tượng c4!',
  'black:Nc6': 'Phát triển Mã cánh hậu bảo vệ tốt e5 và kiểm soát chặt ô d4.',
  'black:Nce7': 'Rút Mã c6 về e7 để củng cố vững chắc Mã d5 và giữ an toàn điểm yếu f7.',
  'black:Nd4': 'Phóng Mã vào tiền đồn d4 phản kích trung tâm ngay khi Trắng rút Tượng về f1.',
  'black:Nd5': 'Đặt Mã ngay trung tâm d5 khóa cứng thế cờ và phản công vào quân Trắng.',
  'black:Ne4': 'Cắm Mã vào tiền đồn e4 phản công vào c3 và f2 sau khi Trắng đẩy e5.',
  'black:Ne7': 'Xoay Mã sang e7 chuẩn bị nhảy lên g6 bảo vệ cánh vua hoặc đẩy …c6–…d5 chiếm trung tâm.',
  'black:Nf6': 'Phát triển Mã cánh vua có nhịp tấn công trực tiếp vào tốt e4 của Trắng.',
  'black:Ng6': 'Đưa Mã sang g6 củng cố vững chắc tốt e5, bảo vệ thành Vua và chuẩn bị nhảy f4.',
  'black:Nh5': 'Mở đường cho tốt f7 đẩy lên …f5 và nhắm sẵn tiền đồn vàng f4 bên cánh vua Trắng.',
  'black:Nxc3': 'Đổi Mã ăn tốt c3 làm tan rã cặp tốt trung tâm d4–c3 của Trắng.',
  'black:Nxd5': 'Ăn lại tốt d5 bằng Mã, đặt Mã ở trung tâm mở đường cho Hậu và Tượng.',
  'black:Nxe4': 'Chớp lấy tốt trung tâm e4 khi Mã c3 đang bị Tượng b4 ghim cứng vào Vua Trắng!',
  'black:O-O': 'Nhập thành sớm bảo vệ Vua an toàn và đưa Xe f8 sẵn sàng hoạt động trên cột f/e.',
  'black:Qc7': 'Đưa Hậu lên c7 kết nối hai Xe, tăng bảo vệ e5 và kiểm soát tốt trục trung tâm.',
  'black:Qd5': 'Đưa Hậu chiếm tâm bàn cờ d5 tấn công lại Mã g5 và kiểm soát toàn bộ bàn cờ trong biến Max Lange.',
  'black:Qd6': 'Giữ Hậu chủ động ở d6 bảo vệ các ô yếu trung tâm và phối hợp với hai Xe.',
  'black:Qd7': 'Đưa Hậu lên d7 giữ chặt điểm yếu b7/c6 và mở đường cho Xe cánh hậu tham chiến.',
  'black:Qe6': 'Đặt Hậu trung tâm e6 tranh quyền kiểm soát cột e mở và hỗ trợ đẩy tốt phản kích.',
  'black:Qxc6': 'Ăn lại bằng Hậu giữ cấu trúc tốt cánh hậu nguyên vẹn không bị tốt chồng.',
  'black:Qxf5': 'Đổi Hậu chủ động để chuyển về tàn cuộc cân bằng mà Xe Đen dễ xâm nhập hàng 2.',
  'black:Rad8': 'Đưa Xe cánh hậu lên cột d gây sức ép trực diện vào tốt trung tâm của Trắng.',
  'black:Rb8': 'Đặt Xe vào cột b nửa mở phản công thẳng vào tốt b2 và gây áp lực lên Tượng b5!',
  'black:Re2': 'Cắm Xe thẳng xuống hàng 2 — tạo thế Xe siêu tích cực tấn công toàn bộ tốt gốc của Trắng!',
  'black:Re8': 'Đưa Xe lên cột e gia cố tốt e5 và chuẩn bị đẩy …d5 mở trung tâm.',
  'black:Rf8': 'Đưa Xe ra cột f nửa mở tạo phản công trực diện dọc trục f khi Vua Đen đã chạy sang e7.',
  'black:Rfe8': 'Tập trung Xe thứ hai lên cột e mở tranh giành quyền kiểm soát trục chính.',
  'black:Rxe6': 'Ăn lại Tượng bằng Xe giữ cấu trúc tốt nguyên vẹn nhưng mở ra tiền đồn f5 cho Mã Trắng!',
  'black:Rxe8': 'Ăn lại Xe giữ quyền kiểm soát cột e mở, không để Trắng độc chiếm trục trung tâm.',
  'black:a5': 'Khóa cứng cấu trúc cánh hậu sau khi Trắng đi a4, ngăn tuyệt đối đòn b4 của Trắng.',
  'black:a6': 'Mở sẵn ô rút lui a7 cho Tượng c5 để không bao giờ bị bẫy bởi tốt cánh hậu Trắng.',
  'black:b5': 'Đòn phản kích táo bạo biến Ulvestad/Fritz: đuổi thẳng Tượng c4 để cướp thế chủ động!',
  'black:bxc6': 'Ăn lại bằng tốt b để mở cột b cho Xe, đuổi Tượng b5 và củng cố tốt trung tâm d5.',
  'black:c6': 'Đuổi Tượng Trắng khỏi b5 để giành nhịp phát triển và chuẩn bị phản kích trung tâm d5.',
  'black:cxb5': 'Đen tham ăn Tượng b5 — để hở hoàn toàn đường chéo dài cho Hậu f3 ăn Xe góc a8!',
  'black:cxd5': 'Ăn lại bằng tốt c giữ cặp tốt trung tâm vững chắc và mở đường cho Mã/Xe cánh hậu.',
  'black:d5': 'Đòn phản công trung tâm cốt lõi của Đen: cắt đường Tượng c4 và mở toang ván cờ.',
  'black:d6': 'Củng cố vững chắc tốt e5 và giải phóng Tượng c8 phát triển tự do.',
  'black:dxc3': 'Đen ăn tiếp tốt c3 (Phòng thủ mạo hiểm Evans) — chấp nhận chậm phát triển để giữ thêm tốt.',
  'black:dxc4': 'Ăn Tượng c4 nhận vật chất trong biến Max Lange trước khi co quân về phản kích.',
  'black:e4': 'Đẩy tốt e4 đuổi Mã f3 khỏi ô đẹp, chia cắt quân Trắng và cướp không gian trung tâm!',
  'black:e5': 'Đáp trả trực diện chiếm trung tâm và kiểm soát ô d4.',
  'black:exd4': 'Ăn tốt d4 phá tan trung tâm Trắng trước khi tung nước chiếu …Bb4+ phản công.',
  'black:f5': 'Mở đòn phản công cánh vua trên cột f nửa mở — vũ khí lợi hại nhất khi Đen có thế f-file!',
  'black:fxe6': 'Ăn lại bằng tốt f để MỞ THÔNG CỘT F cho Xe f8 và tăng lực bảo vệ ô trung tâm d5!',
  'black:h6': 'Ngăn quân Trắng nhảy g5 ghim hoặc công f7, đồng thời tạo ô thoát an toàn cho Vua Đen.',
  'black:Be7': 'Phòng thủ chắc chắn — giữ Tượng ở e7 che chắn trục e và chuẩn bị nhập thành an toàn.',
  'black:Bg4': 'Đen đưa Tượng lên ghim Mã f3 vào Hậu d1, gây áp lực gián tiếp vào trung tâm.',
  'black:Bh5': 'Đen giữ nguyên thế ghim lên Mã f3 sau khi bị h3 hỏi thăm (cẩn thận bẫy Légal Nxe5!).',
  'black:Bxa1': 'Đen tham ăn Xe góc a1 — mở toang đường cho Trắng tung đòn công Bxf7+ chí mạng!',
  'black:Bxd1': 'Đen mắc bẫy tham ăn Hậu d1 trong đòn Légal — lập tức dính chiếu bí 2 nước Bxf7+ Ke7 Nd5#!',
  'black:Ke6': 'Vua Đen buộc tiến lên e6 (biến chính Gan Chiên) để giữ Mã d5 đang bị ghim kép.',
  'black:Ke8': 'Vua Đen lùi về e8 giữ chặt cấu trúc nhưng mất hoàn toàn quyền nhập thành.',
  'black:Kf8': 'Vua Đen chạy sang f8 tránh chiếu, tự nhốt Xe h8 trong góc.',
  'black:Kg8': 'Vua Đen rút về g8 trốn chiếu nhưng để lộ Mã d5 rơi vào thế mất quân.',
  'black:Kh7': 'Vua Đen lùi sang h7 tránh đường chiếu cột g nhưng hở sườn trước đòn công cánh vua.',
  'black:Kxf7': 'Vua Đen buộc ăn Mã f7 trong đòn Gan Chiên, tự phơi mình trước Hậu Qf3+.',
  'black:Ng4': 'Đen đưa Mã sang g4 chuẩn bị giăng bẫy Cần Câu (…h5) hoặc áp lực vào f2.',
  'black:Nge7': 'Đen phát triển Mã qua e7 thay vì f6 để giữ đường đẩy …f5 phản công cánh vua.',
  'black:Nxb4': 'Đen ăn tốt Gambit Evans bằng Mã, cố giữ chất nhưng để Trắng xây trung tâm c3–d4 siêu nhanh.',
  'black:Qe7': 'Đen đưa Hậu lên e7 vừa bảo vệ tốt e5 vừa chuẩn bị tháo ghim trục giữa.',
  'black:Qf6': 'Đen kéo Hậu ra f6 vừa phản kích cánh vua vừa canh ô f7/d4.',
  'black:g6': 'Đen đẩy tốt g6 chặn Hậu/Mã Trắng nhưng làm yếu các ô đen quanh thành Vua (cẩn thận Bxh6!).',
  'black:h5': 'Bẫy Cần Câu (Fishing Pole)! Đen dụ Trắng ăn hxg4?? để mở toang cột h cho Xe h8 và Hậu h4!',
}

const exactNotes: Record<string, string> = {
  'white:Qb3 Bxa1:Bxf7+':
    'Bỏ mặc Xe a1 làm mồi nhử! Bxf7+ phá tan thành Vua Đen và mở màn cho Bg5 dồn ép chí mạng.',
  'white:Bxb4 Nxb4:Bxf7+':
    'Đòn trừng phạt …Nxe4! Thí Tượng f7 kéo Vua Đen ra rồi chiếu đôi Qb3+ đòi lại Mã b4.',
  'white:Qb3 Nb6:Bxf7+':
    'Phạt ngay nước …Nb6 bỏ ngỏ f7! Hậu b3 và Tượng c4 phối hợp phá nát thành Vua Đen.',
  'white:dxe5 Ng4:Bxf7+':
    'Phạt ngay nước lùi …Bb6 và …Ng4! Thí Tượng f7 mở màn cho Ng5+ và Qxg4.',
  'white:Ng5 Bc5:Bxf7+':
    'Tránh bẫy Traxler (Nxf7?? Bxf2+!) — ăn Bxf7+ có chiếu trước để giữ ưu thế an toàn.',
  'white:Bxf7+ Ke7:Bb3':
    'Rút Tượng về b3 an toàn khỏi tầm tấn công, giữ vững ưu thế sau khi Vua Đen đã kẹt ở e7.',
  'white:Qf3 Rb8:Be2':
    'Rút Tượng b5 về e2 kịp thời tránh bị …cxb5 bắt quân sau khi Xe Đen ra b8 hỗ trợ.',
  'white:Ng3 Be6:Bxe6':
    'Đổi Tượng ở e6 trước để loại bỏ quân kiểm soát ô f5 — dọn sạch đường cho Mã g3 nhảy Nf5!',
  'white:h3 Bh5:Nxe5':
    'Đòn thí Hậu kinh điển Légal! Nếu Đen ham ăn …Bxd1?? sẽ dính ngay Bxf7+ Ke7 Nd5# chiếu bí!',
  'white:exd5 cxd5:Nxe5':
    'Chớp lấy tốt trung tâm e5 sau khi cấu trúc trung tâm mở toang, giữ quân Mã ở vị trí thống trị.',
  'white:dxc6 bxc6:Qf3':
    'Biến Hậu Qf3 chống Polerio: bảo vệ tốt e4, gây sức ép lên tốt cô lập c6 và nhắm thẳng Xe a8 trên đường chéo dài.',
  'white:Nxc6 Qxc6:Qf3':
    'Đưa Hậu lên f3 kiểm soát cột f và liên kết hai Xe chuẩn bị tranh cột e mở.',
  'white:O-O Bg4:h3':
    'Hỏi ý ngay Tượng g4 đang ghim Mã f3 — buộc Tượng phải đổi hoặc lùi về h5.',
  'white:Nc3 Bg4:h3':
    'Hỏi ý ngay Tượng g4 đang ghim Mã f3 — buộc Tượng phải đổi hoặc lùi về h5.',
  'white:Re1+ Be6:Ng5':
    'Dồn hỏa lực đánh thẳng Tượng e6 đang bị Xe e1 ghim cứng vào Vua Đen trên cột e!',
  'white:exd5 Nxd5:Qb3':
    'Tạo sức ép kép lên điểm yếu b7 và trực tiếp đe dọa Mã trung tâm d5 cùng f7!',
  'white:cxd4 Bb4+:Nbd2':
    'Chắn chiếu bằng Mã d2 (biến cổ điển) — giữ nguyên Tượng c1 và sẵn sàng phản kích d5 nếu Đen ăn e4.',
  'black:Nxd5 Qb3:Na5':
    'Đánh lạc hướng Hậu b3 khỏi ô f7 và đuổi Tượng c4 — nhưng ở đây lại mở đường cho đòn chiếu đôi Qb5+!',
  'black:d5 exd5:Na5':
    'Biến chính Polerio: không vội …Nxd5?? (dính Gan Chiên Nxf7!), mà lập tức đuổi Tượng c4 giành nhịp!',
  'black:Bxd5 exd5:Ne7':
    'Chuyển Mã sang e7 chuẩn bị nhảy lên g6/f5 hoặc lấy lại tốt d5 một cách thoải mái.',
  'black:a6 Bb3:Ne7':
    'Xoay Mã sang cánh vua (Ne7–Ng6) để chuẩn bị đẩy …f5 hoặc giữ chặt ô f4/e5.',
  'black:Bxc3 Qb3:d5':
    'Chặn đứng đường chéo b3–f7 của Hậu và Tượng Trắng, đồng thời phản kích ngược Tượng c4!',
  'black:Nxe4 Nxe4:d5':
    'Đòn chĩa đôi trung tâm! Tốt d5 tấn công đồng thời cả Tượng c4 lẫn Mã e4 để đòi lại quân ngay lập tức!',
  'black:bxc6 Bb3:d5':
    'Phản công mở trung tâm bằng …d5, thách thức tốt e4 và giải phóng toàn bộ quân Đen!',
  'black:Nf6 Nc3:Nxe4':
    'Đòn chĩa trung tâm: đổi Mã ăn tốt e4 để nếu Trắng ăn lại Nxe4 thì tung …d5 chĩa đôi Tượng c4 và Mã e4!',
  'black:Bb6 a4:a6':
    'Mở sẵn ô rút lui a7 cho Tượng b6 để không bị tốt Trắng dồn ép ở cánh hậu.',
  'black:Nc6 Bc4:a6':
    'Đen chơi …a6 khá chậm — mở cơ hội cho Trắng chiếm ngay trung tâm bằng d4!',
  'black:Bxd1 Bxf7+:Ke7':
    'Vua Đen buộc chạy lên e7 tránh chiếu, nhưng ngay lập tức dính Nd5# chiếu bí kiểu Légal!',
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
