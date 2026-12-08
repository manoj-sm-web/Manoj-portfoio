import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type LumaMood = 'idle' | 'curious' | 'happy' | 'excited' | 'sleepy';

interface Luma3DOrbProps {
  size?: number;
  mood?: LumaMood;
  burstTrigger?: number;
  interactive?: boolean;
  className?: string;
}

export function Luma3DOrb({
  size = 88,
  mood = 'happy',
  burstTrigger = 0,
  interactive = true,
  className = '',
}: Luma3DOrbProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const moodRef = useRef<LumaMood>(mood);
  const burstRef = useRef<number>(0);

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  useEffect(() => {
    if (burstTrigger > 0) {
      burstRef.current = 1.0;
    }
  }, [burstTrigger]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0.05, 4.3);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(size, size);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Studio Lighting
    const ambient = new THREE.AmbientLight(0xfff9f0, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
    keyLight.position.set(2.8, 3.6, 3.8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xeae3d5, 1.4);
    rimLight.position.set(-3.2, 1.5, -2.0);
    scene.add(rimLight);

    const auraLight = new THREE.PointLight(0x8c6d46, 0.9, 6);
    auraLight.position.set(0, -1.2, 1.8);
    scene.add(auraLight);

    // Character Root Group
    const petGroup = new THREE.Group();
    scene.add(petGroup);

    // Pearl Spherical Body
    const sphereGeo = new THREE.SphereGeometry(1, 64, 64);
    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xfaf7f2),
      roughness: 0.16,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 0.45,
      iridescenceIOR: 1.32,
      sheen: 0.5,
      sheenColor: new THREE.Color(0xeae3d5),
    });
    const bodyMesh = new THREE.Mesh(sphereGeo, sphereMat);
    petGroup.add(bodyMesh);

    // Subtle Champagne Halo Ring
    const ringGeo = new THREE.TorusGeometry(1.22, 0.014, 16, 80);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x8c6d46,
      metalness: 0.5,
      roughness: 0.3,
      transparent: true,
      opacity: 0.38,
    });
    const haloRing = new THREE.Mesh(ringGeo, ringMat);
    haloRing.rotation.x = Math.PI * 0.44;
    haloRing.rotation.y = 0.2;
    petGroup.add(haloRing);

    // Face Group
    const faceGroup = new THREE.Group();
    petGroup.add(faceGroup);

    const eyeMat = new THREE.MeshPhysicalMaterial({
      color: 0x121211,
      roughness: 0.12,
      clearcoat: 1.0,
    });
    const catchlightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const blushMat = new THREE.MeshBasicMaterial({
      color: 0xd9a88f,
      transparent: true,
      opacity: 0.38,
    });

    const createEye = (xPos: number) => {
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(xPos, 0.08, 0.92);

      const eyeGeo = new THREE.SphereGeometry(0.115, 24, 24);
      const eyeMesh = new THREE.Mesh(eyeGeo, eyeMat);
      eyeMesh.scale.set(0.88, 1.25, 0.55);
      eyeGroup.add(eyeMesh);

      const glintGeo = new THREE.SphereGeometry(0.032, 12, 12);
      const glint = new THREE.Mesh(glintGeo, catchlightMat);
      glint.position.set(0.03, 0.045, 0.055);
      eyeGroup.add(glint);

      faceGroup.add(eyeGroup);
      return eyeGroup;
    };

    const leftEye = createEye(-0.27);
    const rightEye = createEye(0.27);

    // Blush Cheeks
    const blushGeo = new THREE.SphereGeometry(0.08, 16, 16);
    const leftBlush = new THREE.Mesh(blushGeo, blushMat);
    leftBlush.position.set(-0.42, -0.09, 0.86);
    leftBlush.scale.set(1.2, 0.65, 0.3);
    const rightBlush = new THREE.Mesh(blushGeo, blushMat);
    rightBlush.position.set(0.42, -0.09, 0.86);
    rightBlush.scale.set(1.2, 0.65, 0.3);
    faceGroup.add(leftBlush, rightBlush);

    // Minimal Smile Arc
    const smileGeo = new THREE.TorusGeometry(0.085, 0.015, 12, 24, Math.PI);
    const smileMat = new THREE.MeshBasicMaterial({ color: 0x121211 });
    const smileMesh = new THREE.Mesh(smileGeo, smileMat);
    smileMesh.position.set(0, -0.06, 0.96);
    smileMesh.rotation.z = Math.PI;
    faceGroup.add(smileMesh);

    // 3D Floating / Bursting Sparkle Particles
    const particleCount = 24;
    const pPositions = new Float32Array(particleCount * 3);
    const pAngles = Array.from({ length: particleCount }, (_, i) => (i / particleCount) * Math.PI * 2);
    const pRadii = Array.from({ length: particleCount }, (_, i) => 1.32 + (i % 3) * 0.14);

    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = Math.cos(pAngles[i]) * pRadii[i];
      pPositions[i * 3 + 1] = Math.sin(pAngles[i]) * 0.45;
      pPositions[i * 3 + 2] = Math.sin(pAngles[i]) * pRadii[i];
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x8c6d46,
      size: 0.055,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Pointer tracking state
    let targetRotX = 0;
    let targetRotY = 0;
    const onPointerMove = (e: MouseEvent) => {
      if (!interactive || prefersReducedMotion) return;
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / Math.max(window.innerWidth * 0.45, 220);
      const dy = (e.clientY - cy) / Math.max(window.innerHeight * 0.45, 220);
      targetRotY = THREE.MathUtils.clamp(dx * 0.55, -0.45, 0.45);
      targetRotX = THREE.MathUtils.clamp(dy * 0.42, -0.32, 0.32);
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });

    let isPaused = document.hidden;
    const onVisibility = () => {
      isPaused = document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibility);

    let blinkProgress = 0;
    let nextBlinkAt = 2.8;
    let elapsed = 0;
    let lastTime = performance.now();
    let rafId = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (isPaused) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      const currentMood = moodRef.current;

      // Floating & Breathing
      if (!prefersReducedMotion) {
        const floatAmp = currentMood === 'excited' ? 0.11 : 0.065;
        const floatSpeed = currentMood === 'excited' ? 4.4 : 2.1;
        petGroup.position.y = Math.sin(elapsed * floatSpeed) * floatAmp;

        const breath = 1 + Math.sin(elapsed * 1.8) * 0.018;
        if (burstRef.current > 0.01) {
          burstRef.current = Math.max(0, burstRef.current - dt * 2.4);
          const squash = 1 + Math.sin(burstRef.current * Math.PI * 2) * 0.14;
          petGroup.scale.set(squash, 2 - squash, squash);
        } else {
          petGroup.scale.set(breath, breath, breath);
        }

        // Smooth Spring Rotation Toward Cursor
        petGroup.rotation.y += (targetRotY + Math.sin(elapsed * 0.7) * 0.05 - petGroup.rotation.y) * 0.09;
        petGroup.rotation.x += (targetRotX - petGroup.rotation.x) * 0.09;

        // Halo & Particles Orbit
        haloRing.rotation.z += dt * (currentMood === 'excited' ? 1.4 : 0.35);
        particles.rotation.y += dt * (currentMood === 'excited' ? 1.6 : 0.4);
        const burstSpread = 1 + burstRef.current * 0.45;
        particles.scale.setScalar(burstSpread);
        particleMat.opacity = 0.45 + burstRef.current * 0.5;
      }

      // Natural Blinking & Mood Eye Scale
      if (elapsed >= nextBlinkAt && !prefersReducedMotion) {
        blinkProgress += dt * 11;
        if (blinkProgress >= Math.PI) {
          blinkProgress = 0;
          nextBlinkAt = elapsed + 2.8 + Math.random() * 2.5;
        }
      }
      const blinkScale = blinkProgress > 0 ? Math.max(0.08, Math.abs(Math.cos(blinkProgress))) : 1;
      const moodEyeScaleY =
        currentMood === 'sleepy'
          ? 0.25
          : currentMood === 'happy'
            ? 0.65
            : currentMood === 'excited'
              ? 1.15
              : 1.0;

      leftEye.scale.y = blinkScale * moodEyeScaleY;
      rightEye.scale.y = blinkScale * moodEyeScaleY;

      smileMesh.scale.setScalar(currentMood === 'excited' ? 1.25 : currentMood === 'sleepy' ? 0.6 : 1);
      auraLight.intensity = currentMood === 'excited' ? 1.7 : 0.85;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
      sphereGeo.dispose();
      sphereMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      eyeMat.dispose();
      catchlightMat.dispose();
      blushMat.dispose();
      smileGeo.dispose();
      smileMat.dispose();
      renderer.dispose();
    };
  }, [size, interactive]);

  return (
    <div
      ref={containerRef}
      style={{ width: size, height: size }}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
}
