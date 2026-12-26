import { useState, useEffect, useRef, lazy, Suspense, useMemo } from 'react'
import { guideKey, guideStory } from '@content/guides/stories'
import {
  CourseIntro,
  IntroReplay,
  CourseHelp,
  useReduced,
} from './features/welcome/StoryPlayer'
import { edit } from '@engine/storage.db'
import { missing } from '@engine/unlock.engine'
import {
  Route,
  useNavigate,
  Routes,
  NavLink,
  Link,
  useLocation,
} from 'react-router-dom'
import {
  Map,
  Castle,
  Trophy,
  Layers,
  UserRound,
  Settings,
  Flame,
  Star,
  WifiOff,
  CloudCheck,
} from 'lucide-react'
import { useRegisterSW } from 'virtual:pwa-register/react'
import { load } from '@engine/catalog'
import { Catalog, useP } from '@shared/ui'
import { streak } from '@engine/fsrs.engine'
import { imported } from '@engine/pgn-importer'
import type { Track } from '@models/track.types'
import { Welcome, ColorMode } from './features/welcome/Welcome'
import { Tour } from './features/welcome/Tour'
import { QuickLook } from './features/profile/Appearance'
import { boards } from '@content/preferences'
import Home from './features/home/Home'
import Path from './features/path/Path'
const Lobby = lazy(() => import('./features/openings/Lobby')),
  Review = lazy(() => import('./features/review/Review')),
  Basics = lazy(() => import('./features/exercises/Basics')),
  Lesson = lazy(() => import('./features/exercises/Lesson')),
  Exam = lazy(() =>
    import('./features/exam/Exam').then((m) => ({ default: m.Exam })),
  ),
  Profile = lazy(() => import('./features/profile/Profile')),
  SettingsPage = lazy(() =>
    import('./features/profile/Profile').then((m) => ({
      default: m.SettingsView,
    })),
  ),
  Backup = lazy(() => import('./features/profile/Backup'))
const links = [
  ['/', 'Lộ trình', Map],
  ['/openings', 'Khai cuộc', Castle],
  ['/exam', 'Giải đề', Trophy],
  ['/review', 'Ôn tập', Layers],
  ['/profile', 'Hồ sơ', UserRound],
] as const
function tabIndex(pathname: string) {
  if (pathname === '/') return 0
  if (pathname.startsWith('/openings')) return 1
  if (pathname.startsWith('/exam')) return 2
  if (pathname.startsWith('/review')) return 3
  if (pathname.startsWith('/profile')) return 4
  return -1
}
export function App({ tracks }: { tracks: Track[] }) {
  const nav = useNavigate(),
    reduced = useReduced()
  const loc = useLocation(),
    p = useP(),
    url = loc.pathname,
    special =
      url === '/basics' ||
      url.startsWith('/lesson/') ||
      url.startsWith('/exam/run/'),
    [online, set] = useState(navigator.onLine)
  const navTrack = useRef({
    path: url,
    tab: tabIndex(url),
    dir: 'drill' as 'forward' | 'back' | 'drill',
  })
  if (navTrack.current.path !== url) {
    const prevTab = navTrack.current.tab
    const nextTab = tabIndex(url)
    const dir =
      prevTab >= 0 && nextTab >= 0 && prevTab !== nextTab
        ? nextTab > prevTab
          ? 'forward'
          : 'back'
        : url === '/openings/black' && navTrack.current.path.startsWith('/openings')
          ? 'forward'
          : url === '/openings/white' && navTrack.current.path === '/openings/black'
            ? 'back'
            : 'drill'
    navTrack.current = { path: url, tab: nextTab, dir }
  }
  const navDir = navTrack.current.dir
  const {
    needRefresh: [refresh],
    offlineReady: [ready],
    updateServiceWorker,
  } = useRegisterSW()
  const json = JSON.stringify(p.packs)
  const [loaded, remember] = useState<Record<string, Track>>({})
  const required = tracks.filter(
    (t) =>
      !loaded[t.id] &&
      (url.startsWith('/exam') ||
        url === '/track/' + t.id ||
        (url.startsWith('/lesson/') &&
          t.units.some((u) =>
            u.lessons.some((l) => url === '/lesson/' + l.id),
          ))),
  )
  const [failed, error] = useState(false)
  useEffect(() => {
    if (required.length)
      Promise.all(required.map(load))
        .then((items) =>
          remember((prev) => ({
            ...prev,
            ...Object.fromEntries(items.map((x) => [x.id, x])),
          })),
        )
        .catch(() => error(true))
  }, [url])
  const ts = useMemo(
    () => [...tracks.map((t) => loaded[t.id] ?? t), ...p.packs.map(imported)],
    [json, tracks, loaded],
  )
  const [, minute] = useState(0)
  useEffect(() => {
    const fn = () => set(navigator.onLine)
    window.addEventListener('online', fn)
    window.addEventListener('offline', fn)
    const timer = setInterval(() => minute((x) => x + 1), 30000)
    return () => {
      clearInterval(timer)
      window.removeEventListener('online', fn)
      window.removeEventListener('offline', fn)
    }
  }, [])
  useEffect(() => {
    if (p.settings.tour < 0) window.scrollTo(0, 0)
  }, [loc.key, p.settings.tour])
  useEffect(() => {
    document.documentElement.dataset.theme = p.settings.dark ? 'dark' : 'light'
    document.documentElement.dataset.accent = p.settings.accent
    const b = boards.find((x) => x[0] === p.settings.board) ?? boards[0]
    document.body.style.setProperty('--tile1', b[2])
    document.body.style.setProperty('--tile2', b[3])
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', p.settings.dark ? '#131d29' : '#faf9f6')
  }, [p.settings.dark, p.settings.board, p.settings.accent])
  useEffect(() => {
    document.documentElement.dataset.reduced = String(reduced)
  }, [reduced])
  if (!p.settings.introduced) return <Welcome />
  if (url === '/gioi-thieu')
    return (
      <IntroReplay
        close={() =>
          nav(loc.state?.settings ? '/profile/settings' : '/', {
            replace: true,
          })
        }
      />
    )
  const track = ts.find(
    (t) =>
      url === '/track/' + t.id ||
      (url.startsWith('/lesson/') &&
        t.units.some((u) => u.lessons.some((l) => url === '/lesson/' + l.id))),
  )
  const course =
    url === '/basics'
      ? { id: 'basics', name: 'Làm quen bàn cờ' }
      : track
        ? {
            id: guideKey(track),
            name:
              track.group === 'Cá nhân'
                ? 'Biến cá nhân'
                : track.side
                  ? 'Kho khai cuộc'
                  : track.name,
          }
        : null
  const params = new URLSearchParams(loc.search)
  const lessonUnit = track?.units.find((u) =>
    u.lessons.some((l) => url === '/lesson/' + l.id),
  )
  if (
    course &&
    p.settings.tour < 0 &&
    !params.has('review') &&
    !params.has('back') &&
    !p.seenGuides.includes(course.id) &&
    guideStory(course.id).length &&
    (!track || !missing(p, ts, track, lessonUnit).length)
  ) {
    return (
      <CourseIntro
        key={course.id}
        id={course.id}
        name={course.name}
        close={() => {
          edit((d) => {
            if (!d.seenGuides.includes(course.id)) d.seenGuides.push(course.id)
          })
        }}
      />
    )
  }
  const title =
    url === '/'
      ? p.settings.displayName.trim()
        ? 'Chào, ' + p.settings.displayName.trim() + '!'
        : 'Chào bạn!'
      : url.startsWith('/track')
        ? 'Lộ trình học'
        : url.startsWith('/openings')
          ? 'Kho khai cuộc'
          : url === '/profile/settings'
            ? 'Cài đặt'
            : url === '/profile/backup'
              ? 'Chuyển máy'
              : url === '/basics'
                ? 'Làm quen bàn cờ'
                : url.startsWith('/lesson')
                  ? 'Bài học'
                  : links.find((x) => x[0] !== '/' && url.startsWith(x[0]))?.[1]
  return (
    <Catalog.Provider value={ts}>
      <aside className={special ? 'focus' : ''}>
        <Link className="brand" to="/">
          <img src={import.meta.env.BASE_URL + 'seal.svg'} />
          <span>
            Chess<b>Noob</b>
          </span>
        </Link>
        <nav>
          {links.map(([to, n, Icon]) => (
            <NavLink
              to={to}
              data-tour-tab={to}
              replace={p.settings.tour >= 0}
              key={n}
              end={to === '/'}
              className={({ isActive }) =>
                isActive || (to === '/' && /^\/(track|lesson|basics)/.test(url))
                  ? 'active'
                  : ''
              }
            >
              <Icon size={23} />
              {n}
            </NavLink>
          ))}
        </nav>
        <footer>
          <Link to="/profile/settings">
            <Settings size={22} />
            Cài đặt
          </Link>
          <small>
            {online ? <CloudCheck size={18} /> : <WifiOff size={18} />}{' '}
            {online
              ? ready || navigator.serviceWorker?.controller
                ? 'Sẵn sàng ngoại tuyến'
                : 'Đang kết nối'
              : 'Đang ngoại tuyến'}
          </small>
        </footer>
      </aside>
      <main className={special ? 'focus' : ''}>
        <div className="container">
          <header>
            <div className="headerTitle">
              <h1 key={title} className="pageTitle">
                {title}
              </h1>
              {course && <CourseHelp id={course.id} name={course.name} />}
            </div>
            <div className="stats">
              <Link to="/profile" title="Chuỗi ngày học">
                <Flame size={24} fill="#ffab37" stroke="#ef811f" />
                {streak(p)}
              </Link>
              <Link to="/profile" title="Điểm kinh nghiệm">
                <Star size={23} fill="#ffcf4b" stroke="#e6a826" />
                {Object.values(p.days).reduce((a, b) => a + b.xp, 0)} XP
              </Link>
              {special && <QuickLook />}
              <ColorMode />
              <Link to="/profile" className="avatar" aria-label="Xem hồ sơ">
                {p.settings.displayName
                  .trim()
                  .charAt(0)
                  .toLocaleUpperCase('vi') || <UserRound size={19} />}
              </Link>
            </div>
          </header>
          {refresh && !special && (
            <button
              className="notice"
              onClick={() => updateServiceWorker(true)}
            >
              Có bản cập nhật mới · Tải lại
            </button>
          )}
          {required.length ? (
            failed ? (
              <button onClick={() => location.reload()}>
                Không mở được bài. Thử lại
              </button>
            ) : (
              <p>Đang mở…</p>
            )
          ) : (
            <Suspense fallback={<p>Đang mở…</p>}>
              <div
                className="routeStage"
                key={loc.pathname}
                data-nav-dir={navDir}
              >
                <Routes location={loc} key={loc.pathname + loc.search}>
                  <Route path="/" element={<Home />} />
                  <Route path="/track/:id" element={<Path />} />
                  <Route path="/basics" element={<Basics />} />
                  <Route path="/lesson/:id" element={<Lesson />} />
                  <Route path="/openings/:side?" element={<Lobby />} />
                  <Route path="/review/:side?" element={<Review />} />
                  <Route path="/exam" element={<Exam />} />
                  <Route path="/exam/bypass/:bypass" element={<Exam />} />
                  <Route path="/exam/run/:id/:question?" element={<Exam />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/profile/settings" element={<SettingsPage />} />
                  <Route path="/profile/backup" element={<Backup />} />
                  <Route path="*" element={<Home />} />
                </Routes>
              </div>
            </Suspense>
          )}
        </div>
      </main>
      {p.settings.tour >= 0 && <Tour />}
    </Catalog.Provider>
  )
}
