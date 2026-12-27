import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const SATIN_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vElevation;
  varying float vCurvature;

  // 3D Simplex Noise (Ashima Arts / Stefan Gustavson)
  vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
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

    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));

    float n_ = 1.0 / 7.0;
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

    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  // Evaluate large-scale, continuously morphing diagonal 3D satin surface height
  float evalSatinHeight(vec2 xy, float t) {
    // Rotate plane coordinates ~34 deg for grand diagonal sweeping folds
    float c = 0.829;
    float s = 0.559;
    vec2 diag = vec2(xy.x * c - xy.y * s, xy.x * s + xy.y * c);

    // Subtle organic domain warp traveling slowly diagonally
    float warp1 = snoise(vec3(diag.x * 0.14 - t * 0.11, diag.y * 0.16 + t * 0.06, t * 0.075));
    float warp2 = snoise(vec3(diag.x * 0.09 + 3.1, diag.y * 0.11 - t * 0.08, t * 0.06 + 1.7));

    // Monumental sweeping satin folds (broad ridges & deep smooth valleys)
    float majorFold = sin(diag.y * 0.62 + warp1 * 1.65 + diag.x * 0.14 - t * 0.2) * 1.18;

    // Large secondary sculptural bend so the entire cloth breathes and morphs continuously
    float broadBend = snoise(vec3(diag.x * 0.17 - t * 0.09, diag.y * 0.22 + warp2 * 0.85, t * 0.09 + 5.2)) * 0.92;

    // Gentle counter-sweep for deep 3D perspective depth
    float counterSweep = cos(diag.x * 0.24 - diag.y * 0.18 + warp2 * 1.1 - t * 0.14) * 0.42;

    // Very subtle cursor breathing tilt
    float mouseWave = (xy.x * uMouse.x + xy.y * uMouse.y) * 0.06;

    return majorFold + broadBend + counterSweep + mouseWave;
  }

  void main() {
    vec3 pos = position;
    float eps = 0.09;

    float hC = evalSatinHeight(pos.xy, uTime);
    float hX = evalSatinHeight(pos.xy + vec2(eps, 0.0), uTime);
    float hY = evalSatinHeight(pos.xy + vec2(0.0, eps), uTime);
    float hXm = evalSatinHeight(pos.xy - vec2(eps, 0.0), uTime);
    float hYm = evalSatinHeight(pos.xy - vec2(0.0, eps), uTime);

    pos.z += hC;

    vec3 tangentX = normalize(vec3(eps, 0.0, hX - hC));
    vec3 tangentY = normalize(vec3(0.0, eps, hY - hC));
    vec3 displacedNormal = normalize(cross(tangentX, tangentY));

    // Estimate ridge curvature for illuminated edge highlights
    float laplacian = (hX + hXm + hY + hYm - 4.0 * hC);
    vCurvature = clamp(-laplacian * 2.4, -1.0, 1.0);

    vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPosition.xyz;
    vNormal = normalize(mat3(modelMatrix) * displacedNormal);
    vElevation = hC;

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const SATIN_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform vec3 uCameraPos;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vElevation;
  varying float vCurvature;

  void main() {
    // CreativeHub Brand Palette
    vec3 forestGreen  = vec3(0.024, 0.306, 0.231); // #064E3B
    vec3 emeraldGreen = vec3(0.000, 0.659, 0.471); // #00A878
    vec3 softMint     = vec3(0.725, 0.961, 0.863); // #B9F5DC
    vec3 pureWhite    = vec3(1.000, 1.000, 1.000); // #FFFFFF

    vec3 N = normalize(vNormal);
    vec3 V = normalize(uCameraPos - vWorldPos);
    if (dot(N, V) < 0.0) N = -N;

    // Cinematic studio 3-point lighting for glossy satin folds & natural valley shadows
    vec3 keyLight  = normalize(vec3(0.42, 0.76, 0.58));
    vec3 fillLight = normalize(vec3(-0.72, 0.24, 0.65));
    vec3 rimLight  = normalize(vec3(0.18, -0.58, 0.78));

    // Wrapped diffuse for soft, silky fabric shading
    float diffKey  = clamp((dot(N, keyLight) + 0.32) / 1.32, 0.0, 1.0);
    float diffFill = clamp((dot(N, fillLight) + 0.4) / 1.4, 0.0, 1.0);

    // Dual-lobe satin specular reflection (broad silk sheen + crisp glossy highlight)
    vec3 H1 = normalize(keyLight + V);
    vec3 H2 = normalize(fillLight + V);
    vec3 H3 = normalize(rimLight + V);

    float satinBroad = pow(max(dot(N, H1), 0.0), 10.0);
    float satinCrisp = pow(max(dot(N, H1), 0.0), 42.0);
    float fillSheen  = pow(max(dot(N, H2), 0.0), 14.0);
    float rimSpec    = pow(max(dot(N, H3), 0.0), 18.0);

    // Fresnel illuminated edges along grazing fold curves
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.6);

    // Smooth normalized height from deep valley (0) to raised crest (1)
    float hNorm = smoothstep(-1.75, 1.85, vElevation);

    // Natural valley shadow occlusion
    float valleyAO = mix(0.68, 1.0, smoothstep(0.0, 0.55, hNorm));

    // Base satin color transition: Deep Forest (#064E3B) -> Emerald (#00A878) -> Soft Mint (#B9F5DC) -> White (#FFFFFF)
    vec3 baseColor = mix(forestGreen, emeraldGreen, smoothstep(0.04, 0.44, hNorm));
    baseColor = mix(baseColor, softMint, smoothstep(0.38, 0.80, hNorm));
    baseColor = mix(baseColor, pureWhite, smoothstep(0.74, 1.0, hNorm) * 0.85);

    // Apply soft studio lighting & natural shadows in deep recessed folds
    vec3 shaded = baseColor * (0.64 + 0.38 * diffKey + 0.16 * diffFill) * valleyAO;

    // Add silky mint-to-white glossy reflections across raised curved bends
    shaded = mix(shaded, softMint, clamp(satinBroad * 0.42 + fillSheen * 0.25, 0.0, 0.72));
    shaded = mix(shaded, pureWhite, clamp(satinCrisp * 0.82 + fresnel * 0.48 + rimSpec * 0.22, 0.0, 0.92));

    // Subtle ridge-edge illumination
    float ridgeLight = smoothstep(0.0, 0.8, vCurvature) * 0.24;
    shaded = mix(shaded, pureWhite, ridgeLight);

    // Gently brighten overall tone so the hero remains airy, luxurious & high-contrast for dark-green typography
    vec3 finalColor = mix(shaded, pureWhite, 0.22);

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

/**
 * Full-screen Three.js 3D Continuous Flowing Satin Surface Background (Hero Only).
 * Single large high-resolution deforming mesh with 3D Simplex Noise displacement
 * and realistic glossy satin shader lighting in CreativeHub's emerald, forest, mint & white palette.
 */
export function HeroLightWaves() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.domElement.className = 'hero__lightwaves-canvas';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 40);
    camera.position.set(0, -0.35, 6.4);
    camera.lookAt(0, 0, 0);

    // Single enormous continuous 3D satin surface filling the entire hero viewport
    const isMobile = window.innerWidth < 640;
    const segX = isMobile ? 96 : 160;
    const segY = isMobile ? 64 : 110;
    const geometry = new THREE.PlaneGeometry(18, 12, segX, segY);

    const uniforms = {
      uTime: { value: 2.8 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uCameraPos: { value: camera.position.clone() },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: SATIN_VERTEX_SHADER,
      fragmentShader: SATIN_FRAGMENT_SHADER,
      uniforms,
      side: THREE.DoubleSide,
    });

    const satinMesh = new THREE.Mesh(geometry, material);
    // Subtle 3D perspective angle so folds have deep sculptural depth
    satinMesh.rotation.x = -0.22;
    satinMesh.rotation.z = -0.06;
    scene.add(satinMesh);

    let rafId = null;
    let isVisible = true;
    let lastTime = performance.now();
    const mouseTarget = { x: 0, y: 0 };

    const handleResize = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };

    const tick = (now) => {
      if (!isVisible || document.hidden) {
        rafId = null;
        return;
      }
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      // Cinematic slow-motion morphing flow
      uniforms.uTime.value += dt * 0.85;

      // Smooth subtle camera/surface parallax
      uniforms.uMouse.value.x += (mouseTarget.x - uniforms.uMouse.value.x) * 0.04;
      uniforms.uMouse.value.y += (mouseTarget.y - uniforms.uMouse.value.y) * 0.04;

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReducedMotion || rafId !== null || !isVisible || document.hidden) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const handleMouseMove = (e) => {
      if (prefersReducedMotion || coarsePointer) return;
      mouseTarget.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseTarget.y = (0.5 - e.clientY / window.innerHeight) * 2;
    };

    const handleVisibility = () => {
      if (!document.hidden && isVisible) startLoop();
    };

    handleResize();
    renderer.render(scene, camera);
    startLoop();

    let observer;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
          if (isVisible) startLoop();
        },
        { threshold: 0.01 }
      );
      observer.observe(container);
    }

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (observer) observer.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('visibilitychange', handleVisibility);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="hero__lightwaves" aria-hidden="true">
      <div ref={containerRef} className="hero__lightwaves-stage" />
      <div className="hero__lightwaves-vignette" />
    </div>
  );
}
