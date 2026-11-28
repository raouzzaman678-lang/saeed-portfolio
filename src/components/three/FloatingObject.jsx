import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Orbiting energy node
function OrbitNode({ radius, speed, offset, yFactor, color, size = 0.05 }) {
  const ref = useRef()

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed + offset
    if (ref.current) {
      ref.current.position.x = Math.cos(t) * radius
      ref.current.position.y = Math.sin(t * yFactor) * (radius * 0.4)
      ref.current.position.z = Math.sin(t) * radius
    }
  })

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[size, 16, 16]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2.5}
        toneMapped={false}
      />
    </mesh>
  )
}

// Gyroscopic rotating ring
function GyroRing({ radius, tube, rotationSpeed, color, emissiveIntensity = 1.2 }) {
  const ref = useRef()

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x += rotationSpeed.x * delta
      ref.current.rotation.y += rotationSpeed.y * delta
      ref.current.rotation.z += rotationSpeed.z * delta
    }
  })

  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, tube, 16, 100]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={emissiveIntensity}
        roughness={0.2}
        metalness={0.9}
        wireframe={false}
      />
    </mesh>
  )
}

export default function FloatingObject({ mouseX = 0, mouseY = 0 }) {
  const groupRef = useRef()
  const coreRef = useRef()
  const wireCoreRef = useRef()
  const outerGyroRef = useRef()

  // Orbiting energy sparks
  const sparks = useMemo(
    () => [
      { radius: 2.2, speed: 0.9, offset: 0, yFactor: 1.2, color: '#38bdf8', size: 0.05 },
      { radius: 2.5, speed: 0.6, offset: 1.5, yFactor: 0.8, color: '#a855f7', size: 0.06 },
      { radius: 2.0, speed: 1.1, offset: 3.1, yFactor: 1.5, color: '#3b82f6', size: 0.04 },
      { radius: 2.7, speed: 0.5, offset: 4.7, yFactor: 0.6, color: '#c084fc', size: 0.05 },
      { radius: 1.8, speed: 1.3, offset: 2.3, yFactor: 1.9, color: '#60a5fa', size: 0.035 },
      { radius: 2.4, speed: 0.7, offset: 5.4, yFactor: 1.1, color: '#818cf8', size: 0.045 },
    ],
    []
  )

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()

    // Smooth floating physics
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 0.9) * 0.15
      
      // Mouse lerp tracking
      const targetRotX = mouseY * 0.4
      const targetRotY = mouseX * 0.5
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.06)
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.06)
    }

    // Core pulsing rotation
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.4
      coreRef.current.rotation.x = t * 0.25
      const scale = 1 + Math.sin(t * 2) * 0.04
      coreRef.current.scale.set(scale, scale, scale)
    }

    if (wireCoreRef.current) {
      wireCoreRef.current.rotation.y = -t * 0.35
      wireCoreRef.current.rotation.z = t * 0.2
    }

    if (outerGyroRef.current) {
      outerGyroRef.current.rotation.x = Math.sin(t * 0.5) * 0.3
      outerGyroRef.current.rotation.z = Math.cos(t * 0.4) * 0.3
    }
  })

  return (
    <group ref={groupRef}>
      {/* Central Cybernetic Core (Faceted Icosahedron) */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.0, 1]} />
        <meshStandardMaterial
          color="#1e1b4b"
          emissive="#3b82f6"
          emissiveIntensity={0.6}
          roughness={0.15}
          metalness={0.95}
          flatShading
        />
      </mesh>

      {/* Holographic Geometric Cage */}
      <mesh ref={wireCoreRef} scale={1.22}>
        <icosahedronGeometry args={[1.0, 1]} />
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#a855f7"
          emissiveIntensity={1.2}
          wireframe
          transparent
          opacity={0.45}
        />
      </mesh>

      {/* Multi-axis Gyroscopic Orbital Rings */}
      <group ref={outerGyroRef}>
        <GyroRing
          radius={1.7}
          tube={0.02}
          rotationSpeed={{ x: 0.3, y: 0.6, z: 0.1 }}
          color="#38bdf8"
          emissiveIntensity={1.4}
        />
        <GyroRing
          radius={1.95}
          tube={0.018}
          rotationSpeed={{ x: -0.4, y: 0.2, z: 0.5 }}
          color="#a855f7"
          emissiveIntensity={1.2}
        />
        <GyroRing
          radius={2.15}
          tube={0.015}
          rotationSpeed={{ x: 0.2, y: -0.5, z: 0.3 }}
          color="#3b82f6"
          emissiveIntensity={1.0}
        />
      </group>

      {/* Orbiting Quantum Sparks */}
      {sparks.map((spark, idx) => (
        <OrbitNode key={idx} {...spark} />
      ))}
    </group>
  )
}
