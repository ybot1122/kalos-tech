import { useState } from 'react'
import { Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import HomePage from './pages/HomePage.jsx'
import VerseMemoryToolPage from './pages/VerseMemoryToolPage.jsx'
import YourPageHerePage from './pages/YourPageHerePage.jsx'

function App() {
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navigationItems = [
    { to: '/', label: 'Home' },
    { to: '/verse-memory-tool', label: 'Verse Memory Tool' },
    { to: '/your-page-here', label: 'Your page here' },
  ]

  const currentPageLabel =
    navigationItems.find((item) => item.to === location.pathname)?.label ?? 'Menu'

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-brand">
          <img src="/tech-data-ai-logo.png" alt="Kalos Techies logo" className="site-logo" />
          <div className="site-brand-text">
            <h1>Kalos Techies</h1>
            <p>Build tools, share ideas, and help new developers grow.</p>
          </div>
        </div>
      </header>

      <nav className="site-nav site-nav-desktop" aria-label="Main navigation">
        {navigationItems.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.to === '/'}>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <nav className="site-nav-mobile" aria-label="Mobile navigation">
        <button
          type="button"
          className="mobile-menu-toggle"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu-panel"
          onClick={() => setIsMobileMenuOpen((previous) => !previous)}
        >
          <span className="mobile-menu-icon" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
          </span>
          <span className="mobile-menu-text">{currentPageLabel}</span>
        </button>

        <div
          id="mobile-menu-panel"
          className={`mobile-menu-panel ${isMobileMenuOpen ? 'open' : ''}`}
        >
          {navigationItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>

      <main className="page-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/verse-memory-tool" element={<VerseMemoryToolPage />} />
          <Route path="/your-page-here" element={<YourPageHerePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
