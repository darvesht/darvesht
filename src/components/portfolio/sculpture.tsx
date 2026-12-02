import { useEffect, useRef, useState } from "react";

export type SculptureKind = "home" | "about" | "skills" | "experience" | "education" | "contact";

export function Sculpture({ kind, className = "" }: { kind: SculptureKind; className?: string }) {
  const mount = useRef<HTMLDivElement>(null);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    let stopped = false;
    let release: (() => void) | undefined;
    async function setup() {
      const T = await import("three");
      const { RoomEnvironment } = await import("three/addons/environments/RoomEnvironment.js");
      if (stopped || !host) return;
      const css = getComputedStyle(host);
      const color = (token: string) => {
        const value = css.getPropertyValue(token).trim();
        const probe = document.createElement("canvas").getContext("2d");
        if (!probe) return new T.Color();
        probe.fillStyle = value;
        probe.fillRect(0, 0, 1, 1);
        const pixel = probe.getImageData(0, 0, 1, 1).data;
        return new T.Color().setRGB((pixel[0] ?? 0) / 255, (pixel[1] ?? 0) / 255, (pixel[2] ?? 0) / 255, T.SRGBColorSpace);
      };
      const renderer = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
      renderer.setClearColor(0, 0);
      renderer.toneMapping = T.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.25;
      host.appendChild(renderer.domElement);
      const scene = new T.Scene();
      const camera = new T.PerspectiveCamera(34, 1, 0.1, 100);
      camera.position.set(0, 0, 8.2);
      const pmrem = new T.PMREMGenerator(renderer);
      const room = new RoomEnvironment();
      const environment = pmrem.fromScene(room, 0.04);
      scene.environment = environment.texture;
      room.dispose();
      const group = new T.Group();
      scene.add(group);
      // Sculpted serif letterforms are bundled geometry, not a remote font.
      const d = new T.Shape();
      d.moveTo(0, 0);
      d.lineTo(0.85, 0);
      d.bezierCurveTo(2.25, 0, 2.25, 2.4, 0.85, 2.4);
      d.lineTo(0, 2.4);
      d.lineTo(0, 2.27);
      d.lineTo(0.23, 2.22);
      d.lineTo(0.23, 0.18);
      d.lineTo(0, 0.13);
      d.closePath();
      const counter = new T.Path();
      counter.moveTo(0.63, 0.2);
      counter.lineTo(0.63, 2.2);
      counter.lineTo(0.82, 2.2);
      counter.bezierCurveTo(1.8, 2.2, 1.8, 0.2, 0.82, 0.2);
      counter.closePath();
      d.holes.push(counter);

      const t = new T.Shape();
      t.moveTo(0, 2.4);
      t.lineTo(1.9, 2.4);
      t.lineTo(1.93, 1.92);
      t.lineTo(1.79, 1.92);
      t.lineTo(1.66, 2.17);
      t.lineTo(1.17, 2.17);
      t.lineTo(1.17, 0.2);
      t.lineTo(1.48, 0.13);
      t.lineTo(1.48, 0);
      t.lineTo(0.42, 0);
      t.lineTo(0.42, 0.13);
      t.lineTo(0.73, 0.2);
      t.lineTo(0.73, 2.17);
      t.lineTo(0.24, 2.17);
      t.lineTo(0.11, 1.92);
      t.lineTo(-0.03, 1.92);
      t.closePath();

      const extrusion = { depth: 0.38, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.025, bevelSegments: 3, curveSegments: 32, steps: 1 };
      const geometries = [new T.ExtrudeGeometry(d, extrusion), new T.ExtrudeGeometry(t, extrusion)];
      const ivory = new T.MeshPhysicalMaterial({ color: color("--foreground"), metalness: 0.68, roughness: 0.3, clearcoat: 0.4 });
      const champagne = new T.MeshPhysicalMaterial({ color: color("--primary"), metalness: 0.78, roughness: 0.28, clearcoat: 0.4 });
      const edge = new T.MeshPhysicalMaterial({ color: color("--monogram-edge"), metalness: 0.72, roughness: 0.32 });
      const materials = [ivory, champagne, edge];
      geometries.forEach((geometry, index) => {
        const letter = new T.Mesh(geometry, [index === 0 ? ivory : champagne, edge]);
        letter.position.set(index === 0 ? -2.1 : 0.23, -1.2, -0.19);
        group.add(letter);
      });
      group.rotation.set(-0.06, -0.24, 0);
      const key = new T.DirectionalLight(color("--foreground"), 4);
      key.position.set(3, 4, 5);
      scene.add(key, new T.AmbientLight(color("--foreground"), 0.6));
      const rim = new T.DirectionalLight(color("--primary"), 2);
      rim.position.set(-4, 0, 3);
      scene.add(rim);
      const pointer = { x: 0, y: 0 };
      const move = (event: PointerEvent) => { pointer.x = event.clientX / window.innerWidth - 0.5; pointer.y = event.clientY / window.innerHeight - 0.5; };
      window.addEventListener("pointermove", move, { passive: true });
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
      const resize = () => {
        const width = host.clientWidth;
        const height = host.clientHeight;
        if (!width || !height) return;
        renderer.setSize(width, height);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        const small = width < 768;
        group.position.x = small || kind === "home" ? 0 : 1.4 * camera.aspect;
        group.scale.setScalar(small ? 0.7 : 0.85);
        renderer.render(scene, camera);
      };
      const observer = new ResizeObserver(resize);
      observer.observe(host);
      resize();
      const initial = group.rotation.clone();
      let frame = 0;
      let first = 0;
      let last = 0;
      const render = (time: number) => {
        if (stopped) return;
        frame = requestAnimationFrame(render);
        if (time - last < 32) return;
        last = time;
        if (!first) first = time;
        const elapsed = (time - first) / 1000;
        if (!reduced.matches && !document.hidden) {
          group.rotation.y = initial.y + Math.sin(elapsed * 0.2) * 0.1 + pointer.x * 0.12;
          group.rotation.x = initial.x + pointer.y * 0.08;
          group.position.y = Math.sin(elapsed * 0.75) * 0.04;
        }
        renderer.render(scene, camera);
        host.dataset['sceneReady'] = "true";
      };
      frame = requestAnimationFrame(render);
      host.dataset['ready'] = "true";
      release = () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
        window.removeEventListener("pointermove", move);
        geometries.forEach(geometry => geometry.dispose());
        materials.forEach(material => material.dispose());
        environment.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    }
    setup().catch(() => { if (!stopped) setUnavailable(true); });
    return () => { stopped = true; release?.(); };
  }, [kind]);

  return <div ref={mount} className={`sculpture-stage ${className}`} role="img" aria-label="Three-dimensional D T monogram in ivory and champagne metal">{unavailable && <div className="sculpture-fallback" aria-hidden>D <span>T</span></div>}</div>;
}
