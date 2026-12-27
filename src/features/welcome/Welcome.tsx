import { StoryPlayer } from './StoryPlayer'
import { welcomeStory } from '@content/guides/stories'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sun, Moon } from 'lucide-react'
import { useP } from '@shared/ui'
import { edit } from '@engine/storage.db'
import { goals } from '@content/preferences'
import type { UserSettings } from '@models/progress.types'
import { PlanWizard } from '../plan/PlanWizard'

export function ColorMode() {
  const s = useP().settings
  return (
    <button
      type="button"
      className="roundBtn modeToggle"
      title={s.dark ? 'Đổi sang chế độ sáng' : 'Đổi sang chế độ tối'}
      aria-label={s.dark ? 'Đổi sang chế độ sáng' : 'Đổi sang chế độ tối'}
      onClick={() =>
        edit((d) => {
          d.settings.dark = !d.settings.dark
        })
      }
    >
      <span key={s.dark ? 'sun' : 'moon'} className="modeIcon">
        {s.dark ? <Sun /> : <Moon />}
      </span>
    </button>
  )
}

export function DailyChoice({
  s,
  set,
}: {
  inSettings?: boolean
  s: UserSettings
  set: (v: Partial<UserSettings>) => void
}) {
  return (
    <div className="stack pace">
      <b>Bạn muốn học bao nhiêu lượt trên ChessNoob mỗi ngày?</b>
      <div className="aimRow">
        {goals.map((n) => (
          <button
            type="button"
            key={n}
            aria-pressed={n === s.target}
            onClick={() => set({ target: n })}
          >
            {n} lượt
          </button>
        ))}
      </div>
      <small>
        1 lượt = hoàn thành 1 bài học mới hoặc 1 lượt ôn tập FSRS (khoảng{' '}
        {s.target * 5} phút/ngày).
      </small>
    </div>
  )
}

export function Welcome() {
  const p = useP(),
    [showSetup, setShowSetup] = useState(false),
    nav = useNavigate()

  function skip(restore = false) {
    edit((d) => {
      d.settings.introduced = true
      d.settings.tour = -1
    })
    if (restore) nav('/profile/backup', { replace: true })
    else nav('/', { replace: true })
  }

  if (!showSetup) {
    const resume = !!(Object.keys(p.mastery).length || p.plan.configured)
    return (
      <StoryPlayer
        slides={welcomeStory}
        onSkip={() => skip(false)}
        onDone={() => setShowSetup(true)}
        recover={() => skip(!resume)}
        resume={resume}
      />
    )
  }

  return (
    <div className="welcome setup">
      <div className="print">
        <img
          src={import.meta.env.BASE_URL + 'cover.webp'}
          alt="Quân Mã bằng sứ trước vầng mặt trời đỏ và núi xa"
        />
      </div>
      <section className="paper">
        <div className="welcomeTop">
          <div className="signature">
            <img alt="" src={import.meta.env.BASE_URL + 'seal.svg'} />
            ChessNoob
          </div>
          <div className="inline">
            <ColorMode />
            <button className="bare" onClick={() => skip(false)}>
              Bỏ qua
            </button>
          </div>
        </div>
        <PlanWizard
          initial={p}
          mode="onboarding"
          onBackFromStep1={() => setShowSetup(false)}
          onFinish={() => nav('/', { replace: true })}
        />
        <div className="credit">
          Được làm bởi <strong>Hoàng The Elegant</strong>.
        </div>
      </section>
    </div>
  )
}
