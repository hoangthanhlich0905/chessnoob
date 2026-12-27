import './pwa'
import '@shared/styles/fonts.css'
import './shared/styles/tokens.css'
import './shared/styles/atelier.css'
import './shared/styles/plan.css'
import './shared/styles/welcome.css'
import './shared/styles/film.css'
import './shared/styles/guidance.css'
import './shared/styles/motion.css'
import './shared/styles/setup.css'
import { installTapFeedback } from '@shared/motion'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { init } from '@engine/storage.db'
import { defs } from '@engine/catalog'
import summary from './content/catalog.generated.json'
import type { UnitDefinition } from '@models/track.types'
import { App } from './App'
installTapFeedback()
const root = createRoot(document.getElementById('root')!)
const tracks = defs.map((d) => ({
  ...d,
  units: (summary as Record<string, UnitDefinition[]>)[d.id],
}))
init()
  .then(() =>
    root.render(
      <HashRouter>
        <App tracks={tracks} />
      </HashRouter>,
    ),
  )
  .catch((error) => {
    console.error(error)
    root.render(
      <p>Không thể mở dữ liệu. Hãy kiểm tra dung lượng và tải lại trang.</p>,
    )
  })
