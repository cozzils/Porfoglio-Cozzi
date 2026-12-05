import { Scene, PerspectiveCamera, WebGLRenderer, Shape, ExtrudeGeometry, Mesh, MeshToonMaterial, MeshBasicMaterial, Group, DirectionalLight, AmbientLight, Color, BackSide } from 'three';

export function initScene(box: HTMLElement) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  box.appendChild(canvas);
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 15.5);

  // sagoma del cursore (y verso l'alto)
  const s = new Shape();
  const pts: [number, number][] = [[0, 0], [0, -4.4], [1.25, -3.3], [2.1, -5.5], [3.0, -5.1], [2.15, -3.0], [3.8, -3.0]];
  s.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach(p => s.lineTo(p[0], p[1])); s.closePath();
  const geo = new ExtrudeGeometry(s, { depth: 0.9, bevelEnabled: true, bevelSize: 0.16, bevelThickness: 0.16, bevelSegments: 3 });
  geo.center();
  const body = new Mesh(geo, new MeshToonMaterial({ color: new Color('#D6F25B') }));
  const edge = new Mesh(geo, new MeshBasicMaterial({ color: new Color('#101014'), side: BackSide }));
  edge.scale.setScalar(1.045);
  const group = new Group(); group.add(edge, body); group.rotation.z = 0.2; scene.add(group);
  const key = new DirectionalLight(0xffffff, 2.2); key.position.set(3, 4, 6); scene.add(key, new AmbientLight(0xffffff, 1.2));

  function resize() {
    const w = box.clientWidth, h = box.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  resize();
  new ResizeObserver(resize).observe(box);

  let tx = 0, ty = 0, rx = 0, ry = 0, visible = true, raf = 0, last = performance.now(), t = 0;
  window.addEventListener('pointermove', e => { tx = (e.clientX / innerWidth - 0.5) * 1.3; ty = (e.clientY / innerHeight - 0.5) * 0.9; }, { passive: true });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) loop(); }).observe(box);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && visible) loop(); });
  function loop() {
    cancelAnimationFrame(raf);
    if (!visible || document.hidden) return;
    const now = performance.now(); t += (now - last) / 1000; last = now;
    rx += (ty - rx) * 0.08; ry += (tx - ry) * 0.08;
    group.rotation.y = ry + Math.sin(t * 0.9) * 0.25;
    group.rotation.x = rx;
    group.position.y = Math.sin(t * 1.3) * 0.18;
    renderer.render(scene, camera);
    raf = requestAnimationFrame(loop);
  }
  last = performance.now();
  loop();
  box.classList.add('live');
}
