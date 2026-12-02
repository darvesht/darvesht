import { useEffect, useRef, useState } from "react";
import type { BufferGeometry, NormalBufferAttributes } from "three";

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
      const tokens = ["--sculpture-teal", "--sculpture-coral", "--sculpture-blue", "--primary"];
      const materials = tokens.map(token => new T.MeshPhysicalMaterial({ color: color(token), metalness: 0.62, roughness: 0.23, clearcoat: 1, clearcoatRoughness: 0.12 }));
      const geometries: BufferGeometry<NormalBufferAttributes>[] = [];
      const add = (geometry: BufferGeometry<NormalBufferAttributes>, index: number, x = 0, y = 0, z = 0) => {
        geometries.push(geometry);
        const mesh = new T.Mesh(geometry, materials[index % materials.length]);
        mesh.position.set(x, y, z);
        group.add(mesh);
        return mesh;
      };
      if (kind === "skills") {
        for (let i = 0; i < 5; i++) {
          const tile = add(new T.BoxGeometry(1.9, 0.3, 1.5, 1, 1, 1), i, 0, (i - 2) * 0.48);
          tile.rotation.y = i * 0.23;
        }
        group.rotation.set(0.35, -0.45, -0.18);
      } else if (kind === "education") {
        for (let i = 0; i < 3; i++) {
          const prism = add(new T.CylinderGeometry(0.85, 0.85, 1.8, 3), i, (i - 1) * 0.8, (i - 1) * 0.25, (i - 1) * -0.3);
          prism.rotation.z = -0.4;
        }
        group.rotation.set(0.25, 0.5, 0.15);
      } else if (kind === "experience") {
        for (let i = 0; i < 8; i++) {
          const step = add(new T.TorusGeometry(0.8, 0.13, 14, 64, Math.PI * 1.55), i, 0, (i - 3.5) * 0.33);
          step.rotation.set(Math.PI / 2, 0, i * 0.5);
        }
        group.rotation.set(0.25, 0, -0.4);
      } else if (kind === "about") {
        const ring = add(new T.TorusGeometry(1.1, 0.3, 28, 100), 0, -0.5);
        ring.rotation.set(0.55, 0.25, 0);
        const other = add(new T.TorusGeometry(1.1, 0.3, 28, 100), 1, 0.5);
        other.rotation.set(-0.45, 1.05, 0);
        group.rotation.z = -0.2;
      } else if (kind === "contact") {
        add(new T.TorusKnotGeometry(0.95, 0.23, 160, 24, 2, 3), 1);
        const orbit = add(new T.TorusGeometry(1.65, 0.055, 12, 100), 0);
        orbit.rotation.set(0.9, 0.4, 0);
      } else {
        add(new T.TorusKnotGeometry(1.05, 0.32, 180, 32, 2, 3), 0);
        group.rotation.set(0.2, 0.2, -0.3);
      }
      const key = new T.DirectionalLight(color("--foreground"), 4);
      key.position.set(3, 4, 5);
      scene.add(key, new T.AmbientLight(color("--foreground"), 0.6));
      const rim = new T.DirectionalLight(color("--sculpture-coral"), 3);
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
        group.scale.setScalar(small ? 0.82 : 1);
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
          group.rotation.y = initial.y + Math.sin(elapsed * 0.2) * 0.4 + pointer.x * 0.35;
          group.rotation.x = initial.x + pointer.y * 0.15;
          group.position.y = Math.sin(elapsed * 0.75) * 0.09;
        }
        renderer.render(scene, camera);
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

  return <div ref={mount} className={`sculpture-stage ${className}`} role="img" aria-label={`Colorful three-dimensional ${kind === "skills" ? "stacked geometric forms" : "sculpture"}`}>{unavailable && <div className="sculpture-fallback" aria-hidden />}</div>;
}
