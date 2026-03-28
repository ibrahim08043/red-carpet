// ── INTERIOR PAGE THREE.JS SCENE ─────────────────────────────
// Lightweight ambient 3D background for artist/tour/about pages.
// Falls back gracefully when WebGL is unavailable.
import { useEffect, useRef } from "react";

export default function Scene3D({ variant = "torus" }: { variant?: "torus" | "sphere" | "ring" }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cleanup = () => {};

    import("three").then((THREE) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let renderer: any = null;
      let animId = 0;
      let scrollY = 0;

      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      } catch {
        return;
      }

      const w = canvas.parentElement?.clientWidth ?? window.innerWidth;
      const h = canvas.parentElement?.clientHeight ?? 500;
      renderer.setSize(w, h, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, w / h, 0.1, 100);
      camera.position.z = 4.5;

      // GEOMETRY by variant
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let geo: any;
      if (variant === "torus") {
        geo = new THREE.TorusKnotGeometry(1.1, 0.32, 128, 32);
      } else if (variant === "ring") {
        geo = new THREE.TorusGeometry(1.4, 0.05, 20, 200);
      } else {
        geo = new THREE.IcosahedronGeometry(1.3, 3);
      }

      const mat = new THREE.MeshPhongMaterial({
        color: 0xc8102e,
        wireframe: variant === "ring",
        shininess: 90,
        transparent: true,
        opacity: variant === "ring" ? 0.35 : 0.15,
      });
      const mesh = new THREE.Mesh(geo, mat);
      scene.add(mesh);

      // Wire overlay
      const wireMat = new THREE.MeshBasicMaterial({
        color: 0xb8963e,
        wireframe: true,
        transparent: true,
        opacity: variant === "ring" ? 0.12 : 0.22,
      });
      scene.add(new THREE.Mesh(geo, wireMat));

      // Lights
      scene.add(new THREE.AmbientLight(0xffffff, 0.4));
      const p1 = new THREE.PointLight(0xc8102e, 4, 12);
      p1.position.set(3, 3, 3);
      scene.add(p1);
      const p2 = new THREE.PointLight(0xb8963e, 2.5, 10);
      p2.position.set(-3, -2, 2);
      scene.add(p2);

      const onScroll = () => { scrollY = window.scrollY; };
      window.addEventListener("scroll", onScroll, { passive: true });

      const onResize = () => {
        if (!renderer || !canvas) return;
        const nw = canvas.parentElement?.clientWidth ?? window.innerWidth;
        const nh = canvas.parentElement?.clientHeight ?? 500;
        renderer.setSize(nw, nh, false);
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
      };
      window.addEventListener("resize", onResize);

      let t = 0;
      function animate() {
        animId = requestAnimationFrame(animate);
        if (!renderer) return;
        t += 0.006;
        const sf = scrollY * 0.0008;

        mesh.rotation.x = t * 0.35 + sf;
        mesh.rotation.y = t * 0.55 + sf * 0.7;
        mesh.rotation.z = t * 0.18;

        mesh.position.y = Math.sin(t * 0.4) * 0.12;
        mesh.position.x = Math.cos(t * 0.25) * 0.08;

        camera.position.z = 4.5 - sf * 0.5;

        renderer.render(scene, camera);
      }
      animate();

      cleanup = () => {
        cancelAnimationFrame(animId);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        renderer?.dispose();
        geo.dispose();
        mat.dispose();
        wireMat.dispose();
      };
    }).catch(() => {});

    return () => cleanup();
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}
