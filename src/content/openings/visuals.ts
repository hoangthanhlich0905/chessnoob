import { Chess, type Move, type Square } from 'chess.js'
import type { Side } from '@models/chess.types'
import type { OpeningVisual } from '@models/opening.types'

export interface VisualContext {
  before: Chess
  after: Chess
  move: Move
  mover: Side
  prev2: string
  goal: string
}

type VisualBuilder = (ctx: VisualContext) => OpeningVisual[]

const SQ = /^[a-h][1-8]$/

function hasPiece(
  board: Chess,
  sq: string,
  color?: 'w' | 'b',
  type?: 'p' | 'n' | 'b' | 'r' | 'q' | 'k',
) {
  if (!SQ.test(sq)) return false
  const p = board.get(sq as Square)
  if (!p) return false
  if (color && p.color !== color) return false
  if (type && p.type !== type) return false
  return true
}

function findKing(board: Chess, color: 'w' | 'b'): string | undefined {
  for (const row of board.board()) {
    for (const cell of row) {
      if (cell && cell.type === 'k' && cell.color === color) return cell.square
    }
  }
  return undefined
}

function sqCoords(sq: string): [number, number] {
  return [sq.charCodeAt(0) - 97, Number(sq[1]) - 1]
}

// Kiểm tra điểm M có nằm đúng giữa đoạn thẳng A -> B (cùng hàng/cột/đường chéo) hay không.
function isStrictlyBetween(a: string, b: string, m: string): boolean {
  if (a === m || b === m) return false
  const [ax, ay] = sqCoords(a)
  const [bx, by] = sqCoords(b)
  const [mx, my] = sqCoords(m)
  const dx1 = bx - ax,
    dy1 = by - ay
  const dx2 = mx - ax,
    dy2 = my - ay
  if (dx1 * dy2 !== dy1 * dx2) return false
  const dot = dx2 * dx1 + dy2 * dy1
  return dot > 0 && dot < dx1 * dx1 + dy1 * dy1
}

function cleanVisuals(
  list: OpeningVisual[],
  move?: Move,
  after?: Chess,
): OpeningVisual[] {
  const seen = new Set<string>()
  const out: OpeningVisual[] = []
  const fallback: OpeningVisual[] = []
  const allowDestHighlight = Boolean(move?.captured || after?.isCheckmate())
  for (const v of list) {
    if (!SQ.test(v.to)) continue
    let from = v.from && SQ.test(v.from) && v.from !== v.to ? v.from : undefined
    // Không vẽ mũi tên xuất phát từ ô đích đang trống (move.to) băng ngược xuyên qua chính quân đang đứng ở move.from
    if (
      from &&
      move &&
      from === move.to &&
      isStrictlyBetween(from, v.to, move.from)
    ) {
      from = move.from
      if (from === v.to) continue
    }
    const item = from
      ? { ...v, from }
      : { kind: v.kind, to: v.to, badge: v.badge, label: v.label }
    const key = `${v.kind}|${from ?? ''}|${v.to}`
    if (seen.has(key)) continue
    seen.add(key)
    fallback.push(item)
    // Không vẽ ô vuông / huy hiệu đứng riêng đè lên đầu mũi tên nước đi chính (khi ô đích đang trống)
    if (!from && move && v.to === move.to && !allowDestHighlight) continue
    out.push(item)
  }
  return out.length ? out : fallback
}

const exactVisuals: Record<string, VisualBuilder> = {
  'white:O-O a6:Bb3': ({ before }) => [
    ...(hasPiece(before, 'b7', 'b', 'p')
      ? [
          {
            kind: 'threat' as const,
            from: 'b7',
            to: 'b5',
            badge: '!' as const,
            label: 'Đen sắp đẩy tốt b5 đuổi Tượng',
          },
        ]
      : []),
    ...(hasPiece(before, 'c6', 'b', 'n')
      ? [
          {
            kind: 'threat' as const,
            from: 'c6',
            to: 'a5',
            badge: 'x' as const,
            label: 'Đen dọa nhảy Mã a5 đổi Tượng',
          },
        ]
      : []),
    {
      kind: 'plan',
      from: 'b3',
      to: 'c2',
      badge: 'star',
      label: 'Lùi trước về b3 để còn ô trốn c2',
    },
  ],
  'white:O-O a6:a4': ({ before }) => [
    ...(hasPiece(before, 'b7', 'b', 'p')
      ? [
          {
            kind: 'threat' as const,
            from: 'b7',
            to: 'b5',
            badge: '!' as const,
            label: 'Đen định đẩy tốt b5 đuổi Tượng',
          },
        ]
      : []),
    {
      kind: 'control',
      from: 'a4',
      to: 'b5',
      badge: 'shield',
      label: 'Tốt a4 khóa cứng ô b5',
    },
    {
      kind: 'plan',
      from: 'c4',
      to: 'a2',
      badge: 'star',
      label: 'Mở sẵn ô trốn a2 cho Tượng',
    },
  ],
  'white:Bb3 Na5:Bc2': () => [
    {
      kind: 'threat',
      from: 'a5',
      to: 'b3',
      badge: '!',
      label: 'Mã Đen đòi đổi mất Tượng b3',
    },
    {
      kind: 'plan',
      from: 'c2',
      to: 'h7',
      badge: 'star',
      label: 'Giữ sống Tượng Ý trên đường chéo vàng',
    },
  ],
  'white:Re1 O-O:h3': ({ before }) => [
    ...(hasPiece(before, 'c8', 'b', 'b')
      ? [
          {
            kind: 'threat' as const,
            from: 'c8',
            to: 'g4',
            badge: '!' as const,
            label: 'Ngăn Tượng Đen xuống g4 ghim Mã',
          },
        ]
      : [
          {
            kind: 'control' as const,
            from: 'h3',
            to: 'g4',
            badge: 'shield' as const,
            label: 'Khóa ô g4 không cho quân Đen ghim',
          },
        ]),
    {
      kind: 'control',
      to: 'f3',
      badge: 'shield',
      label: 'Giữ Mã f3 tự do bảo vệ trung tâm',
    },
  ],
  'white:a4 a5:Re1': () => [
    {
      kind: 'plan',
      to: 'b5',
      badge: 'star',
      label: 'Ô b5 bỏ trống vĩnh viễn sau khi Đen đẩy a5',
    },
    {
      kind: 'control',
      from: 'e1',
      to: 'e4',
      badge: 'shield',
      label: 'Xe e1 giữ vững trục giữa e4',
    },
  ],
  'white:Ng3 Be6:Bxe6': () => [
    {
      kind: 'threat',
      from: 'e6',
      to: 'f5',
      badge: 'x',
      label: 'Xóa quân Tượng đang canh giữ ô f5',
    },
    {
      kind: 'plan',
      from: 'g3',
      to: 'f5',
      badge: 'star',
      label: 'Mở đường cho Mã g3 nhảy f5',
    },
  ],
  'white:Bc4 Nd4:Nxd4': () => [
    {
      kind: 'threat',
      from: 'd8',
      to: 'g5',
      badge: '!',
      label: 'Tránh bẫy 4.Nxe5?? Qg5! đánh g2',
    },
    {
      kind: 'control',
      to: 'd4',
      badge: 'shield',
      label: 'Đổi ngay Mã phá bẫy và hơn nhịp',
    },
  ],
  'white:Qxb7 Na5:Qb5+': () => [
    { kind: 'threat', from: 'b5', to: 'e8', badge: '!', label: 'Chiếu Vua Đen' },
    { kind: 'threat', from: 'b5', to: 'c5', badge: 'x', label: 'Bắt sống Tượng c5' },
    { kind: 'threat', from: 'b5', to: 'a5', badge: 'x', label: 'và Mã a5 cùng lúc!' },
  ],
  'white:Bxb4 Nxb4:Bxf7+': () => [
    { kind: 'threat', from: 'f7', to: 'e8', badge: '!', label: 'Phá lá chắn kéo Vua Đen ra' },
    { kind: 'plan', from: 'd1', to: 'b3', badge: 'star', label: 'Kế tiếp Qb3+ chiếu đôi bắt Mã b4' },
  ],
  'white:Qf3 Rb8:Be2': () => [
    { kind: 'threat', from: 'c6', to: 'b5', badge: '!', label: 'Tốt c6 dọa ăn Tượng b5' },
    { kind: 'threat', from: 'b8', to: 'b5', badge: 'x', label: 'Xe b8 vừa ra yểm trợ bắt b5' },
  ],
  'white:Qf3 cxb5:Qxa8': () => [
    { kind: 'threat', from: 'f3', to: 'a8', badge: '!', label: 'Đường chéo mở toang ăn Xe góc a8!' },
  ],
  'white:cxd4 Bb6:d5': () => [
    { kind: 'threat', from: 'd5', to: 'c6', badge: '!', label: 'Đuổi Mã c6 mất nhịp' },
    { kind: 'plan', from: 'e4', to: 'e5', badge: 'star', label: 'Chuẩn bị đẩy e5 đè trung tâm' },
  ],
  'white:Qb3 Bxa1:Bxf7+': ({ after }) => [
    { kind: 'threat', from: 'f7', to: 'e8', badge: '!', label: 'Chiếu phá thành Vua e8' },
    { kind: 'plan', from: 'c1', to: 'g5', badge: 'star', label: 'Mở màn cho Bg5 dồn ép' },
    ...(hasPiece(after, 'a1', 'b', 'b')
      ? [{ kind: 'plan' as const, to: 'a1', label: 'Bỏ mặc Xe a1 làm mồi nhử' }]
      : []),
  ],
  'white:Ng5 Bc5:Bxf7+': () => [
    { kind: 'threat', from: 'f7', to: 'e8', badge: '!', label: 'Chiếu ép Vua mất nhập thành' },
    { kind: 'control', to: 'f2', badge: 'shield', label: 'Tránh bẫy Traxler …Bxf2+!' },
  ],
  'white:Bxf7+ Ke7:Bb3': () => [
    { kind: 'control', from: 'b3', to: 'f7', badge: 'shield', label: 'Giữ đường chéo an toàn' },
    { kind: 'threat', to: 'e7', badge: '!', label: 'Vua Đen kẹt giữa bàn ở e7' },
  ],
  'white:h3 Bh5:Nxe5': () => [
    { kind: 'threat', from: 'c4', to: 'f7', badge: '!', label: 'Dọa Bxf7+ Ke7 Nd5# (Légal)' },
    { kind: 'plan', to: 'd1', badge: 'star', label: 'Thí Hậu d1 nhử …Bxd1??' },
    { kind: 'threat', from: 'e5', to: 'd7', label: 'Khóa đường thoát Vua Đen' },
  ],
  'white:exd5 cxd5:Nxe5': () => [
    { kind: 'threat', from: 'e5', to: 'f7', badge: 'x', label: 'Uy hiếp điểm yếu f7' },
    { kind: 'control', to: 'e5', badge: 'star', label: 'Mã thống trị trung tâm e5' },
  ],
  'white:dxc6 bxc6:Qf3': ({ after }) => [
    { kind: 'control', from: 'f3', to: 'e4', badge: 'shield', label: 'Bảo vệ tốt e4' },
    { kind: 'threat', from: 'f3', to: 'c6', badge: 'x', label: 'Ép tốt cô lập c6' },
    ...(hasPiece(after, 'a8', 'b', 'r')
      ? [{ kind: 'threat' as const, from: 'f3', to: 'a8', badge: '!' as const, label: 'Nhắm thẳng Xe a8' }]
      : []),
  ],
  'white:Nxc6 Qxc6:Qf3': () => [
    { kind: 'control', from: 'f3', to: 'f7', badge: 'shield', label: 'Kiểm soát trục cột f' },
    { kind: 'plan', from: 'a1', to: 'e1', badge: 'star', label: 'Kết nối hai Xe tranh cột e' },
  ],
  'white:O-O Bg4:h3': () => [
    { kind: 'threat', from: 'h3', to: 'g4', badge: '!', label: 'Hỏi ý đuổi Tượng ghim g4' },
    { kind: 'control', from: 'g4', to: 'f3', badge: 'shield', label: 'Gỡ thế ghim Mã f3' },
  ],
  'white:Nc3 Bg4:h3': () => [
    { kind: 'threat', from: 'h3', to: 'g4', badge: '!', label: 'Hỏi ý đuổi Tượng ghim g4' },
    { kind: 'control', from: 'g4', to: 'f3', badge: 'shield', label: 'Gỡ thế ghim Mã f3' },
  ],
  'white:Re1+ Be6:Ng5': () => [
    { kind: 'threat', from: 'g5', to: 'e6', badge: '!', label: 'Tấn công Tượng e6 bị ghim' },
    { kind: 'threat', from: 'e1', to: 'e8', badge: 'x', label: 'Xe e1 ghim cứng dọc cột e' },
  ],
  'white:exd5 Nxd5:Qb3': () => [
    { kind: 'threat', from: 'b3', to: 'b7', badge: 'x', label: 'Đánh điểm yếu b7' },
    { kind: 'threat', from: 'b3', to: 'd5', badge: '!', label: 'Tấn công trực tiếp Mã d5' },
    { kind: 'threat', from: 'b3', to: 'f7', label: 'Chồng áp lực lên f7' },
  ],
  'black:Nxd5 Qb3:Na5': () => [
    { kind: 'threat', from: 'a5', to: 'b3', badge: '!', label: 'Đánh lạc hướng Hậu b3' },
    { kind: 'threat', from: 'a5', to: 'c4', badge: 'x', label: 'Đuổi Tượng c4' },
    { kind: 'control', to: 'f7', badge: 'shield', label: 'Giải tỏa áp lực lên f7' },
  ],
  'black:d5 exd5:Na5': () => [
    { kind: 'threat', from: 'a5', to: 'c4', badge: '!', label: 'Đuổi ngay Tượng c4 lấy nhịp' },
    { kind: 'control', to: 'f7', badge: 'shield', label: 'Tránh bẫy Gan Chiên ở f7' },
  ],
  'black:Bxd5 exd5:Ne7': () => [
    { kind: 'plan', from: 'e7', to: 'g6', badge: '1', label: 'Xoay Mã sang g6 → f5' },
    { kind: 'plan', from: 'g6', to: 'f5', badge: '2', label: 'Nhắm ô đẹp f5' },
    { kind: 'threat', from: 'e7', to: 'd5', badge: 'x', label: 'Lấy lại tốt d5 thoải mái' },
  ],
  'black:a6 Bb3:Ne7': () => [
    { kind: 'plan', from: 'e7', to: 'g6', badge: '1', label: 'Xoay Mã Ne7 → Ng6' },
    { kind: 'plan', from: 'f7', to: 'f5', badge: 'star', label: 'Chuẩn bị đẩy …f5' },
    { kind: 'control', from: 'g6', to: 'f4', badge: 'shield', label: 'Giữ chặt f4 và e5' },
  ],
  'black:Bxc3 Qb3:d5': () => [
    { kind: 'control', from: 'b3', to: 'f7', badge: 'shield', label: 'Cắt đường chéo b3–f7' },
    { kind: 'threat', from: 'd5', to: 'c4', badge: '!', label: 'Phản kích Tượng c4' },
  ],
  'black:Nxe4 Nxe4:d5': () => [
    { kind: 'threat', from: 'd5', to: 'c4', badge: '!', label: 'Chĩa đôi Tượng c4' },
    { kind: 'threat', from: 'd5', to: 'e4', badge: 'x', label: 'và Mã e4 — đòi lại quân!' },
  ],
  'black:bxc6 Bb3:d5': () => [
    { kind: 'threat', from: 'd5', to: 'e4', badge: '!', label: 'Phản kích mở trung tâm e4' },
  ],
  'black:Nf6 Nc3:Nxe4': () => [
    { kind: 'threat', to: 'e4', badge: '!', label: 'Đổi Mã lấy tốt e4 nhử Nxe4' },
    { kind: 'plan', from: 'd7', to: 'd5', badge: 'star', label: 'Sau Nxe4 sẽ tung …d5 chĩa đôi c4 & e4!' },
  ],
  'black:Bb6 a4:a6': () => [
    { kind: 'plan', from: 'b6', to: 'a7', badge: 'star', label: 'Mở sẵn tổ a7 cho Tượng b6' },
  ],
  'black:Nc6 Bc4:a6': () => [
    { kind: 'plan', from: 'd2', to: 'd4', badge: '!', label: 'Nước chậm — Trắng có ngay d4!' },
  ],
  'black:Bxd1 Bxf7+:Ke7': () => [
    { kind: 'threat', to: 'e7', badge: '!', label: 'Vua kẹt giữa bàn ở e7' },
    { kind: 'threat', from: 'c3', to: 'd5', badge: 'x', label: 'Dính ngay Nd5# chiếu bí!' },
  ],
  // === ENGLISH OPENING & MODERN DEFENSE EXACT VISUALS ===
  'white:Nxd4 Bxd4:Qxd4': () => [
    { kind: 'threat', to: 'd4', badge: '!', label: 'Thí Hậu nhử Mã Đen ăn vào d4' },
    { kind: 'plan', from: 'd5', to: 'f6', badge: '1', label: 'Nếu …Nxd4 sẽ chiếu ngay Nf6+' },
    { kind: 'plan', from: 'g5', to: 'h6', badge: '2', label: 'rồi tung Bh6# chiếu bí!' },
  ],
  'white:Qxd4 Nxd4:Nf6+': () => [
    { kind: 'threat', from: 'f6', to: 'e8', badge: '!', label: 'Chiếu ép Vua Đen vào góc f8' },
    { kind: 'plan', from: 'g5', to: 'h6', badge: 'star', label: 'Dọn đường cho nước chiếu bí Bh6#' },
  ],
  'white:Nf6+ Kf8:Bh6#': () => [
    { kind: 'threat', from: 'h6', to: 'f8', badge: '!', label: 'Chiếu bí kiểu Khai cuộc Anh!' },
    { kind: 'threat', from: 'f6', to: 'e8', badge: 'x', label: 'Mã f6 khóa kín đường thoát của Vua' },
  ],
  'black:Qd2 Nd7:Bxh6': () => [
    { kind: 'threat', to: 'h6', badge: '!', label: 'Chớp lỗi! Mã g8 vẫn đang canh ô h6' },
    { kind: 'plan', from: 'g8', to: 'h6', badge: 'star', label: 'Nếu Trắng ăn Qxh6?? sẽ mất trắng Hậu!' },
  ],
  'black:Bh6 Bxh6:Nxh6': () => [
    { kind: 'threat', to: 'h6', badge: '!', label: 'Ăn gọn Hậu Trắng nhờ trì hoãn …Nf6!' },
  ],
  'black:c5 dxc5:Qa5': () => [
    { kind: 'threat', from: 'a5', to: 'e1', badge: '!', label: 'Ghim Mã c3 vào Vua Trắng' },
    { kind: 'threat', from: 'a5', to: 'c5', badge: 'x', label: 'Đòi ăn lại tốt c5 với nhịp đẹp' },
  ],
  'black:c5 dxc5:Bxc3+': () => [
    { kind: 'threat', from: 'c3', to: 'e1', badge: '!', label: 'Chiếu phá nát cấu trúc tốt cánh hậu' },
    { kind: 'plan', from: 'd8', to: 'a5', badge: 'star', label: 'Tiếp theo tung Hậu Qa5 đánh kép tốt c' },
  ],
}

const sideVisuals: Record<string, VisualBuilder> = {
  // === WHITE MOVES ===
  'white:e4': () => [
    { kind: 'control', from: 'e4', to: 'd5', badge: 'shield', label: 'Khống chế ô trung tâm d5' },
    { kind: 'plan', from: 'f1', to: 'c4', badge: 'star', label: 'Mở đường chéo cho Tượng f1' },
  ],
  'white:Nf3': () => [
    { kind: 'threat', from: 'f3', to: 'e5', badge: 'x', label: 'Tấn công trực tiếp tốt e5' },
    { kind: 'control', from: 'f3', to: 'd4', badge: 'shield', label: 'Kiểm soát ô trung tâm d4' },
  ],
  'white:Bc4': () => [
    { kind: 'threat', from: 'c4', to: 'f7', badge: 'x', label: 'Nhắm điểm yếu tử huyệt f7' },
    { kind: 'control', from: 'c4', to: 'd5', badge: 'shield', label: 'Kiểm soát trung tâm d5' },
  ],
  'white:c3': ({ after }) => [
    { kind: 'plan', from: 'd2', to: 'd4', badge: 'star', label: 'Chuẩn bị đẩy d4 dựng cặp tốt trung tâm' },
    ...(hasPiece(after, 'c4', 'w', 'b')
      ? [{ kind: 'plan' as const, from: 'c4', to: 'c2', label: 'Chừa chỗ trốn c2 tránh bị đổi Tượng' }]
      : [{ kind: 'plan' as const, to: 'c2', label: 'Mở sẵn ô lui c2 cho Tượng' }]),
  ],
  'white:d3': () => [
    { kind: 'control', from: 'd3', to: 'e4', badge: 'shield', label: 'Gia cố chắc chắn tốt e4' },
    { kind: 'plan', from: 'c1', to: 'e3', badge: 'star', label: 'Mở đường phát triển Tượng c1' },
  ],
  'white:d4': ({ after }) => {
    const out: OpeningVisual[] = [
      { kind: 'threat', from: 'd4', to: 'e5', badge: 'x', label: 'Thách thức tốt trung tâm e5' },
    ]
    if (hasPiece(after, 'c5', 'b', 'b')) {
      out.push({ kind: 'threat', from: 'd4', to: 'c5', badge: '!', label: 'Tấn công Tượng c5 có nhịp' })
    } else {
      out.push({ kind: 'control', from: 'd4', to: 'c5', badge: 'shield', label: 'Giành không gian trung tâm' })
    }
    return out
  },
  'white:d5': ({ after }) => [
    { kind: 'threat', from: 'd5', to: 'c6', badge: '!', label: 'Đuổi Mã c6 lùi về' },
    ...(hasPiece(after, 'e7', 'b') || hasPiece(after, 'c6', 'b')
      ? [{ kind: 'control' as const, from: 'd5', to: 'e6', badge: 'shield' as const, label: 'Chia cắt đội hình Đen' }]
      : [{ kind: 'control' as const, to: 'd5', badge: 'star' as const, label: 'Chốt mũi nhọn trung tâm' }]),
  ],
  'white:a4': ({ before, after }) => {
    const bishopSq = hasPiece(after, 'b3', 'w', 'b')
      ? 'b3'
      : hasPiece(after, 'c4', 'w', 'b')
        ? 'c4'
        : undefined
    return [
      ...(hasPiece(before, 'b7', 'b', 'p')
        ? [{ kind: 'threat' as const, from: 'b7', to: 'b5', badge: '!' as const, label: 'Đen định đẩy tốt b5 đuổi Tượng' }]
        : []),
      { kind: 'control', from: 'a4', to: 'b5', badge: 'shield', label: 'Tốt a4 khóa cứng ô b5' },
      bishopSq
        ? { kind: 'plan', from: bishopSq, to: 'a2', badge: 'star', label: 'Mở cửa thoát a2 cho Tượng' }
        : { kind: 'plan', to: 'a2', badge: 'star', label: 'Giữ sẵn ô lui a2' },
    ]
  },
  'white:b4': ({ after }) => [
    ...(hasPiece(after, 'c5', 'b', 'b')
      ? [{ kind: 'threat' as const, from: 'b4', to: 'c5', badge: '!' as const, label: 'Kéo Tượng c5 lệch đường' }]
      : [{ kind: 'threat' as const, to: 'b4', badge: '!' as const, label: 'Thí tốt b4 lấy nhịp' }]),
    { kind: 'plan', from: 'c2', to: 'c3', badge: '1', label: 'Tiếp theo đẩy c3 đuổi Tượng' },
    { kind: 'plan', from: 'd2', to: 'd4', badge: '2', label: 'rồi chiếm trọn trung tâm d4' },
  ],
  'white:h3': ({ before, after }) => {
    const out: OpeningVisual[] = [
      ...(hasPiece(before, 'c8', 'b', 'b')
        ? [{ kind: 'threat' as const, from: 'c8', to: 'g4', badge: '!' as const, label: 'Ngăn Tượng Đen xuống g4 ghim Mã' }]
        : [{ kind: 'control' as const, from: 'h3', to: 'g4', badge: 'shield' as const, label: 'Chặn quân Đen xâm nhập g4' }]),
    ]
    if (hasPiece(after, 'f3', 'w', 'n')) {
      out.push({ kind: 'control', to: 'f3', badge: 'shield', label: 'Giữ Mã f3 tự do khỏi thế ghim' })
    }
    return out
  },
  'white:g4': () => [
    { kind: 'threat', from: 'g4', to: 'h5', badge: '!', label: 'Đuổi thẳng Tượng ghim h5' },
    { kind: 'control', to: 'f3', badge: 'shield', label: 'Giải phóng hoàn toàn Mã f3' },
  ],
  'white:e5': ({ after }) => [
    ...(hasPiece(after, 'f6', 'b', 'n')
      ? [{ kind: 'threat' as const, from: 'e5', to: 'f6', badge: '!' as const, label: 'Đuổi Mã f6 khỏi ô phòng thủ' }]
      : [{ kind: 'control' as const, from: 'e5', to: 'f6', badge: 'shield' as const, label: 'Khống chế cánh vua Đen' }]),
    { kind: 'control', from: 'e5', to: 'd6', label: 'Chiếm không gian trung tâm' },
  ],
  'white:O-O': () => [
    { kind: 'control', to: 'g1', badge: 'shield', label: 'Vua vào thành an toàn' },
    { kind: 'plan', from: 'f1', to: 'e1', badge: 'star', label: 'Xe f1 sẵn sàng ra cột e' },
  ],
  'white:Ba3': () => [
    { kind: 'threat', from: 'a3', to: 'f8', badge: '!', label: 'Cắt ngang đường nhập thành của Đen' },
    { kind: 'threat', to: 'e8', label: 'Giữ Vua Đen kẹt giữa bàn' },
  ],
  'white:Bb3': ({ before }) => [
    ...(hasPiece(before, 'b7', 'b', 'p')
      ? [{ kind: 'threat' as const, from: 'b7', to: 'b5', badge: '!' as const, label: 'Tránh bị tốt b5 đuổi mất nhịp' }]
      : []),
    ...(hasPiece(before, 'c6', 'b', 'n')
      ? [{ kind: 'threat' as const, from: 'c6', to: 'a5', badge: 'x' as const, label: 'Tránh bị Mã a5 đòi đổi Tượng' }]
      : []),
    { kind: 'plan', from: 'b3', to: 'c2', badge: 'star', label: 'Mở sẵn đường rút c2 giữ Tượng' },
  ],
  'white:Bb5': ({ after }) => [
    { kind: 'threat', from: 'b5', to: 'c6', badge: 'x', label: 'Ghim Mã c6 vào Vua Đen' },
    ...(hasPiece(after, 'e8', 'b', 'k')
      ? [{ kind: 'threat' as const, from: 'b5', to: 'e8', label: 'Áp lực xuyên tới Vua e8' }]
      : []),
  ],
  'white:Bb5+': () => [
    { kind: 'threat', from: 'b5', to: 'e8', badge: '!', label: 'Chiếu giãn đội hình Đen' },
    { kind: 'control', to: 'd5', badge: 'shield', label: 'Giữ nhịp trước khi xử lý d5' },
  ],
  'white:Bc2': () => [
    { kind: 'plan', from: 'c2', to: 'h7', badge: 'star', label: 'Giữ nguyên đường chéo vàng b1–h7' },
    { kind: 'control', to: 'c2', badge: 'shield', label: 'Tránh bị đổi mất Tượng mạnh' },
  ],
  'white:Bd2': ({ after }) => [
    { kind: 'control', to: 'd2', badge: 'shield', label: 'Chặn chiếu …Bb4+ chắc chắn' },
    ...(hasPiece(after, 'b4', 'b', 'b')
      ? [{ kind: 'threat' as const, from: 'd2', to: 'b4', badge: 'x' as const, label: 'Thách đổi Tượng b4 mạnh nhất' }]
      : []),
  ],
  'white:Bd3': () => [
    { kind: 'control', from: 'd3', to: 'e4', badge: 'shield', label: 'Bảo vệ vững tốt trung tâm e4' },
    { kind: 'plan', from: 'd3', to: 'h7', badge: 'star', label: 'Tượng ngắm sẵn về cánh vua' },
  ],
  'white:Be2': () => [
    { kind: 'control', to: 'e2', badge: 'shield', label: 'Rút Tượng tránh mất nhịp …b5' },
    { kind: 'control', from: 'e2', to: 'g4', label: 'Giữ chắc trung tâm & cánh vua' },
  ],
  'white:Be3': ({ after }) => [
    { kind: 'control', from: 'e3', to: 'a7', badge: 'shield', label: 'Tranh đường chéo a7–g1' },
    ...(hasPiece(after, 'c5', 'b', 'b')
      ? [{ kind: 'threat' as const, from: 'e3', to: 'c5', badge: 'x' as const, label: 'Sẵn sàng đổi Tượng c5' }]
      : []),
    { kind: 'plan', from: 'f1', to: 'f6', badge: 'star', label: 'Hứa hẹn mở cột f nếu đổi' },
  ],
  'white:Bf1': () => [
    { kind: 'control', to: 'f1', badge: 'shield', label: 'Rút Tượng an toàn khỏi …b5' },
    { kind: 'plan', from: 'd2', to: 'd4', badge: 'star', label: 'Chờ đẩy d4 phản kích trung tâm' },
  ],
  'white:Bg5': ({ after }) => [
    { kind: 'threat', from: 'g5', to: 'f6', badge: '!', label: 'Ghim chặt Mã f6' },
    ...(hasPiece(after, 'd8', 'b', 'q')
      ? [{ kind: 'threat' as const, from: 'g5', to: 'd8', label: 'Xuyên trục ghim tới Hậu d8' }]
      : []),
    { kind: 'plan', from: 'c3', to: 'd5', badge: 'star', label: 'Dọa nhảy Nd5 chồng lực' },
  ],
  'white:Bxb4': () => [
    { kind: 'control', to: 'b4', badge: 'star', label: 'Chiếm lại b4 giữ quyền chủ động' },
    { kind: 'threat', from: 'b4', to: 'f8', label: 'Khống chế đường chéo a3–f8' },
  ],
  'white:bxc3': () => [
    { kind: 'control', from: 'c3', to: 'd4', badge: 'shield', label: 'Củng cố vững tốt trung tâm d4' },
    { kind: 'plan', from: 'c1', to: 'a3', badge: 'star', label: 'Mở đường chéo c1–a3 cho Tượng' },
  ],
  'white:Bxd5+': ({ after }) => {
    const k = findKing(after, 'b') ?? 'g8'
    return [
      { kind: 'threat', from: 'd5', to: k, badge: '!', label: 'Ăn Mã có chiếu, giữ thế áp đảo' },
    ]
  },
  'white:Bxd5': () => [
    { kind: 'threat', from: 'd5', to: 'e6', badge: '!', label: 'Kiểm soát trục chĩa về Vua e8' },
    { kind: 'threat', to: 'e8', badge: 'x', label: 'Vua Đen vẫn kẹt trên trục nguy hiểm' },
  ],
  'white:Bxe6': () => [
    { kind: 'threat', to: 'e6', badge: 'x', label: 'Buộc Đen tạo tốt chồng e6' },
    { kind: 'plan', from: 'f8', to: 'f4', label: 'Lưu ý: Đen sẽ mở được cột f' },
  ],
  'white:Bxf5': () => [
    { kind: 'control', to: 'f5', badge: 'shield', label: 'Giữ cấu trúc cánh vua nguyên vẹn' },
    { kind: 'plan', from: 'f5', to: 'c8', badge: 'star', label: 'Tượng chủ động bước vào tàn cuộc' },
  ],
  'white:Bxf7+': () => [
    { kind: 'threat', from: 'f7', to: 'e8', badge: '!', label: 'Phá lá chắn f7 & tước nhập thành' },
  ],
  'white:Bxh6': () => [
    { kind: 'threat', from: 'h6', to: 'g7', badge: '!', label: 'Phá tung lá chắn quanh Vua Đen' },
    { kind: 'threat', to: 'h7', badge: 'x', label: 'Mở toang cửa cho Hậu & Mã chiếu bí' },
  ],
  'white:cxd4': () => [
    { kind: 'control', from: 'd4', to: 'e5', badge: 'shield', label: 'Cặp tốt d4–e4 kiểm soát tuyến 5' },
    { kind: 'control', to: 'e4', badge: 'star', label: 'Giữ vững cặp tốt trung tâm' },
  ],
  'white:dxc6': () => [
    { kind: 'threat', from: 'c6', to: 'b7', badge: 'x', label: 'Kéo tốt b7 lệch cột, vỡ cánh hậu' },
  ],
  'white:dxe5': () => [
    { kind: 'threat', from: 'e5', to: 'f6', badge: 'x', label: 'Mở trung tâm lấy nhịp tấn công' },
    { kind: 'plan', from: 'd1', to: 'd8', badge: 'star', label: 'Mở cột d tạo áp lực đổi Hậu' },
  ],
  'white:exd5': () => [
    { kind: 'threat', to: 'd5', badge: 'x', label: 'Ép Đen tốn nhịp ăn lại d5' },
    { kind: 'plan', from: 'e1', to: 'e8', badge: 'star', label: 'Chuẩn bị mở thông cột e' },
  ],
  'white:exf6': () => [
    { kind: 'threat', from: 'f6', to: 'g7', badge: '!', label: 'Phá vỡ vỏ bọc cánh vua Đen' },
  ],
  'white:fxe3': () => [
    { kind: 'plan', from: 'f1', to: 'f7', badge: 'star', label: 'Mở thông cột f cho Xe f1' },
    { kind: 'control', from: 'e3', to: 'd4', badge: 'shield', label: 'Tăng lực kiểm soát ô d4' },
  ],
  'white:Na3': () => [
    { kind: 'plan', from: 'a3', to: 'c2', badge: '1', label: 'Chặng 1: Na3 → Nc2' },
    { kind: 'plan', from: 'c2', to: 'e3', badge: '2', label: 'Chặng 2: Nc2 → Ne3' },
    { kind: 'control', to: 'c1', badge: 'shield', label: 'Không cản Tượng c1 & Hậu d1' },
  ],
  'white:Nbd2': () => [
    { kind: 'control', from: 'd2', to: 'e4', badge: 'shield', label: 'Hỗ trợ vững tốt e4' },
    { kind: 'plan', from: 'd2', to: 'f1', badge: '1', label: 'Tuyến xoay Mã: d2 → f1' },
    { kind: 'plan', from: 'f1', to: 'g3', badge: '2', label: 'Tiếp tới g3 áp sát cánh vua' },
  ],
  'white:Nbxd2': () => [
    { kind: 'control', to: 'd4', badge: 'shield', label: 'Giữ nguyên tốt d4 & cặp Tượng' },
    { kind: 'plan', to: 'd2', badge: 'star', label: 'Phát triển Mã b1 gọn nhịp' },
  ],
  'white:Nc2': () => [
    { kind: 'control', from: 'c2', to: 'd4', badge: 'shield', label: 'Kiểm soát ô d4' },
    { kind: 'plan', from: 'c2', to: 'e3', badge: '1', label: 'Tiến vào e3' },
    { kind: 'plan', from: 'e3', to: 'f5', badge: '2', label: 'Nhắm tiền đồn vàng f5' },
  ],
  'white:Nc3': () => [
    { kind: 'control', from: 'c3', to: 'e4', badge: 'shield', label: 'Hỗ trợ trung tâm e4' },
    { kind: 'plan', from: 'c3', to: 'd5', badge: 'star', label: 'Sẵn sàng nhảy tiền đồn d5' },
  ],
  'white:Nd5#': () => [
    { kind: 'threat', from: 'd5', to: 'e7', badge: '!', label: 'Chiếu bí kiểu Légal!' },
    { kind: 'threat', from: 'f7', to: 'e8', badge: 'x', label: 'Tượng f7 khóa sạch đường thoát' },
  ],
  'white:Nd5': () => [
    { kind: 'plan', to: 'd5', badge: 'star', label: 'Cắm Mã tiền đồn trung tâm d5' },
    { kind: 'threat', from: 'd5', to: 'f6', badge: 'x', label: 'Gây áp lực lên f6' },
    { kind: 'threat', from: 'd5', to: 'c7', label: 'Uy hiếp ô yếu c7' },
  ],
  'white:Ne3': () => [
    { kind: 'control', from: 'e3', to: 'd5', badge: 'shield', label: 'Kiểm soát chặt ô d5' },
    { kind: 'plan', from: 'e3', to: 'f5', badge: 'star', label: 'Sẵn sàng nhảy tiền đồn f5' },
  ],
  'white:Ne5': () => [
    { kind: 'threat', from: 'e5', to: 'c6', badge: 'x', label: 'Tấn công c6' },
    { kind: 'threat', from: 'e5', to: 'f7', badge: '!', label: 'Uy hiếp điểm yếu f7' },
  ],
  'white:Nf1': () => [
    { kind: 'plan', from: 'f1', to: 'g3', badge: '1', label: 'Bước đệm sang g3' },
    { kind: 'plan', from: 'g3', to: 'f5', badge: '2', label: 'Nhắm tiền đồn f5 cánh vua' },
  ],
  'white:Nf5': () => [
    { kind: 'plan', to: 'f5', badge: 'star', label: 'Tiền đồn vàng f5!' },
    { kind: 'threat', from: 'f5', to: 'g7', badge: '!', label: 'Uy hiếp g7 quanh Vua Đen' },
    { kind: 'threat', from: 'f5', to: 'h6', badge: 'x', label: 'Gây áp lực ô h6' },
  ],
  'white:Ng3': () => [
    { kind: 'plan', from: 'g3', to: 'f5', badge: 'star', label: 'Nhắm thẳng tiền đồn f5' },
  ],
  'white:Ng5': ({ after }) => [
    { kind: 'threat', from: 'g5', to: 'f7', badge: 'x', label: 'Mã dồn lực đánh f7' },
    ...(hasPiece(after, 'c4', 'w', 'b')
      ? [{ kind: 'threat' as const, from: 'c4', to: 'f7', label: 'Phối hợp cùng Tượng c4' }]
      : []),
  ],
  'white:Nh4': () => [
    { kind: 'plan', from: 'h4', to: 'f5', badge: 'star', label: 'Nhắm tiền đồn f5' },
    { kind: 'plan', from: 'd1', to: 'g4', badge: '1', label: 'Mở đường cho Hậu lên g4' },
    { kind: 'plan', from: 'd1', to: 'h5', badge: '2', label: 'hoặc tràn lên h5 tham chiến' },
  ],
  'white:Nhf5': () => [
    { kind: 'plan', to: 'f5', badge: 'star', label: 'Khóa cứng cánh vua tại f5' },
    { kind: 'threat', from: 'c1', to: 'h6', badge: '!', label: 'Chuẩn bị phá thành bằng Bxh6!' },
  ],
  'white:Nxc6': () => [
    { kind: 'threat', to: 'c6', badge: 'x', label: 'Phá cấu trúc trung tâm tại c6' },
    { kind: 'plan', from: 'e1', to: 'e8', badge: 'star', label: 'Giữ thế gọn để khai thác cột e' },
  ],
  'white:Nxd4': () => [
    { kind: 'control', to: 'd4', badge: 'star', label: 'Đặt Mã thống trị tâm bàn cờ d4' },
  ],
  'white:Nxe4': () => [
    { kind: 'control', to: 'e4', badge: 'shield', label: 'Giữ nhịp kiểm soát trung tâm e4' },
  ],
  'white:Nxe5': () => [
    { kind: 'threat', from: 'e5', to: 'f7', badge: 'x', label: 'Mở đường đánh điểm yếu f7' },
    { kind: 'control', to: 'e5', badge: 'star', label: 'Chớp lấy tốt trung tâm e5' },
  ],
  'white:Nxf7': () => [
    { kind: 'threat', from: 'f7', to: 'd8', badge: '!', label: 'Chĩa đôi Hậu d8' },
    { kind: 'threat', from: 'f7', to: 'h8', badge: 'x', label: 'và Xe h8 — ép …Kxf7!' },
    { kind: 'plan', from: 'd1', to: 'f3', badge: 'star', label: 'Sẵn sàng tung Qf3+ chiếu kép' },
  ],
  'white:Qb3': ({ after }) => {
    const out: OpeningVisual[] = [
      { kind: 'threat', from: 'b3', to: 'b7', badge: 'x', label: 'Tấn công điểm yếu b7' },
      { kind: 'threat', from: 'b3', to: 'f7', badge: '!', label: 'Chồng áp lực lên f7' },
    ]
    if (hasPiece(after, 'd5', 'b')) {
      out.push({ kind: 'threat', from: 'b3', to: 'd5', label: 'Gây áp lực lên d5' })
    }
    return out
  },
  'white:Qf3+': ({ after }) => [
    { kind: 'threat', from: 'f3', to: 'f7', badge: '!', label: 'Chiếu Vua Đen kẹt ở f7' },
    ...(hasPiece(after, 'd5', 'b')
      ? [
          { kind: 'threat' as const, from: 'f3', to: 'd5', badge: 'x' as const, label: 'Đánh Mã d5 đang bị ghim' },
          ...(hasPiece(after, 'c4', 'w', 'b')
            ? [{ kind: 'threat' as const, from: 'c4', to: 'd5', label: 'Chồng lực với Tượng c4' }]
            : []),
        ]
      : []),
  ],
  'white:Qf3': () => [
    { kind: 'control', from: 'f3', to: 'f7', badge: 'shield', label: 'Gây áp lực dọc cột f' },
    { kind: 'control', from: 'f3', to: 'd5', label: 'Hỗ trợ kiểm soát trung tâm' },
  ],
  'white:Qf5': () => [
    { kind: 'control', to: 'f5', badge: 'star', label: 'Chiếm ô mạnh f5 ép đổi Hậu' },
  ],
  'white:Qxb7': () => [
    { kind: 'threat', from: 'b7', to: 'a8', badge: '!', label: 'Thu tốt b7 và tấn công Xe a8' },
  ],
  'white:Rae1': () => [
    { kind: 'control', from: 'e1', to: 'e8', badge: 'star', label: 'Tập trung toàn bộ hỏa lực cột e' },
  ],
  'white:Rc1': () => [
    { kind: 'threat', from: 'c1', to: 'c6', badge: 'x', label: 'Gây sức ép cột c vào tốt c6' },
  ],
  'white:Re1+': () => [
    { kind: 'threat', from: 'e1', to: 'e8', badge: '!', label: 'Chiếu cột e mở — ghim trục e!' },
  ],
  'white:Re1': ({ after }) => [
    { kind: 'control', from: 'e1', to: 'e4', badge: 'shield', label: 'Hỗ trợ tốt e4 từ phía sau' },
    ...(hasPiece(after, 'd3', 'w', 'p') || hasPiece(after, 'd2', 'w', 'p')
      ? [{ kind: 'plan' as const, from: hasPiece(after, 'd3', 'w', 'p') ? 'd3' : 'd2', to: 'd4', badge: 'star' as const, label: 'Chuẩn bị đẩy d4 mở trung tâm' }]
      : [{ kind: 'plan' as const, from: 'e1', to: 'e7', badge: 'star' as const, label: 'Kiểm soát trục cột e' }]),
  ],
  'white:Rxe8+': () => [
    { kind: 'threat', from: 'e8', to: 'g8', badge: '!', label: 'Đổi Xe có chiếu giành cột e' },
  ],
  'white:c4': () => [
    { kind: 'control', from: 'c4', to: 'd5', badge: 'shield', label: 'Kiểm soát ô trung tâm d5 từ sườn' },
    { kind: 'plan', from: 'b1', to: 'c3', badge: 'star', label: 'Mở đường cho Mã c3 chồng lực lên d5' },
  ],
  'white:g3': () => [
    { kind: 'plan', from: 'f1', to: 'g2', badge: 'star', label: 'Mở ổ fianchetto cho Tượng sáng g2' },
    { kind: 'control', from: 'g2', to: 'd5', badge: 'shield', label: 'Chuẩn bị bắn xuyên đường chéo dài' },
  ],
  'white:Bg2': () => [
    { kind: 'control', from: 'g2', to: 'd5', badge: 'star', label: 'Khẩu pháo đường chéo dài nhắm d5' },
    { kind: 'threat', from: 'g2', to: 'b7', badge: 'x', label: 'Gây áp lực dài hạn lên cánh hậu Đen' },
  ],
  'white:Nge2': () => [
    { kind: 'control', from: 'e2', to: 'd4', badge: 'shield', label: 'Giữ thoáng đường chéo Tượng g2' },
    { kind: 'plan', from: 'f2', to: 'f4', badge: 'star', label: 'Mở đường sẵn cho đòn phá cánh vua f4' },
  ],
  'white:Rb1': () => [
    { kind: 'plan', from: 'b2', to: 'b4', badge: 'star', label: 'Yểm trợ đòn đẩy bão tốt cánh hậu b4' },
    { kind: 'control', from: 'b1', to: 'b7', badge: 'shield', label: 'Rời khỏi đường chéo Tượng Đen' },
  ],
  'white:a3': () => [
    { kind: 'control', from: 'a3', to: 'b4', badge: 'shield', label: 'Ngăn quân Đen ghim hoặc nhảy b4' },
    { kind: 'plan', from: 'b2', to: 'b4', badge: 'star', label: 'Chuẩn bị mở rộng cánh hậu bằng b4' },
  ],
  'white:b3': () => [
    { kind: 'plan', from: 'c1', to: 'b2', badge: 'star', label: 'Chuẩn bị đặt Tượng lên đường chéo a1–h8' },
    { kind: 'control', from: 'b3', to: 'c4', badge: 'shield', label: 'Củng cố tốt cánh hậu c4' },
  ],
  'white:Bb2': () => [
    { kind: 'control', from: 'b2', to: 'e5', badge: 'star', label: 'Tượng kiểm soát đường chéo trung tâm' },
    { kind: 'threat', from: 'b2', to: 'g7', badge: 'x', label: 'Nhắm xuyên về phía cánh vua Đen' },
  ],
  'white:Qc2': () => [
    { kind: 'control', from: 'c2', to: 'c3', badge: 'shield', label: 'Bảo vệ Mã c3 tránh bị đôi tốt' },
    { kind: 'plan', from: 'c2', to: 'c6', badge: 'star', label: 'Kiểm soát cột c nửa mở' },
  ],
  'white:Qd3': () => [
    { kind: 'control', from: 'd3', to: 'd6', badge: 'shield', label: 'Né đường chéo Tượng Đen & nhường d1 cho Xe' },
  ],
  'white:Rd1': () => [
    { kind: 'threat', from: 'd1', to: 'd6', badge: 'x', label: 'Tập trung hỏa lực cột d lên tốt d6' },
  ],
  'white:f4': () => [
    { kind: 'threat', from: 'f4', to: 'e5', badge: '!', label: 'Đòn phá cánh vua Botvinnik đánh e5' },
    { kind: 'plan', from: 'f1', to: 'f7', badge: 'star', label: 'Sẵn sàng mở cột f cho Xe tấn công' },
  ],
  'white:f3': () => [
    { kind: 'threat', from: 'f3', to: 'e4', badge: '!', label: 'Phá tốt e4 lấn sâu của Đen' },
    { kind: 'control', from: 'f3', to: 'g4', badge: 'shield', label: 'Chặn quân Đen xâm nhập g4' },
  ],
  'white:cxd5': () => [
    { kind: 'threat', to: 'd5', badge: 'x', label: 'Đổi tốt cánh lấy tốt trung tâm Đen' },
    { kind: 'plan', from: 'a1', to: 'c1', badge: 'star', label: 'Mở cột c cho Xe Trắng kiểm soát' },
  ],
  'white:Qxc3': () => [
    { kind: 'control', to: 'c3', badge: 'shield', label: 'Giữ nguyên cấu trúc tốt cánh hậu sạch sẽ' },
    { kind: 'control', from: 'c3', to: 'g7', badge: 'star', label: 'Tạo áp lực trên đường chéo lớn' },
  ],
  'white:Qxd4': () => [
    { kind: 'control', to: 'd4', badge: 'star', label: 'Hậu chiếm trung tâm kiểm soát toàn bàn cờ' },
  ],
  'white:Ndb5': () => [
    { kind: 'threat', from: 'b5', to: 'd6', badge: '!', label: 'Uy hiếp ô yếu d6' },
    { kind: 'threat', from: 'b5', to: 'c7', badge: 'x', label: 'Dọa nhảy c7 đánh chĩa cánh hậu' },
  ],
  'white:Ne4': () => [
    { kind: 'plan', from: 'e4', to: 'c5', badge: 'star', label: 'Mở đường chéo Tượng g2 & nhắm ô c5' },
    { kind: 'threat', from: 'e4', to: 'd6', badge: 'x', label: 'Gây áp lực lên trung tâm Đen' },
  ],
  'white:Nd2': () => [
    { kind: 'control', from: 'g2', to: 'b7', badge: 'star', label: 'Mở thông hoàn toàn đường chéo Tượng g2' },
    { kind: 'plan', from: 'd2', to: 'c4', badge: '1', label: 'Sẵn sàng chuyển Mã sang c4 hoặc e4' },
  ],
  'white:Nd4': () => [
    { kind: 'control', to: 'd4', badge: 'shield', label: 'Rút Mã về trung tâm an toàn' },
    { kind: 'plan', from: 'd4', to: 'c2', badge: 'star', label: 'Sẵn sàng xoay về c2 giữ vững cấu trúc' },
  ],
  'white:Nf6+': ({ after }) => [
    { kind: 'threat', from: 'f6', to: findKing(after, 'b') ?? 'e8', badge: '!', label: 'Chiếu ép Vua Đen vào thế bí' },
  ],
  'white:Bh6#': () => [
    { kind: 'threat', from: 'h6', to: 'f8', badge: '!', label: 'Chiếu bí tuyệt đẹp trên đường chéo đen!' },
  ],
  'white:exd4': () => [
    { kind: 'plan', from: 'f1', to: 'e1', badge: 'star', label: 'Mở cột e nửa mở cho Xe Trắng' },
    { kind: 'control', from: 'd4', to: 'c5', badge: 'shield', label: 'Kiểm soát trung tâm vững chắc' },
  ],

  // === BLACK MOVES ===
  'black:e5': () => [
    { kind: 'control', from: 'e5', to: 'd4', badge: 'shield', label: 'Khống chế ô trung tâm d4' },
    { kind: 'control', to: 'e5', label: 'Giành phần đất cân bằng trung tâm' },
  ],
  'black:Nc6': () => [
    { kind: 'control', from: 'c6', to: 'e5', badge: 'shield', label: 'Bảo vệ chắc tốt e5' },
    { kind: 'control', from: 'c6', to: 'd4', label: 'Kiểm soát ô trung tâm d4' },
  ],
  'black:Bc5': () => [
    { kind: 'threat', from: 'c5', to: 'f2', badge: 'x', label: 'Ngắm điểm yếu f2 của Trắng' },
    { kind: 'control', from: 'c5', to: 'd4', badge: 'shield', label: 'Kiểm soát ô trung tâm d4' },
  ],
  'black:Nf6': () => [
    { kind: 'threat', from: 'f6', to: 'e4', badge: 'x', label: 'Tấn công tốt e4 có nhịp' },
    { kind: 'control', from: 'f6', to: 'd5', badge: 'shield', label: 'Kiểm soát trung tâm d5' },
  ],
  'black:d6': () => [
    { kind: 'control', from: 'd6', to: 'e5', badge: 'shield', label: 'Củng cố vững tốt e5' },
    { kind: 'plan', from: 'c8', to: 'e6', badge: 'star', label: 'Giải phóng đường cho Tượng c8' },
  ],
  'black:d5': ({ after }) => [
    ...(hasPiece(after, 'c4', 'w', 'b')
      ? [{ kind: 'threat' as const, from: 'd5', to: 'c4', badge: '!' as const, label: 'Cắt đường & tấn công Tượng c4' }]
      : []),
    { kind: 'threat', from: 'd5', to: 'e4', badge: 'x', label: 'Phản kích ngay vào trung tâm' },
  ],
  'black:a6': ({ after }) => [
    ...(hasPiece(after, 'c5', 'b', 'b')
      ? [{ kind: 'plan' as const, from: 'c5', to: 'a7', badge: 'star' as const, label: 'Mở ô rút lui a7 cho Tượng c5' }]
      : hasPiece(after, 'g7', 'b', 'b')
        ? [{ kind: 'plan' as const, from: 'b7', to: 'b5', badge: 'star' as const, label: 'Chuẩn bị đẩy bão tốt cánh hậu …b5' }]
        : [{ kind: 'plan' as const, to: 'a7', badge: 'star' as const, label: 'Giữ sẵn tổ rút lui a7' }]),
    { kind: 'control', from: 'a6', to: 'b5', badge: 'shield', label: 'Kiểm soát ô b5 bên cánh hậu' },
  ],
  'black:a5': () => [
    { kind: 'control', from: 'a5', to: 'b4', badge: 'shield', label: 'Khóa cánh hậu, ngăn b4' },
    { kind: 'control', to: 'a4', label: 'Cố định tốt a4 của Trắng' },
  ],
  'black:b5': ({ after }) => [
    ...(hasPiece(after, 'c4', 'w', 'b')
      ? [{ kind: 'threat' as const, from: 'b5', to: 'c4', badge: '!' as const, label: 'Đuổi thẳng Tượng c4 cướp nhịp' }]
      : [
          { kind: 'plan' as const, from: 'b5', to: 'b4', badge: 'star' as const, label: 'Chuẩn bị đẩy …b4 đuổi Mã c3' },
          { kind: 'plan' as const, from: 'c8', to: 'b7', badge: '1' as const, label: 'Mở ổ đặt Tượng b7 nhắm e4' },
        ]),
  ],
  'black:c6': ({ after }) => [
    ...(hasPiece(after, 'b5', 'w', 'b')
      ? [{ kind: 'threat' as const, from: 'c6', to: 'b5', badge: '!' as const, label: 'Đuổi Tượng b5 giành nhịp' }]
      : []),
    { kind: 'control', from: 'c6', to: 'd5', badge: 'shield', label: 'Hỗ trợ phản kích trung tâm d5' },
  ],
  'black:e4': () => [
    { kind: 'threat', from: 'e4', to: 'f3', badge: '!', label: 'Đuổi Mã f3 khỏi ô đẹp' },
    { kind: 'control', from: 'e4', to: 'd3', badge: 'shield', label: 'Chia cắt quân Trắng' },
  ],
  'black:f5': () => [
    { kind: 'threat', from: 'f5', to: 'e4', badge: '!', label: 'Phản công trung tâm & cánh vua' },
    { kind: 'plan', from: 'f8', to: 'f2', badge: 'star', label: 'Khai thác cột f nửa mở' },
  ],
  'black:fxe6': () => [
    { kind: 'plan', from: 'f8', to: 'f2', badge: 'star', label: 'Mở thông cột f cho Xe f8!' },
    { kind: 'control', from: 'e6', to: 'd5', badge: 'shield', label: 'Tăng lực bảo vệ ô d5' },
  ],
  'black:g6': ({ before }) =>
    hasPiece(before, 'g8', 'b', 'k')
      ? [
          { kind: 'control', from: 'g6', to: 'f5', badge: 'shield', label: 'Chặn Hậu/Mã Trắng vào f5' },
          { kind: 'threat', to: 'h6', badge: '!', label: 'Cẩn thận yếu ô đen & Bxh6!' },
        ]
      : [
          { kind: 'plan', from: 'f8', to: 'g7', badge: 'star', label: 'Mở ổ fianchetto cho Tượng Rồng g7' },
          { kind: 'control', from: 'g7', to: 'd4', badge: 'shield', label: 'Chuẩn bị bắn xuyên trung tâm từ xa' },
        ],
  'black:h5': ({ after }) =>
    hasPiece(after, 'h4', 'w', 'p') || hasPiece(after, 'g7', 'b', 'b')
      ? [
          { kind: 'control', from: 'h5', to: 'g4', badge: 'shield', label: 'Khóa cứng bão tốt cánh vua Trắng' },
          { kind: 'control', to: 'h4', badge: 'star', label: 'Chặn cột h để rảnh tay công cánh hậu' },
        ]
      : [
          { kind: 'threat', from: 'h8', to: 'h2', badge: '!', label: 'Bẫy Cần Câu: mở toang cột h!' },
          { kind: 'plan', from: 'd8', to: 'h4', badge: 'star', label: 'Dọa tung Hậu h4 chiếu bí' },
        ],
  'black:h6': () => [
    { kind: 'control', from: 'h6', to: 'g5', badge: 'shield', label: 'Ngăn quân Trắng nhảy g5' },
    { kind: 'control', to: 'f7', label: 'Giảm đe dọa lên điểm yếu f7' },
  ],
  'black:O-O': () => [
    { kind: 'control', to: 'g8', badge: 'shield', label: 'Vua Đen vào thành an toàn' },
    { kind: 'plan', from: 'f8', to: 'e8', badge: 'star', label: 'Đưa Xe sẵn sàng cột e/f' },
  ],
  'black:Ba5': () => [
    { kind: 'threat', from: 'a5', to: 'c3', badge: 'x', label: 'Giữ đường chéo & ghim c3' },
  ],
  'black:Ba7': () => [
    { kind: 'threat', from: 'a7', to: 'f2', badge: 'x', label: 'Giữ tầm bắn xuyên tới f2' },
    { kind: 'control', to: 'a7', badge: 'shield', label: 'Tổ an toàn tránh bị đuổi tốt' },
  ],
  'black:Bb4+': () => [
    { kind: 'threat', from: 'b4', to: 'e1', badge: '!', label: 'Chiếu phản kích giành nhịp' },
  ],
  'black:Bb6': () => [
    { kind: 'threat', from: 'b6', to: 'f2', badge: 'x', label: 'Giữ đường chéo nhắm f2' },
    { kind: 'control', from: 'b6', to: 'd4', badge: 'shield', label: 'Gây áp lực lên ô d4' },
  ],
  'black:Bd6': () => [
    { kind: 'control', from: 'd6', to: 'e5', badge: 'shield', label: 'Cản trung tâm & bảo vệ e5' },
  ],
  'black:Be6': ({ after }) => [
    { kind: 'threat', from: 'e6', to: 'b3', badge: 'x', label: 'Thách đổi Tượng trên đường chéo lớn' },
    ...(hasPiece(after, 'f8', 'b', 'r')
      ? [{ kind: 'plan' as const, from: 'f8', to: 'f2', badge: 'star' as const, label: 'Sẵn sàng mở cột f nếu đổi' }]
      : []),
  ],
  'black:Be7': () => [
    { kind: 'control', to: 'e7', badge: 'shield', label: 'Phòng thủ Hungary chắc chắn' },
    { kind: 'control', to: 'f7', label: 'Hạn chế bẫy công f7' },
  ],
  'black:Bf6': () => [
    { kind: 'control', to: 'f6', badge: 'shield', label: 'Che chắn cánh vua, tắt đòn Möller' },
    { kind: 'control', from: 'f6', to: 'd4', label: 'Kiểm soát đường chéo trung tâm' },
  ],
  'black:Bg4': () => [
    { kind: 'threat', from: 'g4', to: 'f3', badge: '!', label: 'Ghim Mã f3 vào Hậu d1' },
    { kind: 'threat', from: 'g4', to: 'd1', label: 'Xuyên trục ghim tới Hậu d1' },
  ],
  'black:Bh5': () => [
    { kind: 'threat', from: 'h5', to: 'f3', badge: '!', label: 'Giữ nguyên thế ghim Mã f3' },
  ],
  'black:Bxa1': () => [
    { kind: 'threat', to: 'a1', badge: '!', label: 'Tham ăn Xe a1 — dễ dính Bxf7+!' },
    { kind: 'threat', to: 'f7', badge: 'x', label: 'Điểm yếu f7 bị bỏ ngỏ' },
  ],
  'black:Bxb4': () => [
    { kind: 'control', to: 'b4', badge: 'star', label: 'Nhận tốt Gambit Evans' },
  ],
  'black:Bxc3': () => [
    { kind: 'threat', to: 'c3', badge: 'x', label: 'Phá vỡ cặp tốt trung tâm c3–d4' },
  ],
  'black:bxc6': ({ after }) => [
    ...(hasPiece(after, 'b5', 'w', 'b')
      ? [{ kind: 'threat' as const, from: 'c6', to: 'b5', badge: '!' as const, label: 'Đuổi Tượng b5 giành nhịp' }]
      : []),
    { kind: 'plan', from: 'a8', to: 'b8', badge: 'star', label: 'Mở cột b cho Xe phản công' },
    { kind: 'control', from: 'c6', to: 'd5', badge: 'shield', label: 'Củng cố trung tâm d5' },
  ],
  'black:Bxd1': () => [
    { kind: 'threat', to: 'd1', badge: '!', label: 'Mắc bẫy ăn Hậu d1 (Légal)' },
    { kind: 'threat', to: 'f7', badge: 'x', label: 'Dính ngay Bxf7+ Ke7 Nd5#!' },
  ],
  'black:Bxd2+': () => [
    { kind: 'threat', from: 'd2', to: 'e1', badge: '!', label: 'Đổi Tượng có chiếu giảm hỏa lực' },
    { kind: 'plan', from: 'd7', to: 'd5', badge: 'star', label: 'Dọn đường phản kích …d5' },
  ],
  'black:Bxd5': () => [
    { kind: 'threat', to: 'd5', badge: 'x', label: 'Triệt tiêu Mã tiền đồn d5' },
  ],
  'black:Bxe3': () => [
    { kind: 'threat', to: 'e3', badge: 'x', label: 'Đổi Tượng làm đôi tốt e của Trắng' },
  ],
  'black:cxd5': () => [
    { kind: 'control', to: 'd5', badge: 'shield', label: 'Giữ cặp tốt trung tâm vững chắc' },
  ],
  'black:dxc4': () => [
    { kind: 'control', to: 'c4', badge: 'star', label: 'Nhận Tượng c4 trong Max Lange' },
  ],
  'black:exd4': () => [
    { kind: 'threat', to: 'd4', badge: 'x', label: 'Phá tan trung tâm Trắng' },
    { kind: 'plan', from: 'c5', to: 'b4', badge: 'star', label: 'Chuẩn bị chiếu …Bb4+ phản công' },
  ],
  'black:Ke6': () => [
    { kind: 'control', from: 'e6', to: 'd5', badge: 'shield', label: 'Vua buộc giữ Mã d5 bị ghim kép' },
  ],
  'black:Ke7': () => [
    { kind: 'control', to: 'e7', badge: 'shield', label: 'Giữ Vua gần quân (Traxler)' },
    { kind: 'threat', from: 'c5', to: 'f2', badge: '!', label: 'Dọa phản công dữ dội vào f2' },
  ],
  'black:Ke8': () => [
    { kind: 'control', to: 'e8', badge: 'shield', label: 'Lùi e8 giữ cấu trúc nhưng mất nhập thành' },
  ],
  'black:Kf8': () => [
    { kind: 'threat', to: 'h8', badge: '!', label: 'Tránh chiếu nhưng tự nhốt Xe h8' },
  ],
  'black:Kg8': () => [
    { kind: 'threat', to: 'd5', badge: '!', label: 'Bỏ rơi Mã d5 vào thế mất quân' },
  ],
  'black:Kh7': () => [
    { kind: 'control', to: 'h7', badge: 'shield', label: 'Né trục g nhưng cánh vua dễ hở' },
  ],
  'black:Kh8': () => [
    { kind: 'plan', from: 'f7', to: 'f5', badge: 'star', label: 'Mở cột g/f chuẩn bị đẩy …f5!' },
  ],
  'black:Kxf7': () => [
    { kind: 'threat', to: 'f7', badge: '!', label: 'Vua bị kéo ra f7 — dính Qf3+!' },
  ],
  'black:Na5': () => [
    { kind: 'threat', from: 'a5', to: 'c4', badge: '!', label: 'Đuổi Tượng c4 khỏi đường chéo f7' },
    { kind: 'control', to: 'f7', badge: 'shield', label: 'Giảm sức ép vào f7' },
  ],
  'black:Nb6': ({ after }) => [
    { kind: 'control', from: 'b6', to: 'b7', badge: 'shield', label: 'Bảo vệ điểm yếu b7' },
    ...(hasPiece(after, 'b3', 'w', 'q')
      ? [{ kind: 'control' as const, from: 'b3', to: 'f7', label: 'Chặn đường Hậu b3 nhắm f7' }]
      : [{ kind: 'control' as const, to: 'f7', label: 'Chặn đường công f7' }]),
  ],
  'black:Nd4': () => [
    { kind: 'plan', to: 'd4', badge: 'star', label: 'Phóng Mã vào tiền đồn d4 phản kích' },
    { kind: 'threat', from: 'd4', to: 'c2', label: 'Gây áp lực sâu vào trung tâm' },
  ],
  'black:Nd5': () => [
    { kind: 'plan', to: 'd5', badge: 'star', label: 'Cắm Mã phong tỏa trung tâm d5' },
  ],
  'black:Ne7': () => [
    { kind: 'plan', from: 'e7', to: 'g6', badge: '1', label: 'Xoay Mã sang g6 bảo vệ cánh vua' },
    { kind: 'plan', from: 'c7', to: 'c6', badge: '2', label: 'hoặc chuẩn bị …c6–…d5' },
    { kind: 'plan', from: 'd6', to: 'd5', label: 'Mục tiêu đẩy …d5 chiếm trung tâm' },
  ],
  'black:Ng4': () => [
    { kind: 'threat', from: 'g4', to: 'f2', badge: 'x', label: 'Gây áp lực lên f2' },
    { kind: 'plan', from: 'h7', to: 'h5', badge: 'star', label: 'Chuẩn bị giăng bẫy Cần Câu …h5' },
  ],
  'black:Ng6': () => [
    { kind: 'control', from: 'g6', to: 'e5', badge: 'shield', label: 'Củng cố tốt e5 & thành Vua' },
    { kind: 'plan', from: 'g6', to: 'f4', badge: 'star', label: 'Chuẩn bị nhảy tiền đồn f4' },
  ],
  'black:Nge7': () => [
    { kind: 'plan', from: 'f7', to: 'f5', badge: 'star', label: 'Giữ đường đẩy …f5 phản công' },
  ],
  'black:Nh5': () => [
    { kind: 'plan', from: 'f7', to: 'f5', badge: '1', label: 'Mở đường đẩy …f5' },
    { kind: 'plan', from: 'h5', to: 'f4', badge: '2', label: 'Nhắm sẵn tiền đồn vàng f4' },
  ],
  'black:Nxb4': () => [
    { kind: 'plan', from: 'c2', to: 'c3', badge: '!', label: 'Trắng sắp xây trung tâm c3' },
    { kind: 'plan', from: 'd2', to: 'd4', label: 'và đẩy d4 giành nhịp cực mạnh' },
  ],
  'black:Nxc3': () => [
    { kind: 'threat', to: 'c3', badge: 'x', label: 'Phá cặp tốt trung tâm c3–d4' },
    { kind: 'threat', to: 'd4', label: 'Làm cô lập/yếu tốt d4' },
  ],
  'black:Nxd5': () => [
    { kind: 'control', to: 'd5', badge: 'star', label: 'Đặt Mã ngay trung tâm d5' },
  ],
  'black:Nxe4': ({ after }) => [
    { kind: 'threat', to: 'e4', badge: '!', label: 'Chớp lấy tốt trung tâm e4' },
    ...(hasPiece(after, 'b4', 'b', 'b') && hasPiece(after, 'c3', 'w', 'n')
      ? [{ kind: 'threat' as const, from: 'b4', to: 'c3', badge: 'x' as const, label: 'Mã c3 bị ghim vào Vua!' }]
      : []),
  ],
  'black:Qc7': () => [
    { kind: 'control', from: 'c7', to: 'e5', badge: 'shield', label: 'Tăng bảo vệ tốt e5 & nối hai Xe' },
  ],
  'black:Qd5': ({ after }) => [
    ...(hasPiece(after, 'g5', 'w', 'n')
      ? [{ kind: 'threat' as const, from: 'd5', to: 'g5', badge: '!' as const, label: 'Phản kích Mã g5' }]
      : []),
    { kind: 'control', to: 'd5', badge: 'star', label: 'Hậu chiếm tâm bàn cờ d5' },
  ],
  'black:Qd6': () => [
    { kind: 'control', to: 'd6', badge: 'shield', label: 'Giữ Hậu chủ động bảo vệ trục giữa' },
  ],
  'black:Qd7': () => [
    { kind: 'control', from: 'd7', to: 'b7', badge: 'shield', label: 'Giữ chặt điểm yếu b7' },
    { kind: 'control', from: 'd7', to: 'c6', label: 'Hỗ trợ c6 & kết nối hai Xe' },
  ],
  'black:Qe6': () => [
    { kind: 'control', from: 'e6', to: 'e1', badge: 'shield', label: 'Tranh quyền kiểm soát cột e mở' },
  ],
  'black:Qe7': () => [
    { kind: 'control', from: 'e7', to: 'e5', badge: 'shield', label: 'Bảo vệ e5 & chuẩn bị tháo ghim' },
  ],
  'black:Qf6': () => [
    { kind: 'control', from: 'f6', to: 'f7', badge: 'shield', label: 'Canh ô f7' },
    { kind: 'threat', from: 'f6', to: 'd4', badge: 'x', label: 'Gây áp lực trục trung tâm d4' },
  ],
  'black:Qxc6': () => [
    { kind: 'control', to: 'c6', badge: 'shield', label: 'Giữ cánh hậu gọn không tốt chồng' },
  ],
  'black:Qxf5': () => [
    { kind: 'plan', from: 'e8', to: 'e2', badge: 'star', label: 'Đổi Hậu mở đường Xe xâm nhập hàng 2' },
  ],
  'black:Rad8': () => [
    { kind: 'threat', from: 'd8', to: 'd4', badge: 'x', label: 'Đặt Xe cột d ép trung tâm' },
  ],
  'black:Rb8': () => [
    { kind: 'threat', from: 'b8', to: 'b2', badge: '!', label: 'Phản công thẳng tốt b2 trên cột b' },
  ],
  'black:Re2': () => [
    { kind: 'threat', from: 'e2', to: 'b2', badge: '!', label: 'Xe hàng 2 càn quét toàn bộ tốt gốc!' },
    { kind: 'threat', from: 'e2', to: 'f2', label: 'Uy hiếp cánh vua Trắng' },
  ],
  'black:Re8': () => [
    { kind: 'control', from: 'e8', to: 'e5', badge: 'shield', label: 'Gia cố e5 trên cột e' },
    { kind: 'plan', from: 'd6', to: 'd5', badge: 'star', label: 'Chuẩn bị đẩy …d5 mở trung tâm' },
  ],
  'black:Rfe8': () => [
    { kind: 'control', from: 'e8', to: 'e1', badge: 'star', label: 'Tập trung Xe tranh cột e mở' },
  ],
  'black:Rxe8': () => [
    { kind: 'control', from: 'e8', to: 'e1', badge: 'shield', label: 'Giữ quyền kiểm soát cột e mở' },
  ],
  'black:Bg7': () => [
    { kind: 'control', from: 'g7', to: 'd4', badge: 'star', label: 'Tượng Rồng ngắm thẳng trung tâm d4' },
    { kind: 'threat', from: 'g7', to: 'b2', badge: 'x', label: 'Gây áp lực xuyên tới cánh hậu Trắng' },
  ],
  'black:b4': ({ after }) => [
    ...(hasPiece(after, 'c3', 'w', 'n')
      ? [{ kind: 'threat' as const, from: 'b4', to: 'c3', badge: '!' as const, label: 'Đuổi Mã c3 làm lung lay tốt e4' }]
      : [{ kind: 'control' as const, from: 'b4', to: 'c3', badge: 'shield' as const, label: 'Chiếm đất cánh hậu & kẹp ô c3' }]),
  ],
  'black:Bb7': () => [
    { kind: 'threat', from: 'b7', to: 'e4', badge: 'x', label: 'Tượng b7 bắn thẳng vào gốc tốt e4' },
    { kind: 'control', from: 'b7', to: 'd5', badge: 'shield', label: 'Cặp Tượng đôi kẹp chặt trung tâm' },
  ],
  'black:Nd7': () => [
    { kind: 'plan', from: 'c7', to: 'c5', badge: 'star', label: 'Hỗ trợ đòn phá trung tâm …c5' },
    { kind: 'control', from: 'd7', to: 'e5', badge: 'shield', label: 'Giữ thoáng đường chéo Tượng g7' },
  ],
  'black:Nbd7': () => [
    { kind: 'control', from: 'd7', to: 'e5', badge: 'shield', label: 'Hỗ trợ tốt e5 không chắn Tượng g7' },
  ],
  'black:c5': () => [
    { kind: 'threat', from: 'c5', to: 'd4', badge: '!', label: 'Phá trực diện trung tâm d4 của Trắng' },
    { kind: 'plan', from: 'g7', to: 'b2', badge: 'star', label: 'Mở đường cho Tượng Rồng g7 bùng nổ' },
  ],
  'black:b6': () => [
    { kind: 'plan', from: 'c8', to: 'b7', badge: 'star', label: 'Mở ổ đặt Tượng cánh hậu lên b7' },
    { kind: 'control', from: 'b6', to: 'c5', badge: 'shield', label: 'Gia cố tuyến phòng thủ cánh hậu' },
  ],
  'black:Qa5': () => [
    { kind: 'threat', from: 'a5', to: 'e1', badge: '!', label: 'Ghim Mã c3 vào Vua Trắng' },
    { kind: 'threat', from: 'a5', to: 'c5', badge: 'x', label: 'Tạo áp lực kép cánh hậu & trung tâm' },
  ],
  'black:Qb6': () => [
    { kind: 'threat', from: 'b6', to: 'b2', badge: '!', label: 'Đánh thẳng điểm yếu b2 của London' },
    { kind: 'threat', from: 'b6', to: 'd4', badge: 'x', label: 'Chồng áp lực lên tốt trung tâm d4' },
  ],
  'black:Qxc5': () => [
    { kind: 'control', from: 'c5', to: 'f2', badge: 'star', label: 'Thu hồi tốt c5 & kiểm soát đường chéo a7–g1' },
  ],
  'black:Rc8': () => [
    { kind: 'plan', from: 'c7', to: 'c5', badge: 'star', label: 'Chuẩn bị phá …c5 mở cột c đánh Vua O-O-O' },
    { kind: 'threat', from: 'c8', to: 'c1', badge: 'x', label: 'Xe ngắm thẳng trục Vua cánh hậu' },
  ],
  'black:Bxh6': () => [
    { kind: 'threat', to: 'h6', badge: '!', label: 'Đổi Tượng nhử bẫy Mã g8 canh sẵn h6' },
  ],
  'black:Nxh6': () => [
    { kind: 'threat', to: 'h6', badge: '!', label: 'Thu hoạch trọn quân tại ô h6!' },
  ],
  'black:Bxc3+': () => [
    { kind: 'threat', from: 'c3', to: 'e1', badge: '!', label: 'Chiếu phá vỡ cấu trúc tốt cánh hậu' },
  ],
  'black:Bxf3': () => [
    { kind: 'threat', to: 'f3', badge: 'x', label: 'Xóa quân Mã đang bảo vệ ô d4' },
    { kind: 'plan', from: 'c6', to: 'd4', badge: 'star', label: 'Mở đường cắm Mã vào d4' },
  ],
  'black:cxd4': () => [
    { kind: 'threat', to: 'd4', badge: 'x', label: 'Phá tốt trung tâm d4 của Trắng' },
    { kind: 'plan', from: 'a8', to: 'c8', badge: 'star', label: 'Mở cột c cho Xe phản công' },
  ],
  'black:dxe4': () => [
    { kind: 'threat', to: 'e4', badge: 'x', label: 'Mở trung tâm giải phóng quân nhẹ Đen' },
  ],
  'black:Nh6': () => [
    { kind: 'plan', from: 'h6', to: 'f5', badge: '1', label: 'Xoay Mã qua f5 đánh thẳng vào d4' },
    { kind: 'plan', from: 'f5', to: 'd4', badge: '2', label: 'Tập trung lực đánh sập chốt d4' },
  ],
  'black:Na6': () => [
    { kind: 'plan', from: 'a6', to: 'c7', badge: 'star', label: 'Né chắn Tượng g7 & chuẩn bị xoay vào trung tâm' },
  ],
  'black:Nbc6': () => [
    { kind: 'control', from: 'c6', to: 'd4', badge: 'shield', label: 'Gây áp lực lên trung tâm d4' },
    { kind: 'plan', from: 'f7', to: 'f5', badge: 'star', label: 'Sẵn sàng đẩy …f5 phản công cánh vua' },
  ],
  'black:Nce7': () => [
    { kind: 'plan', from: 'f7', to: 'f5', badge: 'star', label: 'Rút Mã mở đường tung đòn phá …f5' },
  ],
}

// Fallback thông minh bằng chess.js cho PGN cá nhân hoặc các khai cuộc tương lai chưa khai báo tay.
export function inferOpeningVisuals(
  before: Chess,
  after: Chess,
  move: Move,
  goal: string,
): OpeningVisual[] {
  const out: OpeningVisual[] = []
  const moverColor = move.color
  const oppColor = moverColor === 'w' ? 'b' : 'w'

  // 1. Nếu nước đi tạo chiếu -> vẽ mũi tên đỏ tới Vua đối thủ.
  if (after.inCheck()) {
    const oppKing = findKing(after, oppColor)
    if (oppKing) {
      out.push({
        kind: 'threat',
        from: move.to,
        to: oppKing,
        badge: '!',
        label: 'Chiếu Vua đối thủ',
      })
    }
  }

  // 2. Lấy các ô tọa độ cụ thể được nhắc trong lời giải thích (goal).
  const mentioned = [...new Set(goal.match(/\b[a-h][1-8]\b/g) ?? [])].filter(
    (sq) => sq !== move.from && sq !== move.to,
  )
  const attackersFromDest = (sq: Square) =>
    after.attackers(sq, moverColor).includes(move.to as Square)

  for (const sq of mentioned.slice(0, 3)) {
    const piece = after.get(sq as Square)
    const direct = attackersFromDest(sq as Square)
    if (piece && piece.color === oppColor) {
      out.push({
        kind: 'threat',
        from: direct ? move.to : undefined,
        to: sq,
        badge: 'x',
        label: 'Nhắm mục tiêu ' + sq,
      })
    } else if (piece && piece.color === moverColor) {
      out.push({
        kind: 'control',
        from: direct ? move.to : undefined,
        to: sq,
        badge: 'shield',
        label: 'Hỗ trợ ô ' + sq,
      })
    } else {
      out.push({
        kind: direct ? 'control' : 'plan',
        from: direct ? move.to : undefined,
        to: sq,
        badge: direct ? 'shield' : 'star',
        label: (direct ? 'Kiểm soát ' : 'Hướng tới ') + sq,
      })
    }
  }

  // 3. Nếu chưa có visual nào -> tìm mục tiêu đối thủ bị quân vừa đi tấn công hoặc ô trung tâm kiểm soát.
  if (!out.length) {
    const centers: Square[] = ['d4', 'd5', 'e4', 'e5', 'f7', 'f2']
    const enemyTargets: Square[] = []
    for (const row of after.board()) {
      for (const cell of row) {
        if (
          cell &&
          cell.color === oppColor &&
          after.attackers(cell.square, moverColor).includes(move.to as Square)
        ) {
          enemyTargets.push(cell.square)
        }
      }
    }
    if (enemyTargets.length) {
      out.push({
        kind: 'threat',
        from: move.to,
        to: enemyTargets[0],
        badge: 'x',
        label: 'Tạo áp lực lên ' + enemyTargets[0],
      })
    } else {
      const hitCenter = centers.find((sq) =>
        after.attackers(sq, moverColor).includes(move.to as Square),
      )
      if (hitCenter) {
        out.push({
          kind: 'control',
          from: move.to,
          to: hitCenter,
          badge: 'shield',
          label: 'Kiểm soát ô ' + hitCenter,
        })
      } else {
        out.push({
          kind: 'plan',
          to: move.to,
          badge: 'star',
          label: 'Cải thiện vị trí tại ' + move.to,
        })
      }
    }
  }

  // Nếu trước nước đi quân vừa di chuyển là nước ăn quân nhưng chưa có highlight ô đích.
  if (!out.length && move.captured) {
    out.push({
      kind: 'threat',
      to: move.to,
      badge: 'x',
      label: 'Ăn quân tại ' + move.to,
    })
  }
  void before
  return cleanVisuals(out, move, after)
}

export function buildOpeningVisuals(ctx: VisualContext): OpeningVisual[] {
  const exactKey = `${ctx.mover}:${ctx.prev2}:${ctx.move.san}`
  const sideKey = `${ctx.mover}:${ctx.move.san}`
  const builder = exactVisuals[exactKey] ?? sideVisuals[sideKey]
  const curated = builder ? cleanVisuals(builder(ctx), ctx.move, ctx.after) : []
  return curated.length
    ? curated
    : inferOpeningVisuals(ctx.before, ctx.after, ctx.move, ctx.goal)
}
