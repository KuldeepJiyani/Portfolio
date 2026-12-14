import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { heroSet } from './data.js';
import { drawCover } from './covers.js';

/*
  Freeland-style hero: project cards mapped on the inside of a slowly
  spinning cylinder. While the hero scrolls, the canvas stays pinned and
  every card is pulled into one shrinking stack in the centre.
  `progressRef.current` (0..1) is the scroll progress, set by the parent.
*/

const vert = /* glsl */ `
  varying vec2 vUv;
  varying float vDepth;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;
const frag = /* glsl */ `
  uniform sampler2D map;
  uniform float texAspect;
  uniform float cardAspect;
  uniform float opacity;
  uniform float fogNear;
  uniform float fogFar;
  varying vec2 vUv;
  varying float vDepth;
  float roundRect(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }
  void main() {
    // object-fit: cover
    vec2 uv = vUv;
    float r = cardAspect / texAspect;
    if (r < 1.0) uv.x = (uv.x - 0.5) * r + 0.5; else uv.y = (uv.y - 0.5) / r + 0.5;
    vec4 c = texture2D(map, uv);
    // rounded corners with soft edge
    vec2 p = (vUv - 0.5) * vec2(cardAspect, 1.0);
    float d = roundRect(p, vec2(cardAspect, 1.0) * 0.5, 0.045);
    float a = 1.0 - smoothstep(-0.004, 0.004, d);
    // depth fog into the background
    float fog = smoothstep(fogNear, fogFar, vDepth);
    vec3 col = mix(c.rgb, vec3(0.043), fog * 0.92);
    gl_FragColor = vec4(col, a * opacity);
    #include <colorspace_fragment>
  }
`;

const ease = (t) => 1 - Math.pow(1 - t, 3);
const easeIO = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function Hero3D({ progressRef }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      el.classList.add('nogl');
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(50, 1, 0.1, 60);
    const loader = new THREE.TextureLoader();

    // layout
    const ROWS = 4;
    const COLS = 14;
    const CW = 1.6, CH = 1.2; // landscape cards (our shots are 4:3)
    const GAP_Y = 0.32;
    let R = 7.2;

    const cards = [];
    const geo = new THREE.PlaneGeometry(CW, CH);
    const texCache = new Map();
    const getTex = (p) => {
      if (texCache.has(p.t)) return texCache.get(p.t);
      const ph = new THREE.CanvasTexture(drawCover(p, 512, 384));
      ph.colorSpace = THREE.SRGBColorSpace;
      const entry = { tex: ph, aspect: 4 / 3, users: [] };
      texCache.set(p.t, entry);
      if (p.img) {
        loader.load(p.img, (t) => {
          t.colorSpace = THREE.SRGBColorSpace;
          t.anisotropy = renderer.capabilities.getMaxAnisotropy();
          entry.tex = t;
          entry.aspect = t.image.width / t.image.height;
          entry.users.forEach((u) => { u.uniforms.map.value = t; u.uniforms.texAspect.value = entry.aspect; });
          ph.dispose();
        }, undefined, () => {
          // one retry so a hiccup doesn't leave a placeholder card in the hero
          setTimeout(() => loader.load(p.img + '?r=1', (t) => {
            t.colorSpace = THREE.SRGBColorSpace;
            entry.tex = t; entry.aspect = t.image.width / t.image.height;
            entry.users.forEach((u) => { u.uniforms.map.value = t; u.uniforms.texAspect.value = entry.aspect; });
          }), 800);
        });
      }
      return entry;
    };

    let k = 0;
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const p = heroSet[(k * 7 + row * 3) % heroSet.length];
        k++;
        const entry = getTex(p);
        const mat = new THREE.ShaderMaterial({
          vertexShader: vert,
          fragmentShader: frag,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          uniforms: {
            map: { value: entry.tex },
            texAspect: { value: entry.aspect },
            cardAspect: { value: CW / CH },
            opacity: { value: 0 },
            fogNear: { value: 4 },
            fogFar: { value: 15 },
          },
        });
        entry.users.push(mat);
        const m = new THREE.Mesh(geo, mat);
        const theta = (col + (row % 2) * 0.5) / COLS * Math.PI * 2;
        const y = (row - (ROWS - 1) / 2) * (CH + GAP_Y);
        // random target in the final stack so it reads as a pile, not one quad
        const jit = { x: (Math.random() - 0.5) * 0.5, y: (Math.random() - 0.5) * 0.4, r: (Math.random() - 0.5) * 0.25 };
        m.userData = { theta, y, jit, delay: 0.15 + Math.random() * 0.9, order: Math.random() };
        m.renderOrder = 0;
        scene.add(m);
        cards.push(m);
      }
    }

    const size = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      R = w < 700 ? 5.6 : 7.2;
      cam.fov = w < 700 ? 62 : 50;
      cam.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(size);
    ro.observe(el);
    size();

    const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e) => { ptr.tx = (e.clientX / innerWidth) * 2 - 1; ptr.ty = (e.clientY / innerHeight) * 2 - 1; };
    addEventListener('pointermove', onMove);

    let raf, visible = true, spin = 0, last = performance.now();
    let ps = 0; // smoothed scroll progress
    let spinSpeed = 0.07;
    const t0 = performance.now();
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);

    const v = new THREE.Vector3();
    const stackPos = new THREE.Vector3();
    const camQ = new THREE.Quaternion();
    const cylQ = new THREE.Quaternion();
    const up = new THREE.Vector3(0, 1, 0);

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      if (!visible) { last = now; return; }
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = (now - t0) / 1000;
      // ease toward the real scroll position instead of jumping to it:
      // this is what makes the motion feel weighted and smooth
      const target = progressRef?.current ?? 0;
      ps += (target - ps) * (1 - Math.exp(-dt * (reduce ? 30 : 3.2)));
      if (Math.abs(target - ps) < 0.0004) ps = target;
      const p = ps;
      const conv = easeIO(Math.min(p / 0.8, 1));

      const pd = 1 - Math.exp(-dt * 2.2);
      ptr.x += (ptr.tx - ptr.x) * pd;
      ptr.y += (ptr.ty - ptr.y) * pd;
      // spin slows down as cards converge
      spinSpeed += ((0.07 * (1 - conv * 0.85)) - spinSpeed) * (1 - Math.exp(-dt * 2));
      if (!reduce) spin += dt * spinSpeed;

      // camera sits inside the cylinder, slightly off-centre, looking across it
      cam.position.set(ptr.x * 0.35, -ptr.y * 0.25, R * 0.42);
      cam.lookAt(ptr.x * 0.8, -ptr.y * 0.4, -R);
      camQ.copy(cam.quaternion);

      // where the stack ends up: in front of the camera, a little low
      stackPos.set(0, -0.1, -5.2).applyQuaternion(camQ).add(cam.position);

      cards.forEach((m) => {
        const { theta, y, jit, delay, order } = m.userData;
        const intro = reduce ? 1 : ease(Math.min(Math.max((t - delay) / 1.3, 0), 1));
        const a = theta + spin;
        // cylinder position (cards face the axis)
        const cx = Math.sin(a) * R;
        const cz = -Math.cos(a) * R;
        const cy = y * (0.85 + 0.15 * intro);
        // intro: cards slide in from further out
        const push = 1 + (1 - intro) * 0.35;
        v.set(cx * push, cy, cz * push);
        cylQ.setFromAxisAngle(up, -a);

        // converge: each card heads to the stack with a slight stagger
        const c = Math.min(Math.max((conv - order * 0.18) / 0.82, 0), 1);
        const ce = c * c * (3 - 2 * c); // smoothstep
        const sx = stackPos.x + jit.x * (1 - ce * 0.7);
        const sy = stackPos.y + jit.y * (1 - ce * 0.7);
        m.position.set(
          v.x + (sx - v.x) * ce,
          v.y + (sy - v.y) * ce,
          v.z + (stackPos.z - v.z) * ce + order * 0.01 * ce,
        );
        m.quaternion.copy(cylQ).slerp(camQ, ce);
        if (ce > 0) m.rotateZ(jit.r * ce * (1 - ce) * 2);
        const s = 1 - ce * 0.2;
        m.scale.set(s, s, 1);

        // in the stack only the top few stay visible
        const top = order > 0.85 ? 1 : 1 - ce;
        m.material.uniforms.opacity.value = intro * Math.max(top, 0) * (1 - Math.max(p - 0.92, 0) * 8);
        // fog fades as the card approaches the camera
        m.material.uniforms.fogFar.value = 15 + ce * 30;
        m.renderOrder = Math.round(ce * 100 + order * 10);
      });

      renderer.render(scene, cam);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      removeEventListener('pointermove', onMove);
      cards.forEach((m) => m.material.dispose());
      texCache.forEach((e) => e.tex.dispose());
      geo.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="gl" ref={ref} aria-hidden="true" />;
}
