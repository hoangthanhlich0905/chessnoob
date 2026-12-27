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
- **Không chỉ nói bằng chữ**: khi thêm khai cuộc mới hoặc chỉnh nước đi (`OpeningMoveStep` trong `src/types/opening.types.ts`), **không được** chỉ vẽ mỗi mũi tên nước cần đi. Mọi đe dọa, quân bảo vệ, ô yếu, đòn ghim hay kế hoạch được nhắc đến trong `goal` / `thinking` **phải được trực quan hóa trực tiếp trên bàn cờ** bằng `visuals: OpeningVisual[]` (qua `src/content/openings/visuals.ts` và bổ sung thủ công khi cần):
  - `kind: 'threat'` (đỏ): đe dọa tấn công, mục tiêu yếu, quân bị ăn/ghim (`badge: '!' | 'x'`).
  - `kind: 'control'` (xanh lá): ô kiểm soát, quân bảo vệ, che chắn (`badge: 'shield' | 'star'`).
  - `kind: 'plan'` (xanh lam): kế hoạch tiếp theo, điều quân, mở cột/đường chéo (`badge: '1' | '2' | '3'`).
- Mỗi `OpeningVisual` phải có `label` ngắn gọn để hiển thị chip chú giải tương tác (hover/chạm làm nổi bật đúng ô/mũi tên đó). `scripts/core.test.ts` đang kiểm tra 100% nước đi khai cuộc đều có `visuals` và `label`.
- **Slide & hướng dẫn Khai cuộc viết khái quát**: trong `src/content/guides/stories.ts`, `src/content/guides/help.ts` và `src/features/openings/Lobby.tsx`, luôn viết chung cho kho khai cuộc (nhiều khai cuộc cả Trắng lẫn Đen), **không** viết bó hẹp vào riêng Khai cuộc Ý.
- **Mở khóa khai cuộc tuần tự tự động**: không gắn điều kiện khóa chéo từ các học phần `Lộ trình` lên chương khai cuộc (`src/content/unlock-rules.ts`); hoàn thành chương khai cuộc trước sẽ tự mở ngay chương tiếp theo.
- **Chỉ rõ & diễn hoạt tua ngược khi rẽ nhánh giữa các biến**: mọi biến khai cuộc và dropdown chọn biến đều phải cho thấy rõ sự khác biệt với biến/bài trước qua `describeBranch` & `variantTag` (`src/engine/opening-drill.engine.ts`). Khi vào chế độ học một biến rẽ nhánh (`src/features/exercises/OpeningDrillView.tsx`), **bắt buộc** diễn hoạt trực tiếp trên bàn cờ theo nhịp `Biến trước → Tua ngược quân về ô cũ → Chơi nước rẽ nhánh mới` kèm mũi tên chỉ hướng, phụ đề rõ (`Trong trường hợp Trắng/Đen đi [quân] vào [ô] (...) thay vì ...`), nút `Bỏ qua` và nút `Tua lại` (tôn trọng `lowMotion` và không tự chạy khi đang ở chế độ `Luyện thuộc`).
- **Chuẩn lý thuyết & kiểm định Stockfish cho Khai cuộc**: mọi biến khai cuộc (kể cả biến phụ, gambit, bẫy) phải được kiểm bằng Stockfish 17.1 để không có nước blunder, không dừng cụt ở nước của đối thủ khi đến lượt mình xử lý, và **không trùng lặp nguyên văn** chuỗi nước đi giữa hai bài khác nhau.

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
