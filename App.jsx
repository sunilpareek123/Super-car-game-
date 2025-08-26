import React, { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

function Car({ speed, fly }) {
  return (
    <mesh position={[0, fly ? 5 : 0, 0]}>
      <boxGeometry args={[2, 1, 4]} />
      <meshStandardMaterial color={fly ? 'skyblue' : 'red'} />
    </mesh>
  )
}

export default function App() {
  const [gear, setGear] = useState(1)
  const speeds = { 1: 250, 2: 350, 3: 1800 }
  const fly = gear === 3

  return (
    <div className="w-full h-screen">
      <Canvas camera={{ position: [5, 5, 10], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} />
        <Car speed={speeds[gear]} fly={fly} />
        <OrbitControls />
      </Canvas>

      <div style={{ position: 'absolute', top: 20, left: 20 }}>
        <button onClick={() => setGear(1)}>Gear 1 (250)</button>
        <button onClick={() => setGear(2)}>Gear 2 (350)</button>
        <button onClick={() => setGear(3)}>Fly (1800)</button>
      </div>
    </div>
  )
}
