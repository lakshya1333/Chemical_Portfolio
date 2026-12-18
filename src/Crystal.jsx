import { useMemo, useRef, useLayoutEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import * as THREE from 'three'

// PdCoO2 delafossite: triangular Pd metal layers alternating with CoO2 octahedral layers.
const A = 1.0
const R = 3
const a1 = new THREE.Vector2(A, 0)
const a2 = new THREE.Vector2(A / 2, (A * Math.sqrt(3)) / 2)

function latticePoints(radius) {
  const pts = []
  for (let i = -radius; i <= radius; i++)
    for (let j = -radius; j <= radius; j++) {
      if (Math.abs(i + j) > radius) continue
      pts.push(new THREE.Vector2(i * a1.x + j * a2.x, i * a1.y + j * a2.y))
    }
  return pts
}

function buildStructure() {
  const pts = latticePoints(R)
  const pd = [], co = [], o = [], bonds = []
  const oKey = new Set()
  const rO = A / Math.sqrt(3)
  const period = 3.4
  const reps = [-1, 0, 1]
  reps.forEach((k) => {
    const z0 = k * period
    pts.forEach((p) => pd.push(new THREE.Vector3(p.x, z0, p.y)))
    const zc = z0 + period / 2
    pts.forEach((p) => {
      if (p.length() > R * A * 0.82) return
      const c = new THREE.Vector3(p.x, zc, p.y)
      co.push(c)
      ;[90, 210, 330].forEach((deg) => {
        const t = THREE.MathUtils.degToRad(deg)
        const top = new THREE.Vector3(p.x + rO * Math.cos(t), zc + 0.62, p.y + rO * Math.sin(t))
        const bot = new THREE.Vector3(p.x + rO * Math.cos(t + Math.PI), zc - 0.62, p.y + rO * Math.sin(t + Math.PI))
        ;[top, bot].forEach((q) => {
          const key = q.toArray().map((v) => v.toFixed(2)).join(',')
          if (!oKey.has(key)) { oKey.add(key); o.push(q) }
          bonds.push([c, q])
        })
      })
    })
  })
  return { pd, co, o, bonds }
}

function Atoms({ points, radius, color, emissive, intensity = 0.25, metalness = 0.4, roughness = 0.3 }) {
  const ref = useRef()
  useLayoutEffect(() => {
    const m = new THREE.Matrix4()
    points.forEach((p, i) => { m.setPosition(p); ref.current.setMatrixAt(i, m) })
    ref.current.instanceMatrix.needsUpdate = true
  }, [points])
  return (
    <instancedMesh ref={ref} args={[null, null, points.length]}>
      <sphereGeometry args={[radius, 24, 24]} />
      <meshStandardMaterial color={color} emissive={emissive || color} emissiveIntensity={intensity} metalness={metalness} roughness={roughness} />
    </instancedMesh>
  )
}

function Bonds({ bonds }) {
  const ref = useRef()
  useLayoutEffect(() => {
    const up = new THREE.Vector3(0, 1, 0)
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(1, 1, 1)
    bonds.forEach(([a, b], i) => {
      const dir = b.clone().sub(a)
      const len = dir.length()
      q.setFromUnitVectors(up, dir.clone().normalize())
      s.set(1, len, 1)
      m.compose(a.clone().add(b).multiplyScalar(0.5), q, s)
      ref.current.setMatrixAt(i, m)
    })
    ref.current.instanceMatrix.needsUpdate = true
  }, [bonds])
  return (
    <instancedMesh ref={ref} args={[null, null, bonds.length]}>
      <cylinderGeometry args={[0.025, 0.025, 1, 6]} />
      <meshStandardMaterial color="#7fa0ff" emissive="#3a5bd9" emissiveIntensity={0.5} transparent opacity={0.55} />
    </instancedMesh>
  )
}

// electrons gliding through the Pd planes — the "ultrahigh conductivity" part
function Electrons({ pdZs }) {
  const count = 160
  const ref = useRef()
  const data = useMemo(() => Array.from({ length: count }, () => ({
    x: (Math.random() - 0.5) * 7.5,
    z: (Math.random() - 0.5) * 5.5,
    y: pdZs[Math.floor(Math.random() * pdZs.length)] + 0.12,
    v: 0.6 + Math.random() * 1.4,
  })), [pdZs])
  const positions = useMemo(() => new Float32Array(count * 3), [])
  useFrame((_, dt) => {
    data.forEach((d, i) => {
      d.x += d.v * dt
      if (d.x > 3.9) d.x = -3.9
      positions[i * 3] = d.x; positions[i * 3 + 1] = d.y; positions[i * 3 + 2] = d.z
    })
    ref.current.geometry.attributes.position.needsUpdate = true
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#6ef3ff" size={0.09} sizeAttenuation transparent opacity={0.95} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  )
}

function Scene({ pointer, scroll }) {
  const group = useRef()
  const s = useMemo(buildStructure, [])
  const pdZs = useMemo(() => [-3.4, 0, 3.4], [])
  useFrame((state, dt) => {
    const g = group.current
    const px = pointer.current.x, py = pointer.current.y
    g.rotation.y += dt * 0.12
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, 0.45 + py * 0.25 - scroll.current * 0.6, 0.05)
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, -0.08 + px * 0.08, 0.05)
    g.position.y = -0.5 + Math.sin(state.clock.elapsedTime * 0.6) * 0.12
    const sc = 0.82 * (1 - scroll.current * 0.25)
    g.scale.setScalar(sc)
  })
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[6, 6, 6]} intensity={90} color="#ffffff" />
      <pointLight position={[-6, -2, -4]} intensity={60} color="#6a7bff" />
      <pointLight position={[0, 4, -6]} intensity={40} color="#ff8f6b" />
      <group ref={group}>
        <Atoms points={s.pd} radius={0.2} color="#eef1fa" emissive="#c3cbe6" intensity={0.55} metalness={0.25} roughness={0.35} />
        <Atoms points={s.co} radius={0.14} color="#5b8cff" intensity={0.5} />
        <Atoms points={s.o} radius={0.1} color="#ff6f61" intensity={0.5} />
        <Bonds bonds={s.bonds} />
        <Electrons pdZs={pdZs} />
      </group>
      <Sparkles count={70} scale={[12, 8, 8]} size={2.2} speed={0.3} color="#9db2ff" opacity={0.6} />
    </>
  )
}

export default function Crystal({ pointer, scroll }) {
  return (
    <Canvas camera={{ position: [0, 1.2, 15], fov: 36 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
      <Scene pointer={pointer} scroll={scroll} />
    </Canvas>
  )
}
