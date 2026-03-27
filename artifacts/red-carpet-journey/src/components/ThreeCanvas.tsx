// THREE.JS 3D FLOATING OBJECT — scroll-driven
import { useEffect, useRef } from "react";
import { initThreeScene, destroyThreeScene } from "@/lib/threeScene";

export default function ThreeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const cleanup = initThreeScene(canvas);
    return () => {
      cleanup?.();
    };
  }, []);

  return (
    <div className="three-canvas-wrap">
      <canvas ref={canvasRef} />
    </div>
  );
}
