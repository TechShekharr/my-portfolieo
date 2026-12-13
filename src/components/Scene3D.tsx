import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export type ThemeMode = 'dark' | 'light';

interface Scene3DProps {
  theme: ThemeMode;
}

function createCircleSpriteTexture(): THREE.CanvasTexture | null {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.55, 'rgba(255, 255, 255, 0.75)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 32, 32);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createOrbitLoopGeometry(radius: number, segments = 128): THREE.BufferGeometry {
  const positions = new Float32Array(segments * 3);
  for (let i = 0; i < segments; i++) {
    const theta = (i / segments) * Math.PI * 2;
    positions[i * 3] = Math.cos(theta) * radius;
    positions[i * 3 + 1] = Math.sin(theta) * radius;
    positions[i * 3 + 2] = 0;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  return geometry;
}

function WebGLFallbackGraphic() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-45"
      aria-hidden="true"
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1200 800"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <g stroke="currentColor" strokeOpacity="0.14" strokeWidth="1">
          <circle cx="840" cy="390" r="240" />
          <circle cx="840" cy="390" r="165" strokeDasharray="4 8" />
          <ellipse cx="840" cy="390" rx="310" ry="110" transform="rotate(-22 840 390)" />
          <ellipse cx="840" cy="390" rx="280" ry="95" transform="rotate(28 840 390)" />
          <line x1="560" y1="390" x2="1120" y2="390" />
          <line x1="840" y1="110" x2="840" y2="670" />
        </g>
      </svg>
    </div>
  );
}

export function Scene3D({ theme }: Scene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglAvailable, setWebglAvailable] = useState(true);

  const materialsRef = useRef<{
    outerLine: THREE.LineBasicMaterial;
    innerLine: THREE.LineBasicMaterial;
    orbitLine: THREE.LineBasicMaterial;
    particles: THREE.PointsMaterial;
  } | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Detect WebGL capability safely before instantiating Three.js renderer
    const probeCanvas = document.createElement('canvas');
    const hasContext = !!(
      probeCanvas.getContext('webgl2') ||
      probeCanvas.getContext('webgl') ||
      probeCanvas.getContext('experimental-webgl')
    );
    if (!hasContext) {
      setWebglAvailable(false);
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglAvailable(false);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 8.2);

    const rootGroup = new THREE.Group();
    // Position sculpture gently toward right/center-right on wider screens
    rootGroup.position.x = width >= 1024 ? 1.55 : 0;
    rootGroup.position.y = width >= 1024 ? 0.05 : -0.35;
    scene.add(rootGroup);

    const isDark = theme === 'dark';
    const primaryInk = isDark ? 0xf1f0eb : 0x121212;
    const accentInk = isDark ? 0x4f7bff : 0x2451d6;

    // 1. Geodesic outer wireframe structure
    const outerSourceGeo = new THREE.IcosahedronGeometry(2.15, 1);
    const outerEdgesGeo = new THREE.EdgesGeometry(outerSourceGeo);
    outerSourceGeo.dispose();
    const outerLineMat = new THREE.LineBasicMaterial({
      color: primaryInk,
      transparent: true,
      opacity: isDark ? 0.14 : 0.16,
    });
    const outerWireframe = new THREE.LineSegments(outerEdgesGeo, outerLineMat);
    rootGroup.add(outerWireframe);

    // 2. Precision inner octahedral accent wireframe
    const innerSourceGeo = new THREE.OctahedronGeometry(1.08, 0);
    const innerEdgesGeo = new THREE.EdgesGeometry(innerSourceGeo);
    innerSourceGeo.dispose();
    const innerLineMat = new THREE.LineBasicMaterial({
      color: accentInk,
      transparent: true,
      opacity: isDark ? 0.36 : 0.32,
    });
    const innerWireframe = new THREE.LineSegments(innerEdgesGeo, innerLineMat);
    rootGroup.add(innerWireframe);

    // 3. Subtle engineering orbital rings
    const orbitGeoA = createOrbitLoopGeometry(2.85, 128);
    const orbitGeoB = createOrbitLoopGeometry(3.35, 128);
    const orbitLineMat = new THREE.LineBasicMaterial({
      color: primaryInk,
      transparent: true,
      opacity: isDark ? 0.085 : 0.1,
    });
    const orbitRingA = new THREE.LineLoop(orbitGeoA, orbitLineMat);
    orbitRingA.rotation.set(Math.PI * 0.38, Math.PI * 0.12, 0);
    const orbitRingB = new THREE.LineLoop(orbitGeoB, orbitLineMat);
    orbitRingB.rotation.set(-Math.PI * 0.32, Math.PI * 0.24, 0.2);
    rootGroup.add(orbitRingA, orbitRingB);

    // 4. Restrained harmonic particle shell (Fibonacci sphere distribution + subtle radial variance)
    const particleCount = 360;
    const positions = new Float32Array(particleCount * 3);
    const basePositions = new Float32Array(particleCount * 3);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < particleCount; i++) {
      const y = 1 - (i / (particleCount - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const shellRadius = 2.55 + ((i % 7) - 3) * 0.38;

      const x = Math.cos(theta) * radiusAtY * shellRadius;
      const py = y * shellRadius;
      const z = Math.sin(theta) * radiusAtY * shellRadius;

      positions[i * 3] = x;
      positions[i * 3 + 1] = py;
      positions[i * 3 + 2] = z;

      basePositions[i * 3] = x;
      basePositions[i * 3 + 1] = py;
      basePositions[i * 3 + 2] = z;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const spriteTexture = createCircleSpriteTexture();
    const particleMat = new THREE.PointsMaterial({
      color: primaryInk,
      size: 0.048,
      map: spriteTexture ?? undefined,
      transparent: true,
      opacity: isDark ? 0.42 : 0.38,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particles);

    materialsRef.current = {
      outerLine: outerLineMat,
      innerLine: innerLineMat,
      orbitLine: orbitLineMat,
      particles: particleMat,
    };

    // Interaction state
    const pointer = { x: 0, y: 0, smoothX: 0, smoothY: 0 };
    let scrollProgress = 0;
    let isVisible = true;
    let isPageActive = !document.hidden;
    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointer.x = nx;
      pointer.y = ny;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(window.innerHeight, 600);
      scrollProgress = Math.min(1.2, window.scrollY / maxScroll);
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      rootGroup.position.x = w >= 1024 ? 1.55 : 0;
      rootGroup.position.y = w >= 1024 ? 0.05 : -0.35;
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };

    const handleVisibility = () => {
      isPageActive = !document.hidden;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibility);

    const clock = new THREE.Clock();

    const renderFrame = () => {
      if (prefersReducedMotion) {
        outerWireframe.rotation.set(0.32, 0.55, 0);
        innerWireframe.rotation.set(-0.25, 0.85, 0.15);
        renderer.render(scene, camera);
        return;
      }

      rafId = window.requestAnimationFrame(renderFrame);
      if (!isVisible || !isPageActive) return;

      const elapsed = clock.getElapsedTime();

      pointer.smoothX += (pointer.x - pointer.smoothX) * 0.045;
      pointer.smoothY += (pointer.y - pointer.smoothY) * 0.045;

      // Calm, optical rotation + subtle cursor response
      outerWireframe.rotation.y = elapsed * 0.09 + pointer.smoothX * 0.35;
      outerWireframe.rotation.x = elapsed * 0.045 - pointer.smoothY * 0.25;

      innerWireframe.rotation.y = -elapsed * 0.14 + pointer.smoothX * 0.45;
      innerWireframe.rotation.x = -elapsed * 0.06 + pointer.smoothY * 0.3;

      orbitRingA.rotation.z = elapsed * 0.05;
      orbitRingB.rotation.z = -elapsed * 0.04;

      particles.rotation.y = elapsed * 0.035 + pointer.smoothX * 0.18;
      particles.rotation.x = pointer.smoothY * 0.12;

      // Subtle breathing displacement along spherical normals
      const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        const idx = i * 3;
        const factor = 1 + Math.sin(elapsed * 0.65 + i * 0.17) * 0.022;
        arr[idx] = basePositions[idx] * factor;
        arr[idx + 1] = basePositions[idx + 1] * factor;
        arr[idx + 2] = basePositions[idx + 2] * factor;
      }
      posAttr.needsUpdate = true;

      camera.position.x = pointer.smoothX * 0.28;
      camera.position.y = pointer.smoothY * 0.22 - scrollProgress * 0.45;
      camera.position.z = 8.2 + scrollProgress * 1.1;
      camera.lookAt(rootGroup.position.x * 0.22, 0, 0);

      renderer.render(scene, camera);
    };

    renderFrame();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);

      outerEdgesGeo.dispose();
      innerEdgesGeo.dispose();
      orbitGeoA.dispose();
      orbitGeoB.dispose();
      particleGeo.dispose();
      spriteTexture?.dispose();
      outerLineMat.dispose();
      innerLineMat.dispose();
      orbitLineMat.dispose();
      particleMat.dispose();
      renderer.dispose();
      materialsRef.current = null;

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Update Three.js ink & accent colors cleanly on theme toggle without rebuilding scene
  useEffect(() => {
    const mats = materialsRef.current;
    if (!mats) return;

    const isDark = theme === 'dark';
    const primaryInk = isDark ? 0xf1f0eb : 0x121212;
    const accentInk = isDark ? 0x4f7bff : 0x2451d6;

    mats.outerLine.color.setHex(primaryInk);
    mats.outerLine.opacity = isDark ? 0.14 : 0.16;

    mats.innerLine.color.setHex(accentInk);
    mats.innerLine.opacity = isDark ? 0.36 : 0.32;

    mats.orbitLine.color.setHex(primaryInk);
    mats.orbitLine.opacity = isDark ? 0.085 : 0.1;

    mats.particles.color.setHex(primaryInk);
    mats.particles.opacity = isDark ? 0.42 : 0.38;
  }, [theme]);

  if (!webglAvailable) {
    return <WebGLFallbackGraphic />;
  }

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
