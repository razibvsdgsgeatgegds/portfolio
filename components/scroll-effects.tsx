'use client'

import { useEffect } from 'react'
import { initSmoothScrolling, initParallaxEffect, initFadeInObserver } from '@/lib/scroll-effects'

export function ScrollEffects() {
  useEffect(() => {
    initSmoothScrolling()
    initParallaxEffect()
    initFadeInObserver()
  }, [])

  return null
}
