import { Component } from 'react'
import Button from './Button'

export default class PageErrorBoundary extends Component {
  state = { hasError: false, error: null }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('Page crashed:', error, info)
  }

  reset = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <div style={{ padding: '24px', maxWidth: 640, margin: '0 auto' }}>
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 16,
            padding: 24,
            textAlign: 'center',
          }}
        >
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, margin: 0 }}>
            Something went wrong
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.6 }}>
            This page hit an unexpected error. Your data is still stored locally/Drive; try
            reloading this page section.
          </p>
          <Button onClick={this.reset}>Retry</Button>
        </div>
      </div>
    )
  }
}
