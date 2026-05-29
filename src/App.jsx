import { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { AppProvider } from './context/AppContext'
import { ToastContainer, ToastProvider } from './context/ToastContext'
import Auth from './pages/Auth'
import AppShell from './components/layout/AppShell'
import PageErrorBoundary from './components/ui/PageErrorBoundary'

const Home = lazy(() => import('./pages/Home'))
const Finance = lazy(() => import('./pages/Finance'))
const TimeFlow = lazy(() => import('./pages/TimeFlow'))
const Study = lazy(() => import('./pages/Study'))
const Habits = lazy(() => import('./pages/Habits'))
const Health = lazy(() => import('./pages/Health'))
const Journal = lazy(() => import('./pages/Journal'))
const AIChat = lazy(() => import('./pages/AIChat'))
const Analytics = lazy(() => import('./pages/Analytics'))
const Settings = lazy(() => import('./pages/Settings'))

function ProtectedRoute({ children }) {
  const { user, isLoading, isAuthReady } = useAuth()

  if (isLoading || !isAuthReady) {
    return (
      <div style={{ padding: 24, color: 'var(--text-muted)' }}>
        Loading...
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/auth" replace />
  }

  return children
}

function AppRoutes() {
  const { user, isLoading, isAuthReady } = useAuth()

  if (isLoading || !isAuthReady) {
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
        <div style={{ color: 'var(--text-muted)' }}>Loading Life OS...</div>
      </div>
    )
  }

  return (
    <Routes>
      <Route
        path="/auth"
        element={user ? <Navigate to="/" replace /> : <Auth />}
      />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppShell>
              <PageRoute>
                <Home />
              </PageRoute>
            </AppShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/finance"
        element={
          <ProtectedRoute>
            <AppShell>
              <PageRoute>
                <Finance />
              </PageRoute>
            </AppShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/timeflow"
        element={
          <ProtectedRoute>
            <AppShell>
              <PageRoute>
                <TimeFlow />
              </PageRoute>
            </AppShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/study"
        element={
          <ProtectedRoute>
            <AppShell>
              <PageRoute>
                <Study />
              </PageRoute>
            </AppShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/habits"
        element={
          <ProtectedRoute>
            <AppShell>
              <PageRoute>
                <Habits />
              </PageRoute>
            </AppShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/health"
        element={
          <ProtectedRoute>
            <AppShell>
              <PageRoute>
                <Health />
              </PageRoute>
            </AppShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/journal"
        element={
          <ProtectedRoute>
            <AppShell>
              <PageRoute>
                <Journal />
              </PageRoute>
            </AppShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/ai"
        element={
          <ProtectedRoute>
            <AppShell>
              <PageRoute>
                <AIChat />
              </PageRoute>
            </AppShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/analytics"
        element={
          <ProtectedRoute>
            <AppShell>
              <PageRoute>
                <Analytics />
              </PageRoute>
            </AppShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <AppShell>
              <PageRoute>
                <Settings />
              </PageRoute>
            </AppShell>
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

function PageRoute({ children }) {
  return (
    <PageErrorBoundary>
      <Suspense
        fallback={
          <div style={{ padding: 24, color: 'var(--text-muted)' }}>Loading page...</div>
        }
      >
        {children}
      </Suspense>
    </PageErrorBoundary>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <AppProvider>
          <BrowserRouter>
            <AppRoutes />
            <ToastContainer />
          </BrowserRouter>
        </AppProvider>
      </ToastProvider>
    </AuthProvider>
  )
}
