"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { Environment, Float, MeshTransmissionMaterial, PerspectiveCamera } from "@react-three/drei"
import { easing } from "maath"
import { useRef } from "react"
import type * as THREE from "three"
import { useGLTF } from "@react-three/drei"

interface FluidGlassProps {
  mode?: "lens" | "bar" | "cube"
  lensProps?: {
    scale?: number
    ior?: number
    thickness?: number
    chromaticAberration?: number
    anisotropy?: number
  }
  barProps?: {
    scale?: number
    ior?: number
    thickness?: number
  }
  cubeProps?: {
    scale?: number
    ior?: number
    thickness?: number
  }
}

function Lens({ scale = 0.25, ior = 1.15, thickness = 5, chromaticAberration = 0.1, anisotropy = 0.01 }) {
  const { nodes } = useGLTF("/assets/3d/lens.glb") as any
  const ref = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    if (ref.current) {
      easing.dampE(ref.current.rotation, [0, state.pointer.x * (Math.PI / 2), 0], 0.25, delta)
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={ref} geometry={nodes.Cylinder.geometry} scale={scale}>
        <MeshTransmissionMaterial
          backside
          backsideThickness={thickness}
          samples={16}
          resolution={256}
          transmission={1}
          roughness={0.1}
          thickness={thickness}
          ior={ior}
          chromaticAberration={chromaticAberration}
          anisotropy={anisotropy}
        />
      </mesh>
    </Float>
  )
}

function Bar({ scale = 0.5, ior = 1.5, thickness = 0.5 }) {
  const { nodes } = useGLTF("/assets/3d/bar.glb") as any
  const ref = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    if (ref.current) {
      easing.dampE(ref.current.rotation, [0, state.pointer.x * (Math.PI / 4), 0], 0.25, delta)
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.3}>
      <mesh ref={ref} geometry={nodes.Cube.geometry} scale={scale}>
        <MeshTransmissionMaterial
          backside
          samples={10}
          resolution={256}
          transmission={1}
          roughness={0}
          thickness={thickness}
          ior={ior}
          chromaticAberration={0.5}
          anisotropy={0.1}
        />
      </mesh>
    </Float>
  )
}

function Cube({ scale = 1, ior = 1.5, thickness = 0.5 }) {
  const { nodes } = useGLTF("/assets/3d/cube.glb") as any
  const ref = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    if (ref.current) {
      easing.dampE(
        ref.current.rotation,
        [state.pointer.y * (Math.PI / 4), state.pointer.x * (Math.PI / 4), 0],
        0.25,
        delta,
      )
    }
  })

  return (
    <Float speed={1} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={ref} geometry={nodes.Cube.geometry} scale={scale}>
        <MeshTransmissionMaterial
          backside
          samples={16}
          resolution={256}
          transmission={1}
          roughness={0}
          thickness={thickness}
          ior={ior}
          chromaticAberration={0.5}
          anisotropy={0.3}
        />
      </mesh>
    </Float>
  )
}

export default function FluidGlass({ mode = "lens", lensProps = {}, barProps = {}, cubeProps = {} }: FluidGlassProps) {
  return (
    <Canvas>
      <PerspectiveCamera makeDefault position={[0, 0, 5]} />
      <ambientLight intensity={0.5} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
      <pointLight position={[-10, -10, -10]} />

      {mode === "lens" && <Lens {...lensProps} />}
      {mode === "bar" && <Bar {...barProps} />}
      {mode === "cube" && <Cube {...cubeProps} />}

      <Environment preset="city" />
    </Canvas>
  )
}

// Preload models
useGLTF.preload("/assets/3d/lens.glb")
useGLTF.preload("/assets/3d/bar.glb")
useGLTF.preload("/assets/3d/cube.glb")
