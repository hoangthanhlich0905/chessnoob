import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Offline-bundled Vietnamese & Monospace typography
import '@fontsource/be-vietnam-pro/400.css';
import '@fontsource/be-vietnam-pro/500.css';
import '@fontsource/be-vietnam-pro/600.css';
import '@fontsource/be-vietnam-pro/700.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/600.css';
import '@fontsource/jetbrains-mono/700.css';

// Official Lichess Chessground core + crisp inline SVG cburnett pieces
import '@lichess-org/chessground/assets/chessground.base.css';
import '@lichess-org/chessground/assets/chessground.cburnett.css';

// ChessNoob Calm Craftsmanship 90-8-2 Design System
import '@shared/styles/tokens.css';
import '@shared/styles/reset.css';
import '@shared/styles/board-themes.css';

import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
