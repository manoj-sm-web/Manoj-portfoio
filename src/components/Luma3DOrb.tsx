import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type LumaMood = 'idle' | 'curious' | 'happy' | 'excited' | 'sleepy';

interface Luma3DOrbProps {
  size?: number;
  mood?: LumaMood;
  isHovered?: boolean;
  burstTrigger?: number;
  interactive?: boolean;
  className?: string;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 60);
    grad.addColorStop(0, 'rgba(18, 18, 20, 0.22)');
    grad.addColorStop(0.5, 'rgba(18, 18, 20, 0.08)');
    grad.addColorStop(1, 'rgba(18, 18, 20, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function Luma3DOrb({
  size = 92,
  mood = 'happy',
  isHovered = false,
  burstTrigger = 0,
  interactive = true,
  className = '',
}: Luma3DOrbProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const moodRef = useRef<LumaMood>(mood);
  const hoveredRef = useRef<boolean>(isHovered);
  const clickImpulseRef = useRef<number>(0);
  const hoverImpulseRef = useRef<number>(0);
  const scrollImpulseRef = useRef<number>(0);

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  useEffect(() => {
    if (isHovered && !hoveredRef.current) {
      hoverImpulseRef.current = 1.0;
    }
    hoveredRef.current = isHovered;
  }, [isHovered]);

  useEffect(() => {
    if (burstTrigger > 0) {
      clickImpulseRef.current = 1.0;
    }
  }, [burstTrigger]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0.08, 4.5);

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
    renderer.toneMappingExposure = 1.18;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Pure Silver-White Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xd8dee6, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.35);
    keyLight.position.set(2.6, 3.8, 3.6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf1f5f9, 1.85);
    rimLight.position.set(-3.4, 1.4, -2.2);
    scene.add(rimLight);

    const bounceLight = new THREE.PointLight(0xffffff, 1.1, 7);
    bounceLight.position.set(0, -1.5, 2.2);
    scene.add(bounceLight);

    // Delicate Ground Contact Shadow
    const shadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(2.1, 2.1);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.set(0, -1.28, 0);
    scene.add(shadowMesh);

    // Character Root Group (entire spherical body rotates/tilts/bounces)
    const petGroup = new THREE.Group();
    scene.add(petGroup);

    // Pure Pearl-White Glossy Sphere
    const sphereGeo = new THREE.SphereGeometry(1, 64, 64);
    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xffffff),
      emissive: new THREE.Color(0xf3f5f8),
      emissiveIntensity: 0.14,
      roughness: 0.12,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      sheen: 0.65,
      sheenColor: new THREE.Color(0xe8ecf2),
    });
    const bodyMesh = new THREE.Mesh(sphereGeo, sphereMat);
    petGroup.add(bodyMesh);

    // Subtle Minimalist Facial Features (mounted to the rotating sphere)
    const faceGroup = new THREE.Group();
    petGroup.add(faceGroup);

    const eyeMat = new THREE.MeshPhysicalMaterial({
      color: 0x161618,
      roughness: 0.1,
      clearcoat: 1.0,
    });
    const catchlightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

    const createEye = (xPos: number) => {
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(xPos, 0.06, 0.945);

      const eyeGeo = new THREE.SphereGeometry(0.102, 24, 24);
      const eyeMesh = new THREE.Mesh(eyeGeo, eyeMat);
      eyeMesh.scale.set(0.84, 1.18, 0.45);
      eyeGroup.add(eyeMesh);

      const glintGeo = new THREE.SphereGeometry(0.026, 12, 12);
      const glint = new THREE.Mesh(glintGeo, catchlightMat);
      glint.position.set(0.026, 0.04, 0.045);
      eyeGroup.add(glint);

      faceGroup.add(eyeGroup);
      return eyeGroup;
    };

    const leftEye = createEye(-0.24);
    const rightEye = createEye(0.24);

    // Tiny Minimalist Expression Curve
    const smileGeo = new THREE.TorusGeometry(0.065, 0.012, 10, 24, Math.PI);
    const smileMat = new THREE.MeshBasicMaterial({ color: 0x18181b });
    const smileMesh = new THREE.Mesh(smileGeo, smileMat);
    smileMesh.position.set(0, -0.075, 0.975);
    smileMesh.rotation.z = Math.PI;
    faceGroup.add(smileMesh);

    // Pure White Sparkle Particles (visible during energetic / click interactions)
    const sparkleCount = 18;
    const sparklePositions = new Float32Array(sparkleCount * 3);
    const sparkleAngles = Array.from({ length: sparkleCount }, (_, i) => (i / sparkleCount) * Math.PI * 2);
    const sparkleElevations = Array.from({ length: sparkleCount }, (_, i) => ((i % 5) - 2) * 0.28);

    const sparkleGeo = new THREE.BufferGeometry();
    sparkleGeo.setAttribute('position', new THREE.BufferAttribute(sparklePositions, 3));
    const sparkleMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.065,
      transparent: true,
      opacity: 0,
    });
    const sparkles = new THREE.Points(sparkleGeo, sparkleMat);
    scene.add(sparkles);

    // Pointer tracking
    let pointerNormX = 0;
    let pointerNormY = 0;
    const onPointerMove = (e: MouseEvent) => {
      if (!interactive || prefersReducedMotion) return;
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      pointerNormX = THREE.MathUtils.clamp((e.clientX - cx) / Math.max(window.innerWidth * 0.4, 220), -1, 1);
      pointerNormY = THREE.MathUtils.clamp((e.clientY - cy) / Math.max(window.innerHeight * 0.4, 220), -1, 1);
    };
    window.addEventListener('mousemove', onPointerMove, { passive: true });

    // Scroll orientation reaction
    let lastScrollY = window.scrollY;
    const onScroll = () => {
      if (prefersReducedMotion) return;
      const delta = THREE.MathUtils.clamp((window.scrollY - lastScrollY) * 0.004, -0.35, 0.35);
      lastScrollY = window.scrollY;
      scrollImpulseRef.current = THREE.MathUtils.clamp(scrollImpulseRef.current + delta, -0.4, 0.4);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // Resize handling
    const onResize = () => {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(size, size);
    };
    window.addEventListener('resize', onResize);

    // Pause when tab hidden
    let isPaused = document.hidden;
    const onVisibility = () => {
      isPaused = document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibility);

    // Quaternion & physics state
    const targetEuler = new THREE.Euler(0, 0, 0, 'YXZ');
    const targetQuat = new THREE.Quaternion();
    let blinkProgress = 0;
    let nextBlinkAt = 2.6;
    let nextMicroBounceAt = 6.5;
    let microBounce = 0;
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
      const hovering = hoveredRef.current;

      if (!prefersReducedMotion) {
        // Decay impulses smoothly
        clickImpulseRef.current = Math.max(0, clickImpulseRef.current - dt * 1.45);
        hoverImpulseRef.current = Math.max(0, hoverImpulseRef.current - dt * 2.4);
        scrollImpulseRef.current *= Math.pow(0.08, dt);

        if (elapsed >= nextMicroBounceAt) {
          microBounce = 1.0;
          nextMicroBounceAt = elapsed + 6 + Math.random() * 5;
        }
        microBounce = Math.max(0, microBounce - dt * 2.1);

        // 1. Multi-axis organic idle rotation (smoothly changing directions)
        const idleYaw = Math.sin(elapsed * 0.63) * 0.22 + Math.cos(elapsed * 0.31) * 0.12;
        const idlePitch = Math.sin(elapsed * 0.51) * 0.14 + Math.cos(elapsed * 0.87) * 0.06;
        const idleRoll = Math.sin(elapsed * 0.77) * 0.11;

        // 2. Cursor-reactive orientation + Hover forward lean + Click playful spin
        const cursorGain = hovering ? 0.52 : 0.34;
        const clickSpin = Math.sin(clickImpulseRef.current * Math.PI * 2) * 0.55;
        const hoverLean = hovering ? 0.16 : 0;

        targetEuler.set(
          idlePitch + pointerNormY * cursorGain + hoverLean + scrollImpulseRef.current,
          idleYaw + pointerNormX * (cursorGain + 0.12) + clickSpin,
          idleRoll - pointerNormX * 0.18 + Math.sin(clickImpulseRef.current * Math.PI) * 0.18,
          'YXZ'
        );
        targetQuat.setFromEuler(targetEuler);
        petGroup.quaternion.slerp(targetQuat, 1 - Math.exp(-dt * (hovering ? 8.5 : 5.2)));

        // 3. Natural floating + Click bounce + Hover forward lean in Z
        const floatY = Math.sin(elapsed * 2.0) * 0.07 + Math.sin(elapsed * 0.9) * 0.025;
        const clickBounceY = Math.abs(Math.sin(clickImpulseRef.current * Math.PI * 2)) * 0.24;
        const hoverBounceY = Math.sin(hoverImpulseRef.current * Math.PI) * 0.1;
        const tinyBounceY = Math.sin(microBounce * Math.PI) * 0.07;

        petGroup.position.y = floatY + clickBounceY + hoverBounceY + tinyBounceY;
        petGroup.position.z += ((hovering ? 0.2 : 0) - petGroup.position.z) * (1 - Math.exp(-dt * 7));

        // 4. Organic volume-preserving squash & stretch
        const breath = Math.sin(elapsed * 1.9) * 0.018;
        const clickSquash = Math.sin(clickImpulseRef.current * Math.PI * 3) * 0.12 * clickImpulseRef.current;
        const sy = 1 + breath + clickSquash;
        const sxz = 1 / Math.sqrt(Math.max(0.75, sy));
        petGroup.scale.set(sxz, sy, sxz);

        // 5. Contact shadow responds to height
        const shadowScale = THREE.MathUtils.clamp(1.0 - petGroup.position.y * 0.45, 0.72, 1.15);
        shadowMesh.scale.set(shadowScale, shadowScale, 1);
        shadowMat.opacity = THREE.MathUtils.clamp(0.85 - petGroup.position.y * 0.5, 0.4, 0.95);

        // 6. Pure white sparkle burst on click/energetic reaction
        const sparkleStrength = Math.max(clickImpulseRef.current, currentMood === 'excited' ? 0.35 : 0);
        if (sparkleStrength > 0.02) {
          const posAttr = sparkleGeo.getAttribute('position') as THREE.BufferAttribute;
          const spread = 1.25 + (1 - clickImpulseRef.current) * 0.55;
          for (let i = 0; i < sparkleCount; i++) {
            const a = sparkleAngles[i] + elapsed * 1.4;
            posAttr.setXYZ(
              i,
              Math.cos(a) * spread,
              sparkleElevations[i] + Math.sin(elapsed * 2 + i) * 0.15,
              Math.sin(a) * spread
            );
          }
          posAttr.needsUpdate = true;
          sparkleMat.opacity = sparkleStrength * 0.9;
        } else {
          sparkleMat.opacity = 0;
        }
      }

      // Natural blinking
      if (elapsed >= nextBlinkAt && !prefersReducedMotion) {
        blinkProgress += dt * 12;
        if (blinkProgress >= Math.PI) {
          blinkProgress = 0;
          nextBlinkAt = elapsed + 2.6 + Math.random() * 2.8;
        }
      }
      const blinkScale = blinkProgress > 0 ? Math.max(0.08, Math.abs(Math.cos(blinkProgress))) : 1;
      const moodEyeY =
        currentMood === 'sleepy'
          ? 0.25
          : currentMood === 'happy'
            ? 0.72
            : currentMood === 'excited'
              ? 1.15
              : 1.0;

      leftEye.scale.y = blinkScale * moodEyeY;
      rightEye.scale.y = blinkScale * moodEyeY;
      smileMesh.scale.setScalar(currentMood === 'excited' ? 1.2 : currentMood === 'sleepy' ? 0.65 : 1);

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      shadowTex.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      sphereGeo.dispose();
      sphereMat.dispose();
      sparkleGeo.dispose();
      sparkleMat.dispose();
      eyeMat.dispose();
      catchlightMat.dispose();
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
