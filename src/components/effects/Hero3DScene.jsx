import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Ring, Box, Environment, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'

const BuildingStructure = ({ side }) => {
  const groupRef = useRef()
  
  const buildings = [
    { type: 'tall', height: 2.5, width: 0.45, depth: 0.45, color: '#0D2B3E', position: [-1.0, 0, 0] },
    { type: 'medium', height: 1.8, width: 0.55, depth: 0.55, color: '#1A4A6B', position: [0.3, 0, 0.2] },
    { type: 'wide', height: 1.4, width: 0.9, depth: 0.35, color: '#2A6F8F', position: [1.3, 0, -0.1] },
    { type: 'tower', height: 2.8, width: 0.35, depth: 0.35, color: '#E8651A', position: [-0.4, 0, -0.3] },
    { type: 'structure', height: 1.2, width: 0.55, depth: 0.55, color: '#5C7A8C', position: [0.7, 0, 0.3] },
  ]

  useFrame((state) => {
    if (groupRef.current) {
      // Interactive parallax rotation based on mouse pointer
      const targetRotationY = Math.sin(state.clock.elapsedTime * 0.06) * 0.06 + (state.pointer.x * 0.4)
      const targetRotationX = (state.pointer.y * -0.2)
      
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotationY, 0.05)
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.05)
      
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.04
    }
  })

  return (
    <group 
      ref={groupRef} 
      position={[side === 'left' ? -1.3 : 1.3, -0.4, -1]} 
      rotation={[0, side === 'left' ? 0.15 : -0.15, 0]}
    >
      {buildings.map((building, i) => (
        <Float key={i} speed={1 + i * 0.12} rotationIntensity={0.12} floatIntensity={0.15}>
          <group position={[building.position[0], building.height / 2 - 0.4, building.position[2]]}>
            <Box args={[building.width, building.height, building.depth]}>
              <meshStandardMaterial 
                color={building.color} 
                transparent 
                opacity={0.15}
                wireframe={i % 3 === 0}
                emissive={building.color}
                emissiveIntensity={0.1}
                roughness={0.2}
                metalness={0.8}
              />
            </Box>
            
            {i % 2 === 0 && (
              [...Array(Math.min(3, Math.floor(building.height)))].map((_, j) => (
                <Box 
                  key={j}
                  position={[0, -building.height/2 + j * 0.7 + 0.45, building.depth/2 + 0.02]}
                  args={[building.width * 0.25, 0.1, 0.02]}
                >
                  <meshStandardMaterial 
                    color="#FFFFFF" 
                    emissive="#E8651A"
                    emissiveIntensity={0.4}
                    transparent
                    opacity={0.6}
                  />
                </Box>
              ))
            )}
          </group>
        </Float>
      ))}
    </group>
  )
}

const ParticleField = () => {
  const particlesRef = useRef()
  const count = 100
  
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 16
    positions[i + 1] = (Math.random() - 0.5) * 16
    positions[i + 2] = (Math.random() - 0.5) * 12
  }

  useFrame((state) => {
    if (particlesRef.current) {
      // Particles swirl and react to camera
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.02 + (state.pointer.x * 0.1)
      particlesRef.current.rotation.x = state.pointer.y * -0.1
    }
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#E8651A" transparent opacity={0.3} blending={THREE.AdditiveBlending} sizeAttenuation />
    </points>
  )
}

// Custom Camera Rig for Parallax effect
const CameraRig = () => {
  useFrame((state) => {
    // Smoothly pan camera based on pointer
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 1.5, 0.05)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, state.pointer.y * 1.0, 0.05)
    // Always look at center
    state.camera.lookAt(0, 0, 0)
  })
  return null
}

const Hero3DScene = () => {
  return (
    <Canvas 
      shadows={false} 
      dpr={[1, 1.5]} // Optimize DPR for performance while remaining crisp
      className="absolute inset-0 z-0" 
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <PerspectiveCamera makeDefault position={[0, 0, 9]} fov={42} />
      <CameraRig />
      <Environment preset="city" environmentIntensity={0.25} />
      
      <ambientLight intensity={0.4} />
      <spotLight position={[4, 6, 4]} angle={0.2} penumbra={1} intensity={0.5} />
      <pointLight position={[-2, 3, 3]} intensity={0.3} />
      <pointLight position={[0, -1, 5]} intensity={0.2} color="#E8651A" />
      
      <BuildingStructure side="left" />
      <BuildingStructure side="right" />
      <ParticleField />
      
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.6}>
        <Ring args={[2, 2.2, 40]} position={[0, 0, -3]}>
          <MeshDistortMaterial color="#E8651A" speed={2} distort={0.12} transparent opacity={0.05} wireframe />
        </Ring>
      </Float>
    </Canvas>
  )
}

export default Hero3DScene