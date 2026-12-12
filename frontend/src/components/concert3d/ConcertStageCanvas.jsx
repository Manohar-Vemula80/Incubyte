import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshReflectorMaterial, Sparkles } from '@react-three/drei';
import gsap from 'gsap';

const EQUALIZER_BAR_COUNT = 22;
const PARTICLE_COUNT = 140;

/**
 * Generates a soft radial glow texture for holographic halos and particle sprites.
 */
function createGlowTexture(innerColor, outerColor) {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.4, outerColor);
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Centerpiece 3D holographic beamed music note with glowing aura and rotating neon rings.
 */
function HolographicMusicNote({ mode }) {
  const groupRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const haloRef = useRef();
  const intensityRef = useRef({ value: 1 });

  const haloTexture = useMemo(
    () => createGlowTexture('rgba(236, 72, 153, 0.85)', 'rgba(139, 92, 246, 0.35)'),
    []
  );

  useEffect(() => {
    return () => {
      haloTexture.dispose();
    };
  }, [haloTexture]);

  useEffect(() => {
    const target = mode === 'overdrive' ? 1.45 : 1;
    const anim = gsap.to(intensityRef.current, {
      value: target,
      duration: 0.9,
      ease: 'power2.out'
    });
    return () => anim.kill();
  }, [mode]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();
    const speedMult = intensityRef.current.value;

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.45 * speedMult;
      groupRef.current.position.y = 0.62 + Math.sin(t * 1.6) * 0.14;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.7 * speedMult;
      ring1Ref.current.rotation.x = 1.08 + Math.sin(t * 0.7) * 0.14;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.52 * speedMult;
      ring2Ref.current.rotation.y += delta * 0.35 * speedMult;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x -= delta * 0.48 * speedMult;
      ring3Ref.current.rotation.z += delta * 0.32 * speedMult;
    }
    if (haloRef.current) {
      const pulse = 3.2 + Math.sin(t * 2.2) * 0.25 * speedMult;
      haloRef.current.scale.set(pulse, pulse, 1);
    }
  });

  return (
    <group position={[0, 0, 0]}>
      <sprite ref={haloRef} position={[0, 0.62, -0.35]} scale={[3.3, 3.3, 1]}>
        <spriteMaterial
          map={haloTexture}
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </sprite>

      <Float speed={1.8} rotationIntensity={0.22} floatIntensity={0.35}>
        <group ref={groupRef} position={[0, 0.62, 0]} scale={0.95}>
          {/* Left notehead */}
          <mesh position={[-0.48, -0.58, 0]} rotation={[0, 0, 0.32]} scale={[1.28, 0.92, 0.75]}>
            <sphereGeometry args={[0.25, 28, 24]} />
            <meshStandardMaterial
              color="#c084fc"
              emissive="#a855f7"
              emissiveIntensity={2.2}
              roughness={0.18}
              metalness={0.85}
              toneMapped={false}
            />
          </mesh>

          {/* Right notehead */}
          <mesh position={[0.42, -0.46, 0]} rotation={[0, 0, 0.32]} scale={[1.28, 0.92, 0.75]}>
            <sphereGeometry args={[0.25, 28, 24]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#22d3ee"
              emissiveIntensity={2.2}
              roughness={0.18}
              metalness={0.85}
              toneMapped={false}
            />
          </mesh>

          {/* Left stem */}
          <mesh position={[-0.25, 0.08, 0]}>
            <cylinderGeometry args={[0.065, 0.065, 1.32, 18]} />
            <meshStandardMaterial
              color="#e879f9"
              emissive="#c026d3"
              emissiveIntensity={1.9}
              roughness={0.2}
              metalness={0.8}
              toneMapped={false}
            />
          </mesh>

          {/* Right stem */}
          <mesh position={[0.65, 0.2, 0]}>
            <cylinderGeometry args={[0.065, 0.065, 1.32, 18]} />
            <meshStandardMaterial
              color="#67e8f9"
              emissive="#06b6d4"
              emissiveIntensity={1.9}
              roughness={0.2}
              metalness={0.8}
              toneMapped={false}
            />
          </mesh>

          {/* Top angled double beam */}
          <mesh position={[0.2, 0.78, 0]} rotation={[0, 0, 0.135]}>
            <boxGeometry args={[1.02, 0.16, 0.16]} />
            <meshStandardMaterial
              color="#f472b6"
              emissive="#ec4899"
              emissiveIntensity={2.1}
              roughness={0.15}
              metalness={0.85}
              toneMapped={false}
            />
          </mesh>
          <mesh position={[0.2, 0.56, 0]} rotation={[0, 0, 0.135]}>
            <boxGeometry args={[0.98, 0.11, 0.12]} />
            <meshStandardMaterial
              color="#a78bfa"
              emissive="#7c3aed"
              emissiveIntensity={1.9}
              roughness={0.2}
              metalness={0.8}
              toneMapped={false}
            />
          </mesh>
        </group>
      </Float>

      {/* Outer rotating neon rings */}
      <mesh ref={ring1Ref} position={[0, 0.62, 0]} rotation={[1.08, 0.25, 0]}>
        <torusGeometry args={[1.45, 0.028, 16, 96]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={2.4}
          toneMapped={false}
        />
      </mesh>

      <mesh ref={ring2Ref} position={[0, 0.62, 0]} rotation={[-0.88, 0.65, 0.3]}>
        <torusGeometry args={[1.72, 0.022, 16, 96]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={2.3}
          toneMapped={false}
        />
      </mesh>

      <mesh ref={ring3Ref} position={[0, 0.62, 0]} rotation={[0.45, -0.78, 0.8]}>
        <torusGeometry args={[2.02, 0.018, 16, 96]} />
        <meshStandardMaterial
          color="#ec4899"
          emissive="#ec4899"
          emissiveIntensity={2.2}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

/**
 * Semi-circular 3D neon equalizer bars pulsing smoothly behind the centerpiece.
 */
function EqualizerArc({ mode }) {
  const barsRef = useRef([]);
  const beatBoostRef = useRef({ value: 1 });

  const bars = useMemo(() => {
    const palette = ['#a855f7', '#7c3aed', '#ec4899', '#22d3ee'];
    return Array.from({ length: EQUALIZER_BAR_COUNT }, (_, i) => {
      const ratio = i / (EQUALIZER_BAR_COUNT - 1);
      const angle = Math.PI * 0.16 + ratio * Math.PI * 0.68;
      const radius = 3.1;
      return {
        x: Math.cos(angle) * radius * -1,
        z: -Math.sin(angle) * radius + 0.45,
        phase: i * 0.48,
        speed: 2.8 + (i % 4) * 0.55,
        baseHeight: 0.35 + Math.sin(ratio * Math.PI) * 0.45,
        color: palette[i % palette.length]
      };
    });
  }, []);

  useEffect(() => {
    const anim = gsap.to(beatBoostRef.current, {
      value: mode === 'overdrive' ? 1.55 : 1,
      duration: 0.8,
      ease: 'power2.out'
    });
    return () => anim.kill();
  }, [mode]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const boost = beatBoostRef.current.value;
    barsRef.current.forEach((mesh, i) => {
      if (!mesh) return;
      const bar = bars[i];
      const wave =
        0.55 +
        0.45 * Math.sin(t * bar.speed + bar.phase) +
        0.22 * Math.cos(t * 4.2 - bar.phase * 1.3);
      const height = Math.max(0.22, bar.baseHeight * wave * boost);
      mesh.scale.y = height;
      mesh.position.y = -1.25 + height * 0.5;
    });
  });

  return (
    <group>
      {bars.map((bar, i) => (
        <mesh
          key={i}
          ref={(el) => {
            barsRef.current[i] = el;
          }}
          position={[bar.x, -0.9, bar.z]}
        >
          <boxGeometry args={[0.14, 1, 0.14]} />
          <meshStandardMaterial
            color={bar.color}
            emissive={bar.color}
            emissiveIntensity={2.1}
            roughness={0.25}
            metalness={0.6}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Volumetric additive laser beams sweeping across the concert stage.
 */
function StageLasers({ mode }) {
  const laserRefs = useRef([]);
  const speedRef = useRef({ value: 1 });

  const laserConfigs = useMemo(
    () => [
      { pos: [-2.4, 3.3, -1.2], color: '#a855f7', baseAngle: -0.35, speed: 0.85, phase: 0 },
      { pos: [-0.9, 3.4, -1.6], color: '#22d3ee', baseAngle: -0.12, speed: 1.05, phase: 1.4 },
      { pos: [0.9, 3.4, -1.6], color: '#ec4899', baseAngle: 0.12, speed: 0.95, phase: 2.6 },
      { pos: [2.4, 3.3, -1.2], color: '#7c3aed', baseAngle: 0.35, speed: 0.8, phase: 3.9 }
    ],
    []
  );

  useEffect(() => {
    const anim = gsap.to(speedRef.current, {
      value: mode === 'overdrive' ? 1.6 : 1,
      duration: 0.8,
      ease: 'power2.out'
    });
    return () => anim.kill();
  }, [mode]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speedRef.current.value;
    laserRefs.current.forEach((group, idx) => {
      if (!group) return;
      const cfg = laserConfigs[idx];
      group.rotation.z = cfg.baseAngle + Math.sin(t * cfg.speed + cfg.phase) * 0.42;
      group.rotation.x = 0.28 + Math.cos(t * cfg.speed * 0.7 + cfg.phase) * 0.2;
    });
  });

  return (
    <group>
      {laserConfigs.map((cfg, idx) => (
        <group
          key={idx}
          ref={(el) => {
            laserRefs.current[idx] = el;
          }}
          position={cfg.pos}
        >
          <mesh position={[0, -3.1, 0]}>
            <coneGeometry args={[0.58, 6.2, 24, 1, true]} />
            <meshBasicMaterial
              color={cfg.color}
              transparent
              opacity={0.14}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
          <mesh position={[0, -3.0, 0]}>
            <cylinderGeometry args={[0.014, 0.04, 6.0, 10]} />
            <meshBasicMaterial
              color={cfg.color}
              transparent
              opacity={0.55}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * Floating luminous concert dust/sparks drifting smoothly through the stage volume.
 */
function StageParticles() {
  const pointsRef = useRef();

  const spriteTexture = useMemo(
    () => createGlowTexture('rgba(255, 255, 255, 1)', 'rgba(192, 132, 252, 0.45)'),
    []
  );

  const { geometry, speeds } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const vel = new Float32Array(PARTICLE_COUNT);
    const palette = [
      new THREE.Color('#a855f7'),
      new THREE.Color('#7c3aed'),
      new THREE.Color('#ec4899'),
      new THREE.Color('#22d3ee')
    ];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 8.5;
      positions[i * 3 + 1] = -1.2 + Math.random() * 4.4;
      positions[i * 3 + 2] = -3.2 + Math.random() * 5.0;
      vel[i] = 0.25 + Math.random() * 0.45;

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return { geometry: geo, speeds: vel };
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
      spriteTexture.dispose();
    };
  }, [geometry, spriteTexture]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();
    if (!pointsRef.current) return;

    const attr = pointsRef.current.geometry.getAttribute('position');
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      let y = attr.getY(i) + speeds[i] * delta;
      if (y > 3.2) y = -1.2;
      const x = attr.getX(i) + Math.sin(t * 0.7 + i) * delta * 0.08;
      attr.setXY(i, x, y);
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.14}
        map={spriteTexture}
        vertexColors
        transparent
        opacity={0.9}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/**
 * Reflective stage floor overlaid with a custom shader neon grid & animated radial light waves.
 */
function ReflectiveWaveGridFloor({ mode }) {
  const waveMatRef = useRef();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uIntensity: { value: 1 },
      uColorA: { value: new THREE.Color('#7c3aed') },
      uColorB: { value: new THREE.Color('#22d3ee') },
      uColorC: { value: new THREE.Color('#ec4899') }
    }),
    []
  );

  useEffect(() => {
    const anim = gsap.to(uniforms.uIntensity, {
      value: mode === 'overdrive' ? 1.45 : 1.0,
      duration: 0.9,
      ease: 'power2.out'
    });
    return () => anim.kill();
  }, [mode, uniforms]);

  useFrame((state) => {
    if (waveMatRef.current) {
      waveMatRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    }
  });

  return (
    <group position={[0, -1.26, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <planeGeometry args={[18, 18]} />
        <MeshReflectorMaterial
          blur={[260, 80]}
          resolution={512}
          mixBlur={0.9}
          mixStrength={35}
          roughness={0.35}
          depthScale={1.05}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#120726"
          metalness={0.65}
          mirror={0.65}
        />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <planeGeometry args={[16, 16]} />
        <shaderMaterial
          ref={waveMatRef}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={uniforms}
          vertexShader={`
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `}
          fragmentShader={`
            uniform float uTime;
            uniform float uIntensity;
            uniform vec3 uColorA;
            uniform vec3 uColorB;
            uniform vec3 uColorC;
            varying vec2 vUv;

            void main() {
              vec2 centered = (vUv - 0.5) * 16.0;
              vec2 grid = abs(fract(centered * 1.15 - 0.5) - 0.5);
              float line = 1.0 - smoothstep(0.0, 0.045, min(grid.x, grid.y));

              float dist = length(centered);
              float wave1 = sin(dist * 2.2 - uTime * 3.0) * 0.5 + 0.5;
              float wave2 = sin(centered.x * 1.2 + uTime * 1.8) * 0.5 + 0.5;
              float radialFade = smoothstep(8.0, 1.2, dist);

              vec3 neon = mix(uColorA, uColorB, wave1);
              neon = mix(neon, uColorC, wave2 * 0.4);

              float alpha = (line * (0.28 + 0.52 * wave1) + pow(wave1, 4.0) * 0.14) * radialFade * uIntensity;
              gl_FragColor = vec4(neon, clamp(alpha, 0.0, 0.85));
            }
          `}
        />
      </mesh>
    </group>
  );
}

/**
 * Smooth mouse parallax rig that gently shifts the camera perspective based on cursor movement.
 */
function CameraRig({ pointerRef, mode }) {
  const baseZ = useRef({ value: 5.5 });

  useEffect(() => {
    const anim = gsap.to(baseZ.current, {
      value: mode === 'overdrive' ? 4.95 : 5.5,
      duration: 1.0,
      ease: 'power2.out'
    });
    return () => anim.kill();
  }, [mode]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();
    const targetX = pointerRef.current.x * 0.85 + Math.sin(t * 0.35) * 0.12;
    const targetY = 0.72 + pointerRef.current.y * 0.42 + Math.cos(t * 0.4) * 0.06;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, delta * 3.2);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, delta * 3.2);
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      baseZ.current.value,
      delta * 2.5
    );
    state.camera.lookAt(0, 0.25, 0);
  });

  return null;
}

export default function ConcertStageCanvas({ mode = 'festival', pointerRef }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.72, 5.5], fov: 46, near: 0.1, far: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <color attach="background" args={['#14072b']} />
      <fog attach="fog" args={['#14072b', 6.5, 16]} />

      <ambientLight intensity={0.45} color="#7c3aed" />
      <pointLight position={[0, 1.6, 1.4]} intensity={3.4} distance={9} color="#c084fc" />
      <pointLight position={[-2.6, 1.4, -0.5]} intensity={2.8} distance={9} color="#ec4899" />
      <pointLight position={[2.6, 1.4, -0.5]} intensity={2.8} distance={9} color="#22d3ee" />
      <spotLight
        position={[0, 4.5, 2.2]}
        angle={0.55}
        penumbra={0.8}
        intensity={3}
        color="#e879f9"
      />

      <CameraRig pointerRef={pointerRef} mode={mode} />
      <HolographicMusicNote mode={mode} />
      <EqualizerArc mode={mode} />
      <StageLasers mode={mode} />
      <StageParticles />
      <Sparkles count={45} scale={[7, 3.6, 5]} size={2.2} speed={0.45} color="#22d3ee" />
      <ReflectiveWaveGridFloor mode={mode} />
    </Canvas>
  );
}
