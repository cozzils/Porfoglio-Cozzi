import { Scene, PerspectiveCamera, WebGLRenderer, BufferGeometry, Float32BufferAttribute, Points, PointsMaterial, LineSegments, LineBasicMaterial, Group, Color } from 'three';

export function initScene(box: HTMLElement) {
  const canvas = document.createElement('canvas');
  box.appendChild(canvas);
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  const scene = new Scene();
  const camera = new PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.z = 7;

  // nodi su una sfera (distribuzione di Fibonacci) collegati ai vicini = "processo automatizzato"
  const N = 54, R = 2.4, pts: number[][] = [];
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), t = i * 2.399963;
    pts.push([Math.cos(t) * r * R, y * R, Math.sin(t) * r * R]);
  }
  const pos = new Float32BufferAttribute(pts.flat(), 3);
  const pg = new BufferGeometry(); pg.setAttribute('position', pos);
  const dots = new Points(pg, new PointsMaterial({ color: new Color('#b7a2ff'), size: 0.09, sizeAttenuation: true }));

  const lines: number[] = [];
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1], pts[i][2] - pts[j][2]);
    if (d < 1.15) lines.push(...pts[i], ...pts[j]);
  }
  const lg = new BufferGeometry(); lg.setAttribute('position', new Float32BufferAttribute(lines, 3));
  const mesh = new LineSegments(lg, new LineBasicMaterial({ color: new Color('#6c49f2'), transparent: true, opacity: 0.55 }));

  const group = new Group(); group.add(dots, mesh); scene.add(group);

  function resize() {
    const w = box.clientWidth, h = box.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  resize();
  new ResizeObserver(resize).observe(box);

  let mx = 0, my = 0, visible = true, raf = 0;
  window.addEventListener('pointermove', e => { mx = (e.clientX / innerWidth - 0.5); my = (e.clientY / innerHeight - 0.5); }, { passive: true });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) loop(); }).observe(box);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && visible) loop(); });

  const clock = { t: 0, last: performance.now() };
  function loop() {
    cancelAnimationFrame(raf);
    if (!visible || document.hidden) return;
    const now = performance.now(); clock.t += (now - clock.last) / 1000; clock.last = now;
    group.rotation.y = clock.t * 0.15 + mx * 0.6;
    group.rotation.x = Math.sin(clock.t * 0.2) * 0.15 + my * 0.4;
    renderer.render(scene, camera);
    raf = requestAnimationFrame(loop);
  }
  clock.last = performance.now();
  loop();
  box.classList.add('live');
}
