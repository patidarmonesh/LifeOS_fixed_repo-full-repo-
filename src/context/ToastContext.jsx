import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const ToastContext = createContext(null)

const typeStyles = {
  success: { border: 'rgba(16,185,129,0.35)', icon: '✓' },
  error: { border: 'rgba(244,63,94,0.35)', icon: '!' },
  warning: { border: 'rgba(245,158,11,0.4)', icon: '!' },
  info: { border: 'rgba(99,102,241,0.35)', icon: 'i' },
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const dismissToast = useCallback(id => {
    setToasts(current => current.filter(toast => toast.id !== id))
  }, [])

  const showToast = useCallback((message, type = 'success', options = {}) => {
    const id = crypto.randomUUID?.() || `${Date.now()}-${Math.random()}`
    const duration = options.duration ?? 2500
    const toast = {
      id,
      message,
      type,
      actionLabel: options.actionLabel,
      onAction: options.onAction,
    }

    setToasts(current => [...current, toast])

    if (duration > 0) {
      window.setTimeout(() => dismissToast(id), duration)
    }

    return id
  }, [dismissToast])

  const value = useMemo(
    () => ({ toasts, showToast, dismissToast }),
    [dismissToast, showToast, toasts]
  )

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    return {
      toasts: [],
      showToast: () => null,
      dismissToast: () => {},
    }
  }
  return context
}

export function ToastContainer() {
  const { toasts, dismissToast } = useToast()

  if (!toasts.length) return null

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      style={{
        position: 'fixed',
        top: '16px',
        right: '16px',
        zIndex: 2000,
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        width: 'min(360px, calc(100vw - 32px))',
      }}
      className="toast-container"
    >
      {toasts.map(toast => {
        const style = typeStyles[toast.type] || typeStyles.info

        return (
          <div
            key={toast.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 14px',
              borderRadius: '12px',
              background: 'var(--bg-card)',
              border: `1px solid ${style.border}`,
              boxShadow: '0 14px 40px rgba(2,6,23,0.25)',
              color: 'var(--text-primary)',
              animation: 'toastSlideIn 0.18s ease',
            }}
          >
            <span
              style={{
                width: 22,
                height: 22,
                borderRadius: '50%',
                display: 'grid',
                placeItems: 'center',
                border: `1px solid ${style.border}`,
                fontSize: 12,
                fontWeight: 800,
                flexShrink: 0,
              }}
            >
              {style.icon}
            </span>
            <div style={{ flex: 1, fontSize: 13, lineHeight: 1.45 }}>{toast.message}</div>
            {toast.actionLabel ? (
              <button
                onClick={() => {
                  toast.onAction?.()
                  dismissToast(toast.id)
                }}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--accent-indigo)',
                  cursor: 'pointer',
                  fontWeight: 800,
                  fontSize: 12,
                  minHeight: 32,
                }}
              >
                {toast.actionLabel}
              </button>
            ) : null}
            <button
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              style={{
                border: 'none',
                background: 'transparent',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                fontSize: 18,
                lineHeight: 1,
                minWidth: 32,
                minHeight: 32,
              }}
            >
              ×
            </button>
          </div>
        )
      })}
      <style>{`
        @keyframes toastSlideIn {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 767px) {
          .toast-container {
            top: auto !important;
            right: 16px !important;
            bottom: calc(80px + env(safe-area-inset-bottom)) !important;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .toast-container * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </div>
  )
}
