"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import * as THREE from "three";

const CORE_VERTEX_SHADER = `
  uniform float uTime;
  uniform float uMouseX;
  uniform float uMouseY;
  uniform float uFormation;
  varying float vNoise;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  void main() {
    float n = snoise(position * 1.15 + vec3(uTime * 0.25, uMouseY * 0.42, uMouseX * 0.42));
    vNoise = n;
    float dissolve = (1.0 - uFormation) * 1.4;
    vec3 displaced = position * (0.7 + 0.3 * uFormation) + normal * (n * 0.42 + dissolve * n);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
  }
`;

const CORE_FRAGMENT_SHADER = `
  uniform vec3 uPrimary;
  uniform vec3 uAccent;
  uniform float uAlpha;
  uniform float uFormation;
  varying float vNoise;

  void main() {
    float t = smoothstep(-0.4, 0.55, vNoise);
    vec3 color = mix(uPrimary, uAccent, t);
    gl_FragColor = vec4(color, uAlpha * uFormation);
  }
`;

const PARTICLE_VERTEX_SHADER = `
  attribute float aIndex;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uSpread;
  uniform float uMouseX;
  uniform float uMouseY;
  uniform float uPointScale;
  varying vec3 vColor;

  void main() {
    vColor = aColor;
    float wave = sin(uTime * 0.9 + aIndex * 0.08) * 0.06;
    vec3 pos = position * (1.0 + wave + uSpread) + vec3(uMouseX, uMouseY, 0.0);
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = uPointScale / -mvPosition.z;
  }
`;

const PARTICLE_FRAGMENT_SHADER = `
  uniform float uOpacity;
  varying vec3 vColor;

  void main() {
    gl_FragColor = vec4(vColor, uOpacity);
    #include <colorspace_fragment>
  }
`;

function createDesktopCoreWireframeGeometry(radius: number, detail: number): THREE.BufferGeometry {
  const rawGeo = new THREE.IcosahedronGeometry(radius, detail);
  const posAttr = rawGeo.getAttribute("position");
  const vertexMap = new Map<number, number>();
  const uniquePositions: number[] = [];
  const uniqueNormals: number[] = [];
  const triIndices = new Uint16Array(posAttr.count);

  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const y = posAttr.getY(i);
    const z = posAttr.getZ(i);
    const ix = Math.round(x * 1e4) + 32768;
    const iy = Math.round(y * 1e4) + 32768;
    const iz = Math.round(z * 1e4) + 32768;
    const key = (ix * 65536 + iy) * 65536 + iz;
    let idx = vertexMap.get(key);
    if (idx === undefined) {
      idx = uniquePositions.length / 3;
      vertexMap.set(key, idx);
      uniquePositions.push(x, y, z);
      const len = Math.hypot(x, y, z) || 1;
      uniqueNormals.push(x / len, y / len, z / len);
    }
    triIndices[i] = idx;
  }
  rawGeo.dispose();

  const edgeSet = new Set<number>();
  const lineIndices: number[] = [];
  const addEdge = (a: number, b: number) => {
    const lo = a < b ? a : b;
    const hi = a < b ? b : a;
    const edgeKey = (lo << 16) | hi;
    if (!edgeSet.has(edgeKey)) {
      edgeSet.add(edgeKey);
      lineIndices.push(lo, hi);
    }
  };

  for (let i = 0; i < triIndices.length; i += 3) {
    const a = triIndices[i];
    const b = triIndices[i + 1];
    const c = triIndices[i + 2];
    addEdge(a, b);
    addEdge(b, c);
    addEdge(c, a);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(uniquePositions, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(uniqueNormals, 3));
  geo.setIndex(lineIndices);
  return geo;
}

function canUseWebGL(): boolean {
  if (typeof window === "undefined") return false;
  // On desktop, avoid creating and discarding a throwaway WebGL context before WebGLRenderer init
  if (window.innerWidth >= 768) {
    return Boolean(window.WebGLRenderingContext);
  }
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")),
    );
  } catch {
    return false;
  }
}

const emptySubscribe = () => () => {};

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

/**
 * Restored original 3D WebGL wireframe + orbital rings + toroidal/fibonacci particle lattice
 * rendered behind the Hero typography, color-adapted to Warm Orange (#F07845), Soft Pink (#E85D86),
 * and Charcoal (#252525) on the Warm White (#F5F3EE) surface.
 */
export function HeroScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [renderFailed, setRenderFailed] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
  const webglReady = useSyncExternalStore(emptySubscribe, canUseWebGL, () => false);
  const fallback = !webglReady || reducedMotion || renderFailed;

  useEffect(() => {
    if (fallback) return;
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isMobile = width < 768;

    const scene = new THREE.Scene();
    if (!isMobile) {
      scene.background = new THREE.Color("#F5F3EE");
    }
    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.8);

    let renderer: THREE.WebGLRenderer;
    try {
      if (!isMobile) {
        // Three.js r187 forces alpha:true internally unless an explicit WebGL2 context is passed
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("webgl2", {
          alpha: false,
          antialias: false,
          depth: true,
          stencil: false,
          powerPreference: "high-performance",
        });
        if (!context) {
          setRenderFailed(true);
          return;
        }
        renderer = new THREE.WebGLRenderer({
          canvas,
          context,
          antialias: false,
          alpha: false,
          stencil: false,
          powerPreference: "high-performance",
        });
      } else {
        renderer = new THREE.WebGLRenderer({
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
        });
      }
    } catch {
      setRenderFailed(true);
      return;
    }

    const pixelRatio = Math.min(window.devicePixelRatio, 1.25);
    renderer.setPixelRatio(pixelRatio);
    if (!isMobile) {
      renderer.setClearColor("#F5F3EE", 1);
    }
    renderer.setSize(width, height);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // 1. Harmonic crystalline wireframe sculpture with formation intro
    // On desktop, deduplicate shared vertices & edges into LineSegments (6x fewer snoise verts, 2x fewer lines)
    const coreGeo = isMobile
      ? new THREE.IcosahedronGeometry(2.05, 9)
      : createDesktopCoreWireframeGeometry(2.05, 12);
    const uniforms = {
      uTime: { value: 0 },
      uMouseX: { value: 0 },
      uMouseY: { value: 0 },
      uFormation: { value: 0.15 },
      uPrimary: { value: new THREE.Color("#F07845") },
      uAccent: { value: new THREE.Color("#E85D86") },
      uAlpha: { value: isMobile ? 0.11 : 0.27 },
    };

    const coreMat = new THREE.ShaderMaterial({
      vertexShader: CORE_VERTEX_SHADER,
      fragmentShader: CORE_FRAGMENT_SHADER,
      uniforms,
      wireframe: isMobile,
      transparent: true,
    });
    const coreMesh: THREE.Object3D = isMobile
      ? new THREE.Mesh(coreGeo, coreMat)
      : new THREE.LineSegments(coreGeo, coreMat);
    scene.add(coreMesh);

    // 2. Dual orbital rings (Warm Orange + Charcoal hairline)
    const ring1Geo = new THREE.TorusGeometry(2.95, 0.012, 10, 96);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: "#F07845",
      transparent: true,
      opacity: 0.25,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = Math.PI * 0.18;
    scene.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(3.55, 0.01, 10, 96);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: "#252525",
      transparent: true,
      opacity: 0.14,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.y = -Math.PI * 0.24;
    scene.add(ring2);

    // 3. Device-aware interactive particle formation field
    // Desktop animates wave/formation/parallax in GPU vertex shader to avoid 780 Math.sin + VBO uploads/frame
    const particleCount = isMobile ? 360 : 780;
    const basePositions = new Float32Array(particleCount * 3);
    const positions = isMobile ? new Float32Array(particleCount * 3) : null;
    const particleIndices = isMobile ? null : new Float32Array(particleCount);
    const colors = new Float32Array(particleCount * 3);
    const orangeCol = new THREE.Color("#F07845");
    const pinkCol = new THREE.Color("#E85D86");
    const charcoalCol = new THREE.Color("#252525");

    for (let i = 0; i < particleCount; i++) {
      // Toroidal / fibonacci lattice hybrid shape
      const t = (i / particleCount) * Math.PI * 2;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      const theta = i * 2.399963229728653;
      const r = 2.6 + Math.sin(t * 6) * 0.55 + ((i * 7919) % 100) * 0.022;

      const bx = r * Math.sin(phi) * Math.cos(theta);
      const by = r * Math.sin(phi) * Math.sin(theta);
      const bz = r * Math.cos(phi);

      basePositions[i * 3] = bx;
      basePositions[i * 3 + 1] = by;
      basePositions[i * 3 + 2] = bz;

      if (positions) {
        positions[i * 3] = bx * 1.45;
        positions[i * 3 + 1] = by * 1.45;
        positions[i * 3 + 2] = bz * 1.45;
      }
      if (particleIndices) {
        particleIndices[i] = i;
      }

      const mixCol = i % 5 === 0 ? charcoalCol : i % 2 === 0 ? orangeCol : pinkCol;
      colors[i * 3] = mixCol.r;
      colors[i * 3 + 1] = mixCol.g;
      colors[i * 3 + 2] = mixCol.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    const particleUniforms = isMobile
      ? null
      : {
          uTime: { value: 0 },
          uSpread: { value: 0.45 },
          uMouseX: { value: 0 },
          uMouseY: { value: 0 },
          uPointScale: { value: 0.038 * pixelRatio * height * 0.5 },
          uOpacity: { value: 0.66 },
        };

    let particleMat: THREE.Material;
    if (isMobile && positions) {
      particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
      particleMat = new THREE.PointsMaterial({
        size: 0.04,
        vertexColors: true,
        transparent: true,
        opacity: 0.54,
      });
    } else {
      particleGeo.setAttribute("position", new THREE.BufferAttribute(basePositions, 3));
      particleGeo.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
      particleGeo.setAttribute(
        "aIndex",
        new THREE.BufferAttribute(particleIndices as Float32Array, 1),
      );
      particleMat = new THREE.ShaderMaterial({
        vertexShader: PARTICLE_VERTEX_SHADER,
        fragmentShader: PARTICLE_FRAGMENT_SHADER,
        uniforms: particleUniforms!,
        transparent: true,
        depthWrite: false,
      });
    }
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    let targetMouseX = 0;
    let targetMouseY = 0;
    let viewWidth = window.innerWidth || width;
    let viewHeight = window.innerHeight || height;
    let isVisible = true;
    let frameId = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (!isVisible || document.hidden) return;
      targetMouseX = (e.clientX / viewWidth - 0.5) * 2;
      targetMouseY = -(e.clientY / viewHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      viewWidth = window.innerWidth || container.clientWidth;
      viewHeight = window.innerHeight || container.clientHeight;
      const w = container.clientWidth || viewWidth;
      const h = container.clientHeight || viewHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (particleUniforms) {
        particleUniforms.uPointScale.value = 0.038 * pixelRatio * h * 0.5;
      }
    };
    window.addEventListener("resize", onResize);

    const timer = new THREE.Timer();
    timer.connect(document);

    const animate = (timestamp?: number) => {
      if (!isVisible || document.hidden) {
        frameId = 0;
        return;
      }
      frameId = window.requestAnimationFrame(animate);
      timer.update(timestamp);
      const elapsed = timer.getElapsed();

      uniforms.uTime.value = elapsed;
      uniforms.uFormation.value += (1 - uniforms.uFormation.value) * 0.055;
      uniforms.uMouseX.value += (targetMouseX - uniforms.uMouseX.value) * 0.05;
      uniforms.uMouseY.value += (targetMouseY - uniforms.uMouseY.value) * 0.05;

      const mx = uniforms.uMouseX.value * 0.35;
      const my = uniforms.uMouseY.value * 0.35;

      if (particleUniforms) {
        particleUniforms.uTime.value = elapsed;
        particleUniforms.uSpread.value *= 0.95;
        particleUniforms.uMouseX.value += (mx - particleUniforms.uMouseX.value) * 0.05;
        particleUniforms.uMouseY.value += (my - particleUniforms.uMouseY.value) * 0.05;
      } else {
        // Mobile: original CPU particle convergence + wave breathe
        const posAttr = particleGeo.getAttribute("position") as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        const waveAmp = 0.06;

        for (let i = 0; i < particleCount; i++) {
          const ix = i * 3;
          const wave = Math.sin(elapsed * 0.9 + i * 0.08) * waveAmp;
          const tx = basePositions[ix] * (1 + wave) + mx;
          const ty = basePositions[ix + 1] * (1 + wave) + my;
          const tz = basePositions[ix + 2] * (1 + wave);

          arr[ix] += (tx - arr[ix]) * 0.05;
          arr[ix + 1] += (ty - arr[ix + 1]) * 0.05;
          arr[ix + 2] += (tz - arr[ix + 2]) * 0.05;
        }
        posAttr.needsUpdate = true;
      }

      coreMesh.rotation.y = elapsed * 0.14 + uniforms.uMouseX.value * 0.3;
      coreMesh.rotation.x = elapsed * 0.08 + uniforms.uMouseY.value * 0.22;
      ring1.rotation.z = elapsed * 0.11;
      ring2.rotation.z = -elapsed * 0.08;
      particles.rotation.y = -elapsed * 0.045 + uniforms.uMouseX.value * 0.12;
      particles.rotation.x = uniforms.uMouseY.value * 0.08;

      renderer.render(scene, camera);
    };

    // Pause WebGL render loop automatically when Hero scrolls out of viewport
    const observer = new IntersectionObserver(
      (entries) => {
        const nextVisible = Boolean(entries[0]?.isIntersecting);
        isVisible = nextVisible;
        if (isVisible && frameId === 0) {
          timer.reset();
          animate();
        }
      },
      { threshold: 0.02 },
    );
    observer.observe(container);

    const onVisibilityChange = () => {
      if (!document.hidden && isVisible && frameId === 0) {
        timer.reset();
        animate();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    animate();

    return () => {
      isVisible = false;
      if (frameId) window.cancelAnimationFrame(frameId);
      timer.dispose();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      coreGeo.dispose();
      coreMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [fallback]);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <div className="relative h-[400px] w-[400px] rounded-full border border-[#F07845]/25 bg-[radial-gradient(circle,rgba(240,120,69,0.12)_0%,rgba(232,93,134,0.08)_45%,transparent_72%)] sm:h-[540px] sm:w-[540px]">
          <div className="absolute inset-12 rounded-full border border-[#E85D86]/25" />
          <div className="absolute inset-24 rounded-full border border-[#252525]/15" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-hero-particle-scene
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full md:[contain:strict]"
    />
  );
}
