// THREE.JS FLOATING 3D OBJECT — scroll-driven rotation & depth
import * as THREE from "three";

let renderer: THREE.WebGLRenderer | null = null;
let scene: THREE.Scene | null = null;
let camera: THREE.PerspectiveCamera | null = null;
let mesh: THREE.Mesh | null = null;
let animFrameId: number | null = null;
let scrollY = 0;

export function initThreeScene(canvas: HTMLCanvasElement) {
  if (renderer) destroyThreeScene();

  // SCENE
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
  camera.position.z = 4;

  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch {
    scene = null;
    return () => {};
  }
  if (!renderer) return () => {};
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  renderer.setClearColor(0x000000, 0);

  // ABSTRACT GEOMETRIC OBJECT — icosahedron for luxury feel
  const geo = new THREE.IcosahedronGeometry(1.2, 1);
  const mat = new THREE.MeshPhongMaterial({
    color: 0xc8102e,
    wireframe: false,
    shininess: 120,
    transparent: true,
    opacity: 0.18,
  });
  mesh = new THREE.Mesh(geo, mat);
  scene.add(mesh);

  // Wireframe overlay
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0xb8963e,
    wireframe: true,
    transparent: true,
    opacity: 0.28,
  });
  const wireMesh = new THREE.Mesh(geo, wireMat);
  scene.add(wireMesh);

  // LIGHTING
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);

  const pointLight = new THREE.PointLight(0xc8102e, 3, 10);
  pointLight.position.set(3, 3, 3);
  scene.add(pointLight);

  const pointLight2 = new THREE.PointLight(0xb8963e, 2, 10);
  pointLight2.position.set(-3, -2, 2);
  scene.add(pointLight2);

  // SCROLL TRACKING
  function onScroll() {
    scrollY = window.scrollY;
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  // RESIZE
  function onResize() {
    if (!renderer || !camera || !canvas) return;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener("resize", onResize);

  // ANIMATE
  let time = 0;

  function animate() {
    animFrameId = requestAnimationFrame(animate);
    if (!scene || !camera || !renderer || !mesh) return;

    time += 0.008;
    const scrollFactor = scrollY * 0.001;

    // ROTATION tied to scroll
    mesh.rotation.x = time * 0.4 + scrollFactor * 1.2;
    mesh.rotation.y = time * 0.6 + scrollFactor * 0.8;

    // POSITION SHIFT with scroll
    mesh.position.y = Math.sin(time * 0.5) * 0.15 - scrollFactor * 0.3;
    mesh.position.x = Math.cos(time * 0.3) * 0.08;

    // Depth movement
    camera.position.z = 4 + Math.sin(time * 0.2) * 0.2 - scrollFactor * 0.15;

    renderer.render(scene, camera);
  }

  animate();

  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onResize);
    destroyThreeScene();
  };
}

export function destroyThreeScene() {
  if (animFrameId) cancelAnimationFrame(animFrameId);
  animFrameId = null;
  renderer?.dispose();
  renderer = null;
  scene = null;
  camera = null;
  mesh = null;
}
