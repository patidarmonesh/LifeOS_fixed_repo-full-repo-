import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  Home,
  BarChart2,
  Clock,
  BookOpen,
  MoreHorizontal,
  Bot,
  CheckSquare,
  Heart,
  FileText,
  PieChart,
  Settings,
} from 'lucide-react'
import { useState } from 'react'

const primaryTabs = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/finance', icon: BarChart2, label: 'Finance' },
  { to: '/timeflow', icon: Clock, label: 'Time' },
  { to: '/study', icon: BookOpen, label: 'Study' },
]

const moreTabs = [
  { to: '/habits', icon: CheckSquare, label: 'Habits' },
  { to: '/health', icon: Heart, label: 'Health' },
  { to: '/journal', icon: FileText, label: 'Journal' },
  { to: '/ai', icon: Bot, label: 'AI Chat' },
  { to: '/analytics', icon: PieChart, label: 'Analytics' },
  { to: '/settings', icon: Settings, label: 'Settings' },
]

export default function BottomNav() {
  const [isMoreOpen, setIsMoreOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isMoreActive = moreTabs.some(tab => location.pathname === tab.to)

  const navItemStyle = isActive => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '3px',
    padding: '8px 8px',
    minWidth: '56px',
    height: '100%',
    color: isActive ? 'var(--accent-indigo)' : 'var(--text-muted)',
    textDecoration: 'none',
    fontSize: '10px',
    fontWeight: '600',
    transform: isActive ? 'scale(1.05)' : 'scale(1)',
    transition: 'all 0.15s ease',
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    WebkitTapHighlightColor: 'transparent',
  })

  const goToMorePage = to => {
    navigate(to)
    setIsMoreOpen(false)
  }

  return (
    <>
      {isMoreOpen && (
        <div
          onClick={() => setIsMoreOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.45)',
            zIndex: 99,
          }}
        >
          <div
            onClick={event => event.stopPropagation()}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              background: 'var(--bg-secondary)',
              borderTop: '1px solid var(--border)',
              borderRadius: '18px 18px 0 0',
              padding: '10px 18px calc(86px + env(safe-area-inset-bottom))',
              boxShadow: '0 -20px 60px rgba(2,6,23,0.35)',
              animation: 'moreDrawerIn 0.18s ease',
            }}
          >
            <div
              style={{
                width: 42,
                height: 4,
                borderRadius: 999,
                background: 'var(--border-focus)',
                margin: '0 auto 14px',
              }}
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
              {moreTabs.map(({ to, icon: Icon, label }) => (
                <button
                  key={to}
                  onClick={() => goToMorePage(to)}
                  style={{
                    minHeight: 56,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '12px',
                    borderRadius: 12,
                    border: '1px solid var(--border)',
                    background: location.pathname === to ? 'rgba(99,102,241,0.14)' : 'var(--bg-card)',
                    color: location.pathname === to ? 'var(--accent-indigo)' : 'var(--text-primary)',
                    cursor: 'pointer',
                    fontWeight: 700,
                    WebkitTapHighlightColor: 'transparent',
                  }}
                >
                  <Icon size={18} />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <nav
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          height: '64px',
          background: 'var(--bg-secondary)',
          borderTop: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          zIndex: 100,
          paddingBottom: 'env(safe-area-inset-bottom)',
        }}
      >
        {primaryTabs.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} end={to === '/'} style={({ isActive }) => navItemStyle(isActive)}>
            <Icon size={20} />
            <span>{label}</span>
          </NavLink>
        ))}
        <button onClick={() => setIsMoreOpen(open => !open)} style={navItemStyle(isMoreActive || isMoreOpen)}>
          <MoreHorizontal size={20} />
          <span>More</span>
        </button>
      </nav>

      <style>{`
        @keyframes moreDrawerIn {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
      `}</style>
    </>
  )
}
