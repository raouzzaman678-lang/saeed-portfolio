import { Suspense, Component, useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Float } from '@react-three/drei'
import FloatingObject from './FloatingObject'

// WebGL Capability Detector
function checkWebGLSupport() {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

// Graceful CSS Fallback when WebGL is unsupported or disabled
function WebGLFallback({ mousePosition }) {
  const rotX = (mousePosition?.y || 0) * 15
  const rotY = (mousePosition?.x || 0) * 20

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-radial from-blue-600/20 via-purple-600/10 to-transparent blur-xl" />

      {/* Cyber Core Graphic with CSS rotation and mouse parallax */}
      <div
        className="relative w-44 h-44 flex items-center justify-center transition-transform duration-300 ease-out"
        style={{
          transform: `perspective(600px) rotateX(${-rotX}deg) rotateY(${rotY}deg)`,
        }}
      >
        {/* Outer Ring */}
        <div className="absolute inset-0 rounded-full border border-sky-400/40 animate-[spin_10s_linear_infinite] shadow-[0_0_15px_rgba(56,189,248,0.25)]" />
        {/* Middle Ring */}
        <div className="absolute inset-3 rounded-full border border-purple-500/50 animate-[spin_7s_linear_infinite_reverse] shadow-[0_0_20px_rgba(168,85,247,0.3)]" />
        {/* Inner Diamond Core */}
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-blue-600/80 to-purple-600/80 rotate-45 border border-blue-400/60 shadow-[0_0_35px_rgba(59,130,246,0.6)] flex items-center justify-center backdrop-blur-sm animate-pulse">
          <div className="w-8 h-8 rounded-lg bg-white/20 border border-white/40" />
        </div>
      </div>
    </div>
  )
}

// Error Boundary for Three.js Canvas
class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    console.warn('Canvas 3D context initialized with fallback:', error)
  }

  render() {
    if (this.state.hasError) {
      return <WebGLFallback mousePosition={this.props.mousePosition} />
    }
    return this.props.children
  }
}

export default function HeroCanvas({ mousePosition = { x: 0, y: 0 } }) {
  const [hasWebGL] = useState(() => (typeof window !== 'undefined' ? checkWebGLSupport() : true))
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  )

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handler = (e) => setReducedMotion(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  if (!hasWebGL) {
    return <WebGLFallback mousePosition={mousePosition} />
  }

  return (
    <CanvasErrorBoundary mousePosition={mousePosition}>
      <Canvas
        camera={{ position: [0, 0, 5.8], fov: 50 }}
        style={{
          width: '100%',
          height: '100%',
          pointerEvents: 'auto',
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 1.75]}
      >
        <Suspense fallback={null}>
          {/* Ambient base illumination */}
          <ambientLight intensity={0.6} />

          {/* Electric Blue Key Light */}
          <pointLight position={[-4, 3, 4]} color="#38bdf8" intensity={45} distance={15} />

          {/* Cyber Purple Fill Light */}
          <pointLight position={[4, -2, 3]} color="#a855f7" intensity={50} distance={15} />

          {/* Top Rim Light */}
          <pointLight position={[0, 5, 1]} color="#60a5fa" intensity={25} distance={12} />

          {/* Backlight / Hologram Halo */}
          <pointLight position={[0, -1, -4]} color="#c084fc" intensity={30} distance={12} />

          {/* Interactive Floating 3D Core with Drei Float wrapper */}
          <Float
            speed={reducedMotion ? 0 : 1.8}
            rotationIntensity={reducedMotion ? 0 : 0.3}
            floatIntensity={reducedMotion ? 0 : 0.5}
            floatingRange={[-0.12, 0.12]}
          >
            <FloatingObject
              mouseX={reducedMotion ? 0 : mousePosition.x}
              mouseY={reducedMotion ? 0 : mousePosition.y}
            />
          </Float>

          {/* Smooth Orbit Controls for direct mouse & touch interactivity */}
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            rotateSpeed={0.7}
            dampingFactor={0.08}
            autoRotate={false}
            maxPolarAngle={Math.PI / 1.5}
            minPolarAngle={Math.PI / 3}
          />
        </Suspense>
      </Canvas>
    </CanvasErrorBoundary>
  )
}
