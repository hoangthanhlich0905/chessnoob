# Hướng dẫn cho Agent khi phát triển ChessNoob

## 1. Định vị sản phẩm & ngôn ngữ
- **ChessNoob** là web app học cờ vua miễn phí (PWA cài được từ Chrome, dùng được ngoại tuyến) bằng tiếng Việt, thiết kế cho người **đã biết chơi cờ** muốn bứt phá lên 2000+ Elo.
- **Không** thêm bài dạy luật vỡ lòng, **không** gắn nhãn Elo lên bài học.
- Giao tiếp với người dùng bằng tiếng Việt tự nhiên, ngắn gọn, đi thẳng vào vấn đề.

## 2. Chống text slop & giữ giao diện gọn sạch
- **Slide mở đầu, slide giới thiệu học phần, màn thiết lập và tooltip**: chỉ nói ngắn gọn (1–2 câu) về **lợi ích thực tế trên bàn cờ** (giải quyết lỗi gì, chơi hay hơn chỗ nào).
- **Tuyệt đối không phô trương / liệt kê mọi tính năng** trong slide mở đầu hay tiêu đề bước. Các tùy chọn phụ (ví dụ: Duolingo Chess) chỉ xuất hiện đúng ở ô tick của nó trong phần thiết lập — **không** lôi lên slide mở đầu hay tiêu đề bước.
- **Không giải thích những thứ hiển nhiên trên giao diện** (màu nút, "bấm vào đây để..." khi nút/thẻ đã tự rõ nghĩa).
- Riêng **modal hướng dẫn khi người dùng bấm vào một mục trong Kế hoạch** (`src/content/plan/guides.ts`): cần ghi rõ *Mục này là gì*, *Vì sao giúp tăng Elo*, *Các bước thực hiện*, *Sai lầm cần tránh* — ngắn gọn, thực dụng, không độn chữ.

## 3. Quy tắc bắt buộc khi thêm hoặc sửa Khai cuộc
- **Giải thích bản chất (Nhân → Quả), cấm học vẹt**: không viết các câu sáo rỗng chung chung cho mọi thế cờ (kiểu *"rút tượng tránh bị đuổi"* mà không nói Đen sắp đẩy tốt nào / nhảy mã nào). Mỗi bước học phải cho thấy rõ **đối thủ vừa đi nước gì với ý đồ gì** (`lastOpp` ngay trên phần giải thích trong `OpeningLearnView.tsx`) và **vì sao mình đáp nước này** (nếu không đi sẽ bị đe dọa gì, mở đường gì) bằng tiếng Việt đời thường, dễ hiểu.
- **Trực quan trên bàn cờ sạch & đúng ngữ cảnh**: mọi đe dọa, quân bảo vệ hay kế hoạch nhắc trong lời giải thích phải vẽ trực tiếp bằng `visuals: OpeningVisual[]` (`src/content/openings/visuals.ts`) kèm `label` tiếng Việt tự nhiên (không nối đuôi ký hiệu tọa độ kiểu `b3→f7` thừa thãi lên chip). Trong `cleanVisuals`: **không vẽ hình vuông/huy hiệu đứng riêng đè lên ô đích trống** của mũi tên nước cần đi, và **không vẽ mũi tên từ ô đích trống băng ngược xuyên qua quân đang đứng ở ô xuất phát**; ưu tiên vẽ mũi tên đe dọa thực tế của đối thủ (ví dụ `b7→b5`, `c6→a5` trước `7.Bb3`).
- **Slide & hướng dẫn Khai cuộc viết khái quát**: trong `src/content/guides/stories.ts`, `src/content/guides/help.ts` và `src/features/openings/Lobby.tsx`, luôn viết chung cho kho khai cuộc (nhiều khai cuộc cả Trắng lẫn Đen), **không** viết bó hẹp vào riêng Khai cuộc Ý.
- **Mở khóa khai cuộc tuần tự tự động**: không gắn điều kiện khóa chéo từ các học phần `Lộ trình` lên chương khai cuộc (`src/content/unlock-rules.ts`); hoàn thành chương khai cuộc trước sẽ tự mở ngay chương tiếp theo.
- **Chỉ rõ, không tele lùi & diễn hoạt tua ngược khi rẽ nhánh**:
  - `branchStart` (`src/engine/opening-drill.engine.ts`) phải đặt người học **đúng tại điểm rẽ nhánh** (`div.ply` nếu đến lượt mình rẽ, `div.ply + 1` nếu đối thủ vừa rẽ) — **không** tự kéo lùi về nước cũ trước điểm rẽ nhánh, và ưu tiên so với biến cùng bài hoặc bài gốc đầu tiên giới thiệu nhánh đó (không so với bài phụ/thử thách về sau).
  - Tuyệt đối dùng **"nhập thành ngắn"** / **"nhập thành dài"** cho `O-O` / `O-O-O` (không bao giờ viết `"vua g8"` / `"vua g1"`).
  - Khi vào chế độ học một biến rẽ nhánh (`src/features/exercises/OpeningDrillView.tsx`), **bắt buộc** diễn hoạt trực tiếp trên bàn cờ theo nhịp `Biến trước → Tua ngược quân về ô cũ → Chơi nước rẽ nhánh mới` kèm mũi tên chỉ hướng, phụ đề rõ (`Trong trường hợp Trắng/Đen ...`), nút `Bỏ qua` và nút `Tua lại` (tôn trọng `lowMotion` và không tự chạy khi đang ở chế độ `Luyện thuộc`).
- **Bắt buộc chia 2 giai đoạn cho MỌI bộ khai cuộc (chống học thụ động / học vẹt chuỗi nước)**:
  1. **Giai đoạn 1 — Hình cờ & Biến nền tảng (`lines`)**: Dạy hình cờ cốt lõi, các nhánh phản hồi phổ biến và bẫy sớm. Hỗ trợ chế độ **Tự đoán** (`OpeningDrillView.tsx`: ẩn mũi tên đáp án nhưng giữ nguyên nước đối thủ vừa đi + mũi tên đe dọa trực quan để người học tự suy luận trước khi xem đáp án). Không tạo thẻ ôn tập FSRS cho khai cuộc.
  2. **Giai đoạn 2 — Chiến lược Trung cuộc & Thực chiến Khai cuộc (`activities`, KHÔNG dùng kiểu kéo theo mũi tên)**: Sau khi học thuộc hình cờ, **BẮT BUỘC** có ít nhất 2 chương thực chiến chủ động (tối thiểu 8 bài) bao phủ trọn 5 trụ cột của chính khai cuộc đó:
     - **Ý tưởng tấn công chuyên sâu**: mục tiêu công phá, đòn phá tốt trung tâm/cánh, đòn thí quân mẫu mực và đòn chiến thuật đặc trưng sau nước 8–15.
     - **Ý tưởng phòng thủ & Phòng ngừa**: đọc rõ đối thủ định phản công ở đâu, nước phòng ngừa (prophylaxis) trước khi bị đánh, và cách né bẫy chí mạng (`blunder-timer`).
     - **Cải thiện quân, Xoay quân & Đổi quân**: tuyến xoay quân kinh điển (reroute), giữ quân "vàng", đổi quân "xấu", nhận diện tiền đồn (`board-spotter`, `compare-moves`, `priority-sort`).
     - **Điểm yếu cố hữu & Lưu ý sống còn**: chỉ thẳng điểm yếu cấu trúc của chính khai cuộc đang học và lỗi hay gặp nhất khiến vỡ trận ngay khi bước vào trung cuộc.
     - **Tàn cuộc đặc thù, Ván mẫu Đại kiện tướng & Thực chiến máy cờ**: kết hợp đa dạng bài tập chủ động (`board-quiz`, `compare-moves`, `board-spotter`, `tactical-puzzle`, `blunder-timer`, `priority-sort`, `real-intuition`, `guess-move`, `live-stockfish`) cùng cẩm nang đọc ngắn gọn có cấu trúc (`Nguyên tắc`, `Cách thực hiện`, `Sai lầm hay gặp`, `Mẹo nhớ`).
- **Chuẩn lý thuyết & kiểm định Stockfish cho Khai cuộc**: mọi biến khai cuộc, đòn chiến thuật, câu `compare-moves` và `blunder-timer` trong cả Giai đoạn 1 và Giai đoạn 2 phải được kiểm bằng Stockfish 17.1 để không có nước blunder, không dừng cụt ở nước của đối thủ khi đến lượt mình xử lý, không tạo nhánh giả do đảo thứ tự nước không cần thiết giữa các bài liên tiếp, và **không trùng lặp nguyên văn** chuỗi nước đi hay thế bài tập giữa hai bài khác nhau.

## 4. Không tự chế lại tính năng nền tảng khác đã làm vượt trội
- Không thêm lại các tính năng thừa đã loại bỏ: dạy luật vỡ lòng (`/basics`), khởi động chiếu bí 1 nước ngẫu nhiên, widget luyện tọa độ sơ sài (`vision-gym`), đấu Stockfish từ nước 1, hay phòng giải đề tách rời lộ trình.
- Những mảng Lichess / Chess.com đã làm tốt nhất (Puzzle Streak/Themes, luyện tọa độ 30 giây, chơi ván chậm, phân tích engine cả ván) chỉ tích hợp vào **Chế độ Kế hoạch** bằng liên kết trực tiếp, đồng bộ Elo/lịch sử ván đấu và lưu kết quả tự ghi (điểm/thời gian, hậu kiểm 3 bước).

## 5. Chuẩn dữ liệu cờ, bàn cờ & kỹ thuật UI
- Mọi thế cờ (FEN, chuỗi SAN, đòn chiến thuật, khai cuộc) **phải** hợp lệ tuyệt đối với `chess.js` strict SAN và được kiểm chứng chiến thuật bằng Stockfish 17.1 có sẵn tại `node_modules/stockfish/src/stockfish-17.1-lite-single-03e3232.js`.
- Không lặp thế cờ giữa các bài; không dùng lời giải thích mẫu chung chung.
- **Chuẩn `ChessBoard` (`src/shared/components/ChessBoard.tsx`) — chống đơ chạm & chống giật quân**:
  - Tuyệt đối **không** gắn `ResizeObserver -> api.redrawAll()` (làm mất state chọn/kéo khi đang chạm trên mobile).
  - Luôn xóa cache tọa độ `api.current?.state.dom.bounds.clear()` ở `touchstart`/`mousedown` (capture), `animationend` của `.arena`/`.routeStage`, khi đổi góc nhìn, và trước `pick`; đồng thời hủy kéo kẹt trên `touchcancel`/`blur`.
  - Bật `blockTouchScroll: true`, đặt `draggable.distance` lớn hơn trên cảm ứng (`coarse ? 12 : 4`), và **không** dùng `translateY` animation trên `.arena` (gây lệch hit-box sau mount).
  - Truyền `fen`, `orientation`, `autoShapes` ngay lúc khởi tạo `Chessground(...)` và tách riêng effect cập nhật thế cờ khỏi effect cập nhật `autoShapes`; tắt animation khi thay đổi `> 4` ô hoặc lật bàn cờ để quân không bao giờ giật cả bàn lúc mở bài / xem lại (`Replay`).
- **Chuẩn `Tour` hướng dẫn sau mở đầu (`src/features/welcome/Tour.tsx`, `guidance.css`)**:
  - Dùng `visualViewport` và trừ đúng chiều cao thanh điều hướng đáy (`.nav`) trên mobile; căn đích (`snapTarget`) vào khung nhìn an toàn, theo dõi dịch chuyển layout bất đồng bộ (`ResizeObserver` + `MutationObserver` + `scroll`) khi đồng bộ Lichess/Chess.com, và khóa tràn ngang bằng `html.guiding` để `.tourCard` không bao giờ lệch khỏi màn hình.
- **CSS selector an toàn cho icon SVG**: không dùng descendant selector chung chung kiểu `.route .line svg:last-child` (sẽ đè màu lên `<Check />` bên trong `.num.done`); luôn dùng direct-child selector (`.route .line > svg:last-child`) khi muốn nhắm riêng mũi tên ở cuối hàng.
- `Pop` (`src/shared/ui.tsx`) luôn render qua portal ra `document.body`, giữ focus trap và đóng lớp trên cùng bằng `Escape`.
- Khi ghi lỗi từ phiếu Hậu kiểm vào `mistakes`, giữ tiền tố `rev:` để bộ thống kê (`src/engine/plan.engine.ts`) không đếm trùng một ván thành 2 lần.
- Giữ nhất quán ngôn ngữ thị giác hiện tại (phong cách giấy in/mộc bản, tài nguyên `public/prints/*.webp`, CSS trong `src/shared/styles/`), kiểm tra không tràn ngang hay gãy chữ nút trên mobile.

## 6. Kiểm thử & triển khai
- Không sửa tay `src/content/catalog.generated.json` (tự sinh lại khi chạy `npm run verify` / `npm run build`).
- Trước khi chốt bất kỳ thay đổi nào, luôn chạy đủ:
  ```sh
  npm test && npm run build
  ```
- Sau khi test, kiểm định dữ liệu (`errors: 0`), `tsc --noEmit` và build PWA xanh 100%: `git commit`, `git push origin main` và theo dõi workflow GitHub Actions (`ChessNoob Pages`) deploy thành công.
