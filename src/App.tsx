import { lazy, Suspense, useLayoutEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { TopBar } from './components/layout/TopBar'
import { HomePage } from './pages/HomePage'
import { LibraryDetailPage } from './pages/LibraryDetailPage'
import { LibraryPage } from './pages/LibraryPage'
import { PaperRouter } from './pages/PaperRouter'

type Theme = 'light' | 'dark'
const ReadingPage = lazy(() => import('./pages/ReadingPage'))
const PretrainingPage = lazy(() => import('./pages/PretrainingPage'))
const InferencePage = lazy(() => import('./pages/InferencePage'))
const ArchitecturePage = lazy(() => import('./pages/ArchitecturePage'))

export default function App() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  )

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme

    try {
      window.localStorage.setItem('orbit-theme', theme)
    } catch {
      // The current theme still applies when browser storage is unavailable.
    }
  }, [theme])

  return (
    <div className="app-shell">
      <div className="grain" aria-hidden />
      <div className="app-header">
        <TopBar />
        <button
          type="button"
          className="chip theme-toggle"
          aria-label={theme === 'light' ? '切换为暗色主题' : '切换为亮色主题'}
          aria-pressed={theme === 'light'}
          onClick={() => setTheme(current => current === 'light' ? 'dark' : 'light')}
        >
          {theme === 'light' ? '☾ 暗色' : '☼ 亮色'}
        </button>
      </div>
      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/reading/:id?" element={<Suspense fallback={<p>正在载入精读目录…</p>}><ReadingPage /></Suspense>} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="/library/:id" element={<LibraryDetailPage />} />
          <Route path="/papers/:slug" element={<PaperRouter />} />
          <Route path="/topics/pretraining" element={<Suspense fallback={<div role="status" style={{padding:32}}>正在载入预训练专题…</div>}><PretrainingPage /></Suspense>} />
          <Route path="/topics/inference" element={<Suspense fallback={<div role="status" style={{padding:32}}>正在载入推理 Infra 学院…</div>}><InferencePage /></Suspense>} />
          <Route path="/topics/architecture" element={<Suspense fallback={<div role="status" style={{padding:32}}>正在载入模型架构图谱…</div>}><ArchitecturePage /></Suspense>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}
