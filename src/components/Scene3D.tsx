import React, { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { MeshTransmissionMaterial, Text, Float } from '@react-three/drei'
import * as THREE from 'three'

// Particle field that responds slightly to mouse coordinates
const ParticleConstellation: React.FC = () => {
  const pointsRef = useRef<THREE.Points>(null)
  const count = 250
  
  // Create static positions
  const [positions] = useState(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count * 3; i += 3) {
      arr[i] = (Math.random() - 0.5) * 15 // X
      arr[i + 1] = (Math.random() - 0.5) * 15 // Y
      arr[i + 2] = (Math.random() - 0.5) * 15 // Z
    }
    return arr
  })

  // Drift animations
  useFrame((state) => {
    if (!pointsRef.current) return
    const time = state.clock.getElapsedTime() * 0.05
    pointsRef.current.rotation.y = time
    pointsRef.current.rotation.x = time * 0.5

    // Slight parallax with mouse
    const mouseX = state.pointer.x * 0.5
    const mouseY = state.pointer.y * 0.5
    pointsRef.current.position.x = THREE.MathUtils.lerp(pointsRef.current.position.x, mouseX, 0.05)
    pointsRef.current.position.y = THREE.MathUtils.lerp(pointsRef.current.position.y, mouseY, 0.05)
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#a855f7"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

// Draggable/Interactive Glass Cube containing technology tags on its faces
interface TechCubeProps {
  hoveredState: boolean
  setHoveredState: (hovered: boolean) => void
}

const TechCube: React.FC<TechCubeProps> = ({ hoveredState, setHoveredState }) => {
  const meshRef = useRef<THREE.Mesh>(null)
  
  // Rotate cube
  useFrame((state) => {
    if (!meshRef.current) return
    const elapsed = state.clock.getElapsedTime()
    const speed = hoveredState ? 0.8 : 0.2
    
    meshRef.current.rotation.x = elapsed * speed * 0.5
    meshRef.current.rotation.y = elapsed * speed
    
    // Wave hover effect
    meshRef.current.position.y = Math.sin(elapsed * 1.5) * 0.15
  })

  const cubeFaces = [
    { text: 'PYTHON', pos: [0, 0, 1.01] as [number, number, number], rot: [0, 0, 0] as [number, number, number] },
    { text: 'DJANGO', pos: [0, 0, -1.01] as [number, number, number], rot: [0, Math.PI, 0] as [number, number, number] },
    { text: 'REACT', pos: [1.01, 0, 0] as [number, number, number], rot: [0, Math.PI / 2, 0] as [number, number, number] },
    { text: 'REST API', pos: [-1.01, 0, 0] as [number, number, number], rot: [0, -Math.PI / 2, 0] as [number, number, number] },
    { text: 'POSTGRES', pos: [0, 1.01, 0] as [number, number, number], rot: [-Math.PI / 2, 0, 0] as [number, number, number] },
    { text: 'CELERY', pos: [0, -1.01, 0] as [number, number, number], rot: [Math.PI / 2, 0, 0] as [number, number, number] },
  ]

  return (
    <mesh
      ref={meshRef}
      onPointerOver={() => setHoveredState(true)}
      onPointerOut={() => setHoveredState(false)}
      scale={1.3}
    >
      <boxGeometry args={[2, 2, 2]} />
      {/* Premium Glass Refraction Material */}
      <MeshTransmissionMaterial
        backside
        backsideThickness={0.5}
        thickness={0.8}
        roughness={0.15}
        transmission={0.9}
        ior={1.2}
        chromaticAberration={0.06}
        anisotropy={0.1}
        distortion={0.1}
        distortionScale={0.3}
        color={hoveredState ? '#d8b4fe' : '#ffffff'}
      />
      
      {/* Render text on faces */}
      {cubeFaces.map((face, index) => (
        <Text
          key={index}
          position={face.pos}
          rotation={face.rot}
          fontSize={0.25}
          color={hoveredState ? '#a855f7' : '#06b6d4'}
          font="https://fonts.gstatic.com/s/spacegrotesk/v15/V8mDoQDjQ05e9Ph59P00X2yD3vTz8g.woff2"
          anchorX="center"
          anchorY="middle"
          depthOffset={-1}
        >
          {face.text}
        </Text>
      ))}
    </mesh>
  )
}

// Light follower
const MouseLight: React.FC = () => {
  const lightRef = useRef<THREE.PointLight>(null)
  useFrame((state) => {
    if (!lightRef.current) return
    // Scale point light position to viewport
    lightRef.current.position.x = state.pointer.x * 6
    lightRef.current.position.y = state.pointer.y * 6
  })

  return <pointLight ref={lightRef} intensity={12} distance={8} color="#06b6d4" />
}

export const Scene3D: React.FC = () => {
  const [cubeHovered, setCubeHovered] = useState(false)
  const [webGLSupported, setWebGLSupported] = useState(true)

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
      if (!ctx) {
        setWebGLSupported(false)
      }
    } catch (e) {
      setWebGLSupported(false)
    }
  }, [])

  if (!webGLSupported) {
    // Fallback: Elegant CSS particle rendering
    return (
      <div className="absolute inset-0 grid-bg opacity-40 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-purple/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/3 right-1/4 w-[450px] h-[450px] bg-brand-cyan/10 rounded-full blur-3xl animate-pulse-slow"></div>
      </div>
    )
  }

  return (
    <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        dpr={[1, 1.5]} // Limit pixel ratio on Retina displays for performance
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#ffffff" />
        
        {/* Neon spotlights */}
        <pointLight position={[-6, 4, 3]} intensity={6} color="#a855f7" />
        <pointLight position={[6, -4, 3]} intensity={6} color="#db2777" />
        
        <MouseLight />
        
        <ParticleConstellation />
        
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
          <TechCube hoveredState={cubeHovered} setHoveredState={setCubeHovered} />
        </Float>
      </Canvas>
    </div>
  )
}
