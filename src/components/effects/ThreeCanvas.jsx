import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'

const ThreeCanvas = ({ children, ...props }) => {
  return (
    <Suspense fallback={null}>
      <Canvas {...props}>
        {children}
      </Canvas>
    </Suspense>
  )
}

export default ThreeCanvas