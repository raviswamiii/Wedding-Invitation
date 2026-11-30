"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

type RingBoxOpeningProps = { onComplete?: () => void };
const OPEN_DURATION = 1650;

function roundedRectangle(path: THREE.Path, width: number, height: number, radius: number, clockwise = false) {
  const x = width / 2;
  const y = height / 2;
  if (!clockwise) {
    path.moveTo(-x + radius, -y);
    path.lineTo(x - radius, -y);
    path.absarc(x - radius, -y + radius, radius, -Math.PI / 2, 0, false);
    path.lineTo(x, y - radius);
    path.absarc(x - radius, y - radius, radius, 0, Math.PI / 2, false);
    path.lineTo(-x + radius, y);
    path.absarc(-x + radius, y - radius, radius, Math.PI / 2, Math.PI, false);
    path.lineTo(-x, -y + radius);
    path.absarc(-x + radius, -y + radius, radius, Math.PI, Math.PI * 1.5, false);
  } else {
    path.moveTo(-x + radius, -y);
    path.lineTo(-x, -y + radius);
    path.absarc(-x + radius, -y + radius, radius, -Math.PI / 2, -Math.PI, true);
    path.lineTo(-x, y - radius);
    path.absarc(-x + radius, y - radius, radius, Math.PI, Math.PI / 2, true);
    path.lineTo(x - radius, y);
    path.absarc(x - radius, y - radius, radius, Math.PI / 2, 0, true);
    path.lineTo(x, -y + radius);
    path.absarc(x - radius, -y + radius, radius, 0, -Math.PI / 2, true);
  }
  path.closePath();
}

function makePaddedFrame() {
  const shape = new THREE.Shape();
  roundedRectangle(shape, 3.9, 2.75, 0.48);
  const cavity = new THREE.Path();
  roundedRectangle(cavity, 3.12, 1.86, 0.28, true);
  shape.holes.push(cavity);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.9,
    bevelEnabled: true,
    bevelSegments: 8,
    steps: 1,
    bevelSize: 0.1,
    bevelThickness: 0.1,
    curveSegments: 12,
  });
  geometry.translate(0, 0, -0.48);
  geometry.computeVertexNormals();
  return geometry;
}

export function RingBoxOpening({ onComplete }: RingBoxOpeningProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const lidRef = useRef<THREE.Group | null>(null);
  const [isOpening, setIsOpening] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-4, 4, 4, -4, 0.1, 80);
    camera.position.set(0, 0, 18);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xffeadb, 0x35151a, 1.55));
    const key = new THREE.DirectionalLight(0xffead9, 2.25);
    key.position.set(-3.8, 5.5, 8);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -5;
    key.shadow.camera.right = 5;
    key.shadow.camera.top = 6;
    key.shadow.camera.bottom = -5;
    key.shadow.radius = 10;
    key.shadow.bias = -0.0002;
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xffcbb6, 0.78);
    fill.position.set(4, 0, 6);
    scene.add(fill);

    const loader = new THREE.TextureLoader();
    const velvet = loader.load("/images/velour-velvet-texture.jpg");
    velvet.colorSpace = THREE.SRGBColorSpace;
    velvet.wrapS = velvet.wrapT = THREE.RepeatWrapping;
    velvet.repeat.set(1.3, 1.3);
    velvet.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
    const deepVelvet = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#87303c"),
      map: velvet,
      bumpMap: velvet,
      bumpScale: 0.095,
      roughness: 0.985,
      metalness: 0,
      sheen: 0.24,
      sheenColor: new THREE.Color("#8a3a45"),
      sheenRoughness: 1,
    });
    const lining = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#541922"),
      map: velvet,
      bumpMap: velvet,
      bumpScale: 0.075,
      roughness: 1,
      sheen: 0.14,
      sheenColor: new THREE.Color("#66212b"),
      sheenRoughness: 1,
    });
    const cavityShadow = new THREE.MeshStandardMaterial({ color: "#18070a", roughness: 1 });

    const box = new THREE.Group();
    scene.add(box);

    const addRounded = (
      parent: THREE.Group,
      width: number,
      height: number,
      depth: number,
      radius: number,
      material: THREE.Material,
      x: number,
      y: number,
      z: number,
    ) => {
      const mesh = new THREE.Mesh(new RoundedBoxGeometry(width, height, depth, 8, radius), material);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    };

    // Continuous upholstered frame, recessed back lining and a thick padded floor.
    const frame = new THREE.Mesh(makePaddedFrame(), deepVelvet);
    frame.position.y = -1.05;
    frame.castShadow = true;
    frame.receiveShadow = true;
    box.add(frame);
    addRounded(box, 3.72, 2.55, 0.26, 0.4, lining, 0, -1.05, -0.6);
    addRounded(box, 3.08, 1.79, 0.12, 0.25, cavityShadow, 0, -0.98, -0.31);
    addRounded(box, 2.98, 0.36, 0.64, 0.16, lining, 0, -2.13, 0.12);

    const hinge = new THREE.Group();
    hinge.position.set(0, 0.28, 0.23);
    box.add(hinge);
    lidRef.current = hinge;
    addRounded(hinge, 3.9, 3.02, 0.62, 0.38, deepVelvet, 0, -1.52, 0);
    // A single softly padded inner lining, inset into the lid's upholstered rim.
    addRounded(hinge, 3.23, 2.35, 0.11, 0.29, lining, 0, -1.5, -0.35);
    const hingeRoll = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 3.4, 28), deepVelvet);
    hingeRoll.rotation.z = Math.PI / 2;
    hingeRoll.position.set(0, 0.08, -0.16);
    hingeRoll.castShadow = true;
    box.add(hingeRoll);

    // Broad shadow falloff keeps the product grounded without a hard cast outline.
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(6.3, 6.3),
      new THREE.ShadowMaterial({ color: "#24100d", opacity: 0.14 }),
    );
    shadow.position.set(0.24, -1.42, -1.45);
    shadow.receiveShadow = true;
    scene.add(shadow);

    let frameId = 0;
    const resize = () => {
      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);
      const aspect = width / height;
      const viewHeight = Math.max(6.15, 5.85 / aspect);
      camera.left = (-viewHeight * aspect) / 2;
      camera.right = (viewHeight * aspect) / 2;
      camera.top = viewHeight / 2;
      camera.bottom = -viewHeight / 2;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.render(scene, camera);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();
    const render = () => {
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(render);
    };
    frameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      renderer.dispose();
      velvet.dispose();
      deepVelvet.dispose();
      lining.dispose();
      cavityShadow.dispose();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) object.geometry.dispose();
      });
      renderer.domElement.remove();
      lidRef.current = null;
    };
  }, []);

  const openBox = () => {
    if (isOpening || isOpen) return;
    setIsOpening(true);
    const lid = lidRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reducedMotion ? 1 : OPEN_DURATION;
    const start = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      if (lid) lid.rotation.x = THREE.MathUtils.degToRad(151 * eased);
      if (progress < 1) requestAnimationFrame(animate);
      else {
        setIsOpening(false);
        setIsOpen(true);
        onComplete?.();
      }
    };
    requestAnimationFrame(animate);
  };

  return (
    <main className="ring-box-experience">
      <div className="ring-box-atmosphere" aria-hidden="true" />
      <div ref={hostRef} className="ring-box-canvas" aria-hidden="true" />
      <button
        className="ring-box-trigger"
        type="button"
        onClick={openBox}
        aria-label={isOpen ? "The empty velvet box is open" : "Open the empty velvet box"}
        aria-disabled={isOpening || isOpen}
      />
      <span className="sr-only" aria-live="polite">
        {isOpening ? "Opening the empty velvet box" : isOpen ? "The empty velvet box is open" : "A closed velvet box"}
      </span>
    </main>
  );
}
