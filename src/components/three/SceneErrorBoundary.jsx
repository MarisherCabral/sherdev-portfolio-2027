// 3D error fallback (shows a backup instead of crashing if a 3D scene fails)

'use client'

import { Component } from 'react'

export default class SceneErrorBoundary extends Component {
  state = { hasFailed: false }

  static getDerivedStateFromError() {
    return { hasFailed: true }
  }

  render() {
    if (this.state.hasFailed) return this.props.fallback ?? null
    return this.props.children
  }
}
