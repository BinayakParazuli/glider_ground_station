import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, useGLTF } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'

function Model({ telemetry }) {
  const { scene } = useGLTF('/glider.glb')
  const groupRef = useRef()

  useFrame(() => {
    if (groupRef.current && telemetry) {
      // Map EKF orientation angles (converted from degrees to radians)
      groupRef.current.rotation.x = THREE.MathUtils.degToRad(telemetry.pitch || 0)
      groupRef.current.rotation.z = THREE.MathUtils.degToRad(telemetry.roll || 0)
      groupRef.current.rotation.y = THREE.MathUtils.degToRad(telemetry.yaw || 0)
    }
  })

  return (
    <group ref={groupRef}>
      <primitive object={scene} scale={0.7} position={[0, 0, 0]} />
    </group>
  )
}

export default function Glider3D({ telemetry }) {
  return (
    <Canvas 
      camera={{ position: [3, 3, 3] }} 
      gl={{ alpha: true, antialias: true }} 
      style={{ background: 'transparent', height: '100%', width: '100%', overflow: 'visible' }}
    >
      <ambientLight intensity={2.0} />
      <directionalLight position={[10, 10, 5]} intensity={2.5} />
      
      <Model telemetry={telemetry} />
      
      <OrbitControls makeDefault enableZoom={false} enablePan={false} />
    </Canvas>
  )
}