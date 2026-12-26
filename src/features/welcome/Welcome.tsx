import { FlowText } from './FlowText'
import { Help } from './Help'
import { StoryPlayer } from './StoryPlayer'
import { welcomeStory } from '@content/guides/stories'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Sun, Moon } from 'lucide-react'
import { useP } from '@shared/ui'
import { edit } from '@engine/storage.db'
import { aims, goals } from '@content/preferences'
import type { UserSettings } from '@models/progress.types'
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
  inSettings = false,
}: {
  inSettings?: boolean
  s: UserSettings
  set: (v: Partial<UserSettings>) => void
}) {
  return (
    <div className="stack pace">
      <b>Bạn muốn học bao nhiêu lượt mỗi ngày?</b>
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
        1 lượt = hoàn thành 1 bài học mới hoặc 1 bài ôn tập (khoảng{' '}
        {s.target * 5} phút/ngày).
      </small>
      <b className="withHelp">
        Bạn muốn giải tối đa bao nhiêu đề mỗi ngày?
        {inSettings && <Help topic="daily" />}
      </b>
      <div className="aimRow" data-guide="daily">
        {[1, 2, 3, 0].map((n) => (
          <button
            type="button"
            key={n}
            aria-pressed={n === s.exams}
            onClick={() => set({ exams: n })}
          >
            {n ? n + ' đề' : 'Tùy sức'}
          </button>
        ))}
      </div>
      <small>Áp dụng cho cả đề chuyên đề và Đại đề tổng hợp.</small>
    </div>
  )
}
export function Welcome() {
  const p = useP(),
    [step, setStep] = useState(0),
    [stepDir, setStepDir] = useState<1 | -1>(1),
    [draft, update] = useState(p.settings),
    nav = useNavigate()
  function go(next: number) {
    setStepDir(next >= step ? 1 : -1)
    setStep(next)
  }
  const patch = (fields: Partial<UserSettings>) =>
    update({ ...draft, ...fields })
  function enter(tour: boolean, restore = false) {
    edit((d) => {
      d.settings = {
        ...draft,
        displayName: draft.displayName.trim(),
        dark: d.settings.dark,
        lowMotion: d.settings.lowMotion,
        allowMotion: d.settings.allowMotion,
        introduced: true,
        tour: tour ? 0 : -1,
      }
    })
    if (restore) nav('/profile/backup', { replace: true })
    else if (
      tour ||
      location.hash.includes('/profile/settings') ||
      location.hash.includes('/gioi-thieu')
    )
      nav('/', { replace: true })
  }
  if (step === 0) {
    const resume = !!(Object.keys(p.mastery).length || p.basics.length)
    return (
      <StoryPlayer
        slides={welcomeStory}
        onSkip={() => enter(false)}
        onDone={() => go(1)}
        recover={() => enter(false, !resume)}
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
            <button className="bare" onClick={() => enter(false)}>
              Bỏ qua
            </button>
          </div>
        </div>
        <form
          key={step}
          className={'setupBody popIn ' + (stepDir > 0 ? 'fromNext' : 'fromPrev')}
          onSubmit={(e) => {
            e.preventDefault()
            if (step === 3) enter(true)
            else go(step + 1)
          }}
        >
          <div className="stepCount">
            <span>{step} / 3</span>
            {[1, 2, 3].map((k) => (
              <i className={k <= step ? 'passed' : ''} key={k} />
            ))}
          </div>
          <h1>
            <FlowText
              heading
              pace="setup"
              delay={60}
              text={
                step === 1
                  ? 'Bạn tên là gì?'
                  : step === 2
                    ? 'Bạn muốn cải thiện điểm nào trước?'
                    : 'Nhịp học của bạn'
              }
            />
          </h1>
          {step === 1 ? (
            <>
              <input
                autoFocus
                aria-label="Tên của bạn"
                autoComplete="given-name"
                placeholder="Tên hoặc biệt danh"
                value={draft.displayName}
                maxLength={28}
                onChange={(e) => patch({ displayName: e.target.value })}
              />
              <small>Bạn có thể đổi tên trong Hồ sơ → Cài đặt.</small>
            </>
          ) : step === 2 ? (
            <div className="goals">
              {aims.map((v, i) => (
                <button
                  type="button"
                  aria-pressed={draft.goal === v.key}
                  onClick={() => patch({ goal: v.key })}
                  key={v.key}
                >
                  <img
                    alt=""
                    src={
                      import.meta.env.BASE_URL +
                      'pieces/porcelain/white-' +
                      ['pawn', 'knight', 'rook', 'king'][i] +
                      '.svg'
                    }
                  />
                  <div className="grow">
                    <b>{v.title}</b>
                    <small>{v.detail}</small>
                  </div>
                  {draft.goal === v.key && (
                    <span className="choiceCheck">
                      <Check size={17} />
                    </span>
                  )}
                </button>
              ))}
            </div>
          ) : (
            <DailyChoice s={draft} set={patch} />
          )}
          <div className="row actions">
            <button type="button" className="bare" onClick={() => go(step - 1)}>
              <ArrowLeft size={17} />
              Quay lại
            </button>
            <button className="primary">
              {step === 3 ? 'Vào học' : 'Tiếp tục'} <ArrowRight size={17} />
            </button>
          </div>
        </form>
        <div className="credit">
          Được làm bởi <strong>Hoàng The Elegant</strong>.
        </div>
      </section>
    </div>
  )
}
