import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Hero 3D scene — an abstract "AI core": a fresnel-lit glass nucleus wrapped in a
 * neural network of nodes and links, with orbital rings and drifting particles.
 * Rendered lazily, paused when off-screen, and static under reduced-motion.
 */

const BLUE = new THREE.Color('#3d8bff')
const CYAN = new THREE.Color('#53d6ff')
const VIOLET = new THREE.Color('#8b5cf6')

function fibonacciSphere(count: number, radius: number) {
  const points: THREE.Vector3[] = []
  const offset = 2 / count
  const increment = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i += 1) {
    const y = i * offset - 1 + offset / 2
    const r = Math.sqrt(Math.max(0, 1 - y * y))
    const phi = i * increment
    points.push(new THREE.Vector3(Math.cos(phi) * r, y, Math.sin(phi) * r).multiplyScalar(radius))
  }
  return points
}

function useNetwork(radius: number, nodeCount: number) {
  return useMemo(() => {
    const nodes = fibonacciSphere(nodeCount, radius)
    const positions = new Float32Array(nodes.length * 3)
    nodes.forEach((p, i) => {
      positions[i * 3] = p.x
      positions[i * 3 + 1] = p.y
      positions[i * 3 + 2] = p.z
    })

    const links: number[] = []
    const maxDistance = radius * 0.46
    for (let i = 0; i < nodes.length; i += 1) {
      for (let j = i + 1; j < nodes.length; j += 1) {
        if (nodes[i].distanceTo(nodes[j]) < maxDistance) {
          links.push(nodes[i].x, nodes[i].y, nodes[i].z, nodes[j].x, nodes[j].y, nodes[j].z)
        }
      }
    }

    return {
      positions,
      linkPositions: new Float32Array(links),
      nodeCount: nodes.length,
    }
  }, [radius, nodeCount])
}

function useParticles(count: number, inner: number, outer: number) {
  return useMemo(() => {
    const array = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      const r = inner + Math.random() * (outer - inner)
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      array[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      array[i * 3 + 1] = r * Math.cos(phi) * 0.7
      array[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
    }
    return array
  }, [count, inner, outer])
}

const nucleusVertex = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vView;
  varying float vWave;

  void main() {
    vec3 p = position;
    float wave = sin(p.x * 3.2 + uTime * 0.9) * cos(p.y * 2.8 + uTime * 0.7) * 0.045;
    p += normal * wave;
    vWave = wave;
    vNormal = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`

const nucleusFragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uBlue;
  uniform vec3 uCyan;
  uniform vec3 uViolet;
  varying vec3 vNormal;
  varying vec3 vView;
  varying float vWave;

  void main() {
    float fresnel = pow(1.0 - clamp(dot(normalize(vNormal), normalize(vView)), 0.0, 1.0), 2.1);
    float core = smoothstep(0.15, 0.95, fresnel);
    vec3 tint = mix(uBlue, uViolet, vNormal.y * 0.5 + 0.5);
    tint = mix(tint, uCyan, pow(core, 3.0) * 0.55);
    vec3 color = tint * (0.16 + core * 1.35 + vWave * 1.2);
    float alpha = 0.32 + core * 0.62;
    gl_FragColor = vec4(color, alpha);
  }
`

function Nucleus({ animate }: { animate: boolean }) {
  const material = useRef<THREE.ShaderMaterial>(null)
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uBlue: { value: BLUE.clone() },
      uCyan: { value: CYAN.clone() },
      uViolet: { value: VIOLET.clone() },
    }),
    [],
  )

  useFrame((state) => {
    if (!material.current) return
    material.current.uniforms.uTime.value = animate ? state.clock.elapsedTime : 0.6
  })

  return (
    <mesh>
      <icosahedronGeometry args={[1.18, 32]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={nucleusVertex}
        fragmentShader={nucleusFragment}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  )
}

function Network({ animate }: { animate: boolean }) {
  const nodesRef = useRef<THREE.Points>(null)
  const linksRef = useRef<THREE.LineSegments>(null)
  const { positions, linkPositions } = useNetwork(1.86, 110)
  const nodeGeometry = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return g
  }, [positions])
  const linkGeometry = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(linkPositions, 3))
    return g
  }, [linkPositions])

  const nodeMaterial = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: new THREE.Color('#bcd8ff'),
        size: 0.032,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  )

  useFrame((state) => {
    if (!animate) return
    const t = state.clock.elapsedTime
    if (nodesRef.current) nodesRef.current.rotation.y = t * 0.06
    if (linksRef.current) {
      linksRef.current.rotation.y = t * 0.06
      const material = linksRef.current.material as THREE.LineBasicMaterial
      material.opacity = 0.1 + Math.sin(t * 0.8) * 0.035
    }
  })

  return (
    <group>
      <points ref={nodesRef} geometry={nodeGeometry} material={nodeMaterial} />
      <lineSegments ref={linksRef} geometry={linkGeometry}>
        <lineBasicMaterial
          color="#5b9bff"
          transparent
          opacity={0.14}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
      <points geometry={nodeGeometry}>
        <pointsMaterial
          color="#53d6ff"
          size={0.09}
          sizeAttenuation
          transparent
          opacity={0.35}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  )
}

function Rings({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (!group.current || !animate) return
    const t = state.clock.elapsedTime
    group.current.rotation.z = t * 0.045
    group.current.rotation.x = Math.sin(t * 0.25) * 0.14 + 0.32
  })

  return (
    <group ref={group} rotation={[0.32, 0, 0]}>
      <mesh rotation={[0, 0, 0.16]}>
        <torusGeometry args={[2.16, 0.006, 8, 180]} />
        <meshBasicMaterial color="#57b9ff" transparent opacity={0.55} />
      </mesh>
      <mesh rotation={[0.62, 0.2, 0]}>
        <torusGeometry args={[2.44, 0.004, 8, 180]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.4} />
      </mesh>
      <mesh rotation={[-0.44, -0.3, 0]}>
        <torusGeometry args={[2.72, 0.003, 8, 180]} />
        <meshBasicMaterial color="#53d6ff" transparent opacity={0.28} />
      </mesh>
      <mesh position={[2.16, 0, 0]}>
        <sphereGeometry args={[0.034, 16, 16]} />
        <meshBasicMaterial color="#dceaff" />
      </mesh>
    </group>
  )
}

function Dust({ animate }: { animate: boolean }) {
  const ref = useRef<THREE.Points>(null)
  const array = useParticles(700, 2.7, 6.4)
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(array, 3))
    return g
  }, [array])

  useFrame((state) => {
    if (!ref.current || !animate) return
    const t = state.clock.elapsedTime
    ref.current.rotation.y = t * 0.018
    ref.current.rotation.x = Math.sin(t * 0.1) * 0.08
  })

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        color="#8fb6ff"
        size={0.017}
        sizeAttenuation
        transparent
        opacity={0.5}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function Scene({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null)
  const target = useRef({ x: 0, y: 0 })

  useFrame((state) => {
    if (!group.current) return
    const { pointer } = state
    if (animate) {
      target.current.x += (pointer.y * 0.22 - target.current.x) * 0.045
      target.current.y += (pointer.x * 0.34 - target.current.y) * 0.045
      group.current.rotation.x = target.current.x + Math.sin(state.clock.elapsedTime * 0.3) * 0.04
      group.current.rotation.y = target.current.y + state.clock.elapsedTime * 0.09
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.06
    }
    group.current.scale.setScalar(1.02)
  })

  return (
    <group ref={group}>
      <Nucleus animate={animate} />
      <Network animate={animate} />
      <Rings animate={animate} />
      <Dust animate={animate} />
    </group>
  )
}

export default function HeroScene({ animate = true }: { animate?: boolean }) {
  const [webgl, setWebgl] = useState(true)

  useEffect(() => {
    const canvas = document.createElement('canvas')
    const ok = Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    )
    setWebgl(ok)
  }, [])

  if (!webgl) {
    return (
      <div className="relative flex h-full w-full items-center justify-center">
        <div className="orb-shell anim-pulse-soft h-56 w-56 rounded-full sm:h-72 sm:w-72" />
        <div className="absolute h-[19rem] w-[19rem] rounded-full border border-white/10 sm:h-[24rem] sm:w-[24rem]" />
      </div>
    )
  }

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.4], fov: 45 }}
      frameloop={animate ? 'always' : 'demand'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      <Scene animate={animate} />
    </Canvas>
  )
}
