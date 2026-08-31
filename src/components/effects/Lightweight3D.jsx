import { Suspense, lazy } from 'react'

// Lazy load 3D components
const LazyCanvas = lazy(() => import('@react-three/fiber').then(mod => ({ default: mod.Canvas })))

const Lightweight3D = ({ children }) => {
  // Only render on desktop
  if (typeof window !== 'undefined' && window.innerWidth < 1024) {
    return null
  }

  return (
    <Suspense fallback={null}>
      <LazyCanvas dpr={[1, 1]} performance={{ min: 0.5 }}>
        {children}
      </LazyCanvas>
    </Suspense>
  )
}

export default Lightweight3D