import { Help } from '../welcome/Help'
import { useState, useEffect } from 'react'
import { pack, unpack, merge } from '@engine/backup.service'
import { useP, Back } from '@shared/ui'
import { day, streak } from '@engine/fsrs.engine'
import { edit, restore, hasUndo } from '@engine/storage.db'
import type { Progress } from '@models/progress.types'
import { Share2, Download, Copy, Undo2 } from 'lucide-react'
export default function Backup() {
  const p = useP(),
    [draft, preview] = useState<Progress>(),
    [code, set] = useState(''),
    [status, msg] = useState(''),
    [undo, can] = useState(false)
  useEffect(() => {
    if (!status) return
    const id = setTimeout(() => msg(''), 4500)
    return () => clearTimeout(id)
  }, [status])
  useEffect(() => {
    hasUndo().then(can)
  }, [p])
  async function run(fn: () => Promise<void>) {
    msg('')
    try {
      await fn()
    } catch (e) {
      msg(
        e instanceof Error && /[À-ỹ]/.test(e.message)
          ? e.message
          : 'Không thể thực hiện. Kiểm tra lại tệp hoặc mã sao lưu.',
      )
    }
  }
  async function send(type: string) {
    const raw = await pack(p, type === 'code')
    if (type === 'code') {
      set(raw)
      try {
        await navigator.clipboard.writeText(raw)
        msg('Đã sao chép mã.')
      } catch {
        msg('Chọn và sao chép mã trong ô bên dưới.')
      }
    } else {
      const file = new File([raw], 'chessnoob-backup-' + day() + '.json', {
        type: 'application/json',
      })
      if (type === 'share' && navigator.canShare?.({ files: [file] }))
        await navigator.share({ files: [file] })
      else {
        const a = document.createElement('a')
        a.href = URL.createObjectURL(file)
        a.download = file.name
        a.click()
        setTimeout(() => URL.revokeObjectURL(a.href), 5000)
        msg(
          type === 'share'
            ? 'Máy này chưa hỗ trợ chia sẻ tệp. Đã tải JSON.'
            : 'Đã tạo tệp sao lưu.',
        )
      }
    }
    await edit((d) => {
      d.backup = Date.now()
    })
  }
  async function apply(data?: Progress) {
    if (data) data.settings = { ...data.settings, introduced: true, tour: -1 }
    await restore(data)
    preview(undefined)
    set('')
    msg(data ? 'Đã nhập dữ liệu.' : 'Đã hoàn tác.')
  }
  return (
    <div className="narrow stack">
      <Back to="/profile" label="Hồ sơ" />
      <h2 className="withHelp">
        Sao lưu & chuyển máy
        <Help topic="backup" />
      </h2>
      <div className="panel stack">
        <b>1. Tạo bản sao trên máy cũ</b>
        <p>Tệp JSON giữ toàn bộ dữ liệu. Mã ngắn bỏ qua lịch sử đề đã nộp.</p>
        <button className="primary" onClick={() => run(() => send('file'))}>
          <Download />
          Tải tệp JSON
        </button>
        <button onClick={() => run(() => send('share'))}>
          <Share2 />
          Chia sẻ tệp
        </button>
        <button onClick={() => run(() => send('code'))}>
          <Copy />
          Sao chép mã sao lưu
        </button>
      </div>
      <div className="panel stack">
        <b>2. Gửi sang máy mới</b>
        <p>
          Gửi tệp hoặc mã tới chính mình qua Zalo, Drive hay Quick Share. Mở
          ChessNoob trên máy mới và vào Hồ sơ → Sao lưu & chuyển máy.
        </p>
      </div>
      <div className="panel stack">
        <b>3. Xem trước rồi nhập</b>
        <input
          type="file"
          accept=".json"
          onChange={(e) => {
            const f = e.target.files?.[0]
            preview(undefined)
            if (f) run(async () => preview(await unpack(await f.text())))
          }}
        />
        <textarea
          rows={3}
          placeholder="Hoặc dán mã tại đây"
          value={code}
          onChange={(e) => {
            set(e.target.value)
            preview(undefined)
          }}
        />
        <button
          disabled={!code}
          onClick={() => run(async () => preview(await unpack(code)))}
        >
          Xem trước mã
        </button>
        {draft && (
          <div className="notice stack">
            <b>Bản sao ngày {day(new Date(draft.backup))}</b>
            {draft.settings.displayName && (
              <span>{draft.settings.displayName}</span>
            )}
            <span>
              {draft.packs.length} bộ PGN ·{' '}
              {draft.attempts.filter((x) => !x.end).length} đề đang làm
            </span>
            <p>
              Chuỗi {streak(draft)} ngày · {Object.keys(draft.mastery).length}{' '}
              bài · {Object.keys(draft.cards).length} thẻ
            </p>
            <button
              className="primary"
              onClick={() => run(() => apply(merge(p, draft)))}
            >
              Gộp tiến độ thông minh
            </button>
            <button onClick={() => run(() => apply(draft))}>
              Khôi phục toàn bộ
            </button>
          </div>
        )}
      </div>
      {undo && (
        <button onClick={() => run(() => apply())}>
          <Undo2 /> Hoàn tác khôi phục
        </button>
      )}
      {status && (
        <div role="status" className="toast notice">
          {status}
        </div>
      )}
    </div>
  )
}
