"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
} from "@react-three/rapier";
import { NAME, LANYARD } from "../lib/data";

const CARD_W = 1.6;
const CARD_H = 2.25;
const SEGMENTS = 32;
const STRAP_HALF_WIDTH = 0.09;

/* ---------- Tekstur (digambar dengan canvas, tanpa file model/gambar bawaan) ---------- */
const FONT = "ui-sans-serif, system-ui, sans-serif";

function makeTexture(
  w: number,
  h: number,
  draw: (c: CanvasRenderingContext2D) => void,
) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext("2d")!);
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function fit(
  c: CanvasRenderingContext2D,
  text: string,
  maxW: number,
  size: number,
) {
  let s = size;
  do {
    c.font = `700 ${s}px ${FONT}`;
    s -= 4;
  } while (c.measureText(text).width > maxW && s > 24);
}

function roundRect(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

// Sisi depan kartu: header, bingkai foto, nama, jabatan. Foto (jika ada) mengisi bingkai dengan crop "cover".
const frontTexture = (photo: HTMLImageElement | null) =>
  makeTexture(1024, 1456, (c) => {
    c.fillStyle = "#F1EDE4";
    c.fillRect(0, 0, 1024, 1456);
    c.fillStyle = "#102A43";
    c.fillRect(0, 0, 1024, 290);
    c.textBaseline = "alphabetic";
    c.textAlign = "left";
    c.fillStyle = "#F59E0B";
    c.font = `700 40px ${FONT}`;
    c.fillText("FULL STACK  •  WEB", 76, 100);
    c.fillStyle = "#FDFBF7";
    fit(c, "DEVELOPER", 880, 150);
    c.fillText("DEVELOPER", 72, 235);

    // bingkai foto
    const [px, py, pw, ph] = [72, 330, 880, 740];
    c.save();
    roundRect(c, px, py, pw, ph, 36);
    c.clip();
    c.fillStyle = "#E0D8C8";
    c.fillRect(px, py, pw, ph);
    if (photo) {
      const scale = Math.max(pw / photo.width, ph / photo.height);
      const dw = photo.width * scale;
      const dh = photo.height * scale;
      const FOCUS_Y = 0.25; // 0 = rata atas, 0.5 = tengah; kecil agar wajah tidak terpotong
      c.drawImage(photo, px + (pw - dw) / 2, py + (ph - dh) * FOCUS_Y, dw, dh);
    } else {
      c.fillStyle = "#102A43";
      c.font = `800 340px ${FONT}`;
      c.textAlign = "center";
      c.fillText(NAME.charAt(0).toUpperCase(), 512, 820);
    }
    c.restore();

    c.textAlign = "left";
    c.fillStyle = "#102A43";
    fit(c, NAME, 880, 104);
    c.fillText(NAME, 72, 1180);
    c.fillStyle = "#486581";
    c.font = `500 46px ${FONT}`;
    c.fillText("Full Stack Web Developer", 72, 1250);
    c.fillStyle = "#B45309";
    c.fillRect(72, 1298, 160, 12);
    c.fillStyle = "#102A43";
    c.font = `700 44px ${FONT}`;
    c.fillText("PORTFOLIO", 72, 1390);
  });

const backTexture = () =>
  makeTexture(1024, 1456, (c) => {
    c.fillStyle = "#102A43";
    c.fillRect(0, 0, 1024, 1456);
    c.textAlign = "center";
    c.fillStyle = "#F59E0B";
    c.font = `800 300px ${FONT}`;
    c.fillText(NAME.charAt(0).toUpperCase(), 512, 780);
    c.fillStyle = "#FDFBF7";
    fit(c, `<${NAME} />`, 800, 84);
    c.fillText(`<${NAME} />`, 512, 940);
    c.fillStyle = "#A5B8CC";
    c.font = `600 40px ${FONT}`;
    c.fillText("PORTFOLIO", 512, 1020);
  });

const strapTexture = () =>
  makeTexture(2048, 128, (c) => {
    c.fillStyle = "#102A43";
    c.fillRect(0, 0, 2048, 128);
    c.fillStyle = "#F59E0B";
    c.fillRect(0, 0, 2048, 8);
    c.fillRect(0, 120, 2048, 8);
    c.fillStyle = "#FDFBF7";
    c.textBaseline = "middle";
    c.font = `700 56px ${FONT}`;
    const unit = `${NAME.toUpperCase()}   •   `;
    const step = c.measureText(unit).width;
    for (let x = 20; x < 2048; x += step) c.fillText(unit, x, 66);
  });

function useTextures() {
  const [front, setFront] = useState<THREE.Texture | null>(null);
  const [back, setBack] = useState<THREE.Texture | null>(null);
  const [strap, setStrap] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let cancelled = false;
    const owned: THREE.Texture[] = [];
    const keep = (t: THREE.Texture) => (owned.push(t), t);

    setBack(keep(backTexture()));
    setStrap(keep(strapTexture()));
    setFront(keep(frontTexture(null)));

    if (LANYARD.card) {
      // Mode lanjutan: gambar ini dipakai sebagai SELURUH sisi depan kartu
      new THREE.TextureLoader().load(
        LANYARD.card,
        (t) => {
          if (cancelled) return t.dispose();
          t.colorSpace = THREE.SRGBColorSpace;
          t.anisotropy = 8;
          setFront(keep(t));
        },
        undefined,
        () => {},
      );
    } else if (LANYARD.photo) {
      // Mode biasa: foto hanya mengisi bingkai di dalam desain kartu
      const img = new Image();
      img.onload = () => !cancelled && setFront(keep(frontTexture(img)));
      img.src = LANYARD.photo;
    }

    return () => {
      cancelled = true;
      owned.forEach((t) => t.dispose());
    };
  }, []);

  return { front, back, strap };
}

/* ---------- Scene ---------- */
function Band({
  front,
  back,
  strap,
}: {
  front: THREE.Texture;
  back: THREE.Texture;
  strap: THREE.Texture;
}) {
  const band = useRef<THREE.Mesh>(null);
  const fixed = useRef<any>(null);
  const j1 = useRef<any>(null);
  const j2 = useRef<any>(null);
  const j3 = useRef<any>(null);
  const card = useRef<any>(null);

  const tmp = useMemo(
    () => ({
      vec: new THREE.Vector3(),
      ang: new THREE.Vector3(),
      rot: new THREE.Vector3(),
      dir: new THREE.Vector3(),
    }),
    [],
  );
  const segmentProps: any = {
    type: "dynamic",
    canSleep: true,
    colliders: false,
    angularDamping: 4,
    linearDamping: 4,
  };

  const [curve] = useState(() => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
    ]);
    c.curveType = "chordal";
    return c;
  });
  const [dragged, drag] = useState<false | THREE.Vector3>(false);
  const [hovered, hover] = useState(false);

  // Geometri pita tali: strip segiempat yang diperbarui tiap frame mengikuti kurva
  const ribbon = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const uv = new Float32Array((SEGMENTS + 1) * 4);
    const idx: number[] = [];
    for (let i = 0; i <= SEGMENTS; i++) {
      const u = i / SEGMENTS;
      uv.set([u, 1, u, 0], i * 4);
      if (i < SEGMENTS)
        idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    }
    g.setAttribute(
      "position",
      new THREE.BufferAttribute(new Float32Array((SEGMENTS + 1) * 6), 3),
    );
    g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    g.setIndex(idx);
    return g;
  }, []);
  useEffect(() => () => ribbon.dispose(), [ribbon]);

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1]);
  useSphericalJoint(j3, card, [
    [0, 0, 0],
    [0, 1.45, 0],
  ]);

  // Cegah teks terseleksi saat kartu diseret
  useEffect(() => {
    if (!dragged) return;
    document.body.style.userSelect = "none";
    return () => {
      document.body.style.userSelect = "";
    };
  }, [dragged]);

  useEffect(() => {
    if (!hovered) return;
    document.body.style.cursor = dragged ? "grabbing" : "grab";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hovered, dragged]);

  useFrame((state, delta) => {
    const { vec, ang, rot, dir } = tmp;
    if (!fixed.current || !card.current || !band.current) return;

    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((r) => r.current?.wakeUp());
      card.current.setNextKinematicTranslation({
        x: vec.x - dragged.x,
        y: vec.y - dragged.y,
        z: vec.z - dragged.z,
      });
    }

    // Haluskan gerak segmen tengah agar tali tidak patah-patah
    [j1, j2].forEach((r) => {
      if (!r.current.lerped)
        r.current.lerped = new THREE.Vector3().copy(r.current.translation());
      const d = Math.max(
        0.1,
        Math.min(1, r.current.lerped.distanceTo(r.current.translation())),
      );
      r.current.lerped.lerp(r.current.translation(), delta * (d * 50));
    });
    curve.points[0].copy(j3.current.translation());
    curve.points[1].copy(j2.current.lerped);
    curve.points[2].copy(j1.current.lerped);
    curve.points[3].copy(fixed.current.translation());

    const pts = curve.getPoints(SEGMENTS);
    const pos = ribbon.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i <= SEGMENTS; i++) {
      const prev = pts[Math.max(i - 1, 0)];
      const next = pts[Math.min(i + 1, SEGMENTS)];
      const tx = next.x - prev.x;
      const ty = next.y - prev.y;
      const len = Math.hypot(tx, ty) || 1;
      const nx = (-ty / len) * STRAP_HALF_WIDTH;
      const ny = (tx / len) * STRAP_HALF_WIDTH;
      pos.setXYZ(i * 2, pts[i].x + nx, pts[i].y + ny, pts[i].z - 0.03);
      pos.setXYZ(i * 2 + 1, pts[i].x - nx, pts[i].y - ny, pts[i].z - 0.03);
    }
    pos.needsUpdate = true;

    // Redam putaran kartu agar tidak berputar terus
    ang.copy(card.current.angvel());
    rot.copy(card.current.rotation());
    card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z });
  });

  return (
    <>
      <group position={[0, 4, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody position={[0.5, 0, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1, 0, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1.5, 0, 0]} ref={j3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody
          position={[2, 0, 0]}
          ref={card}
          {...segmentProps}
          type={dragged ? "kinematicPosition" : "dynamic"}
        >
          <CuboidCollider args={[CARD_W / 2, CARD_H / 2, 0.01]} />
          <group
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerUp={(e: any) => {
              e.target.releasePointerCapture(e.pointerId);
              drag(false);
            }}
            onPointerDown={(e: any) => {
              e.target.setPointerCapture(e.pointerId);
              drag(
                new THREE.Vector3()
                  .copy(e.point)
                  .sub(tmp.vec.copy(card.current.translation())),
              );
            }}
          >
            <RoundedBox
              args={[CARD_W, CARD_H, 0.04]}
              radius={0.07}
              smoothness={4}
            >
              <meshStandardMaterial
                color="#E8E1D2"
                emissive="#E8E1D2"
                emissiveIntensity={0.5}
                roughness={0.6}
              />
            </RoundedBox>
            <mesh position={[0, 0, 0.0205]}>
              <planeGeometry args={[CARD_W - 0.06, CARD_H - 0.06]} />
              <meshStandardMaterial
                map={front}
                emissiveMap={front}
                emissive="#ffffff"
                emissiveIntensity={0.6}
                roughness={0.5}
              />
            </mesh>
            <mesh position={[0, 0, -0.0205]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[CARD_W - 0.06, CARD_H - 0.06]} />
              <meshStandardMaterial
                map={back}
                emissiveMap={back}
                emissive="#ffffff"
                emissiveIntensity={0.6}
                roughness={0.5}
              />
            </mesh>
            {/* klip logam */}
            <mesh position={[0, CARD_H / 2 + 0.03, 0]}>
              <boxGeometry args={[0.34, 0.1, 0.07]} />
              <meshStandardMaterial
                color="#aab4bf"
                metalness={0.9}
                roughness={0.35}
              />
            </mesh>
            <mesh position={[0, CARD_H / 2 + 0.2, 0]}>
              <torusGeometry args={[0.09, 0.022, 12, 24]} />
              <meshStandardMaterial
                color="#aab4bf"
                metalness={0.9}
                roughness={0.35}
              />
            </mesh>
          </group>
        </RigidBody>
      </group>
      <mesh ref={band} geometry={ribbon} frustumCulled={false}>
        <meshBasicMaterial
          map={strap}
          side={THREE.DoubleSide}
          toneMapped={false}
        />
      </mesh>
    </>
  );
}

// Kanvas selebar Hero; kamera digeser agar gantungan berada di tengah area kanan
// (kolom kanan 42% dari kontainer max-w-6xl dengan padding 24px).
function CameraRig() {
  useFrame(({ camera, size, viewport }) => {
    const inner = Math.min(1152, size.width) - 48;
    camera.position.x = -(0.29 * inner * viewport.width) / size.width;
  });
  return null;
}

export default function Lanyard() {
  const { front, back, strap } = useTextures();
  return (
    <Canvas
      eventSource={document.documentElement}
      eventPrefix="client"
      flat
      dpr={[1, 2]}
      camera={{ position: [0, 0, 13], fov: 20 }}
      gl={{ alpha: true, antialias: true }}
      onCreated={({ gl }) => gl.setClearColor(new THREE.Color(0x000000), 0)}
    >
      <CameraRig />
      <ambientLight intensity={Math.PI * 0.4} />
      <Physics gravity={[0, -40, 0]} timeStep={1 / 60}>
        {front && back && strap && (
          <Band front={front} back={back} strap={strap} />
        )}
      </Physics>
      <Environment blur={0.75}>
        <Lightformer
          intensity={1}
          color="white"
          position={[0, -1, 5]}
          rotation={[0, 0, Math.PI / 3]}
          scale={[100, 0.1, 1]}
        />
        <Lightformer
          intensity={1.5}
          color="white"
          position={[-1, -1, 1]}
          rotation={[0, 0, Math.PI / 3]}
          scale={[100, 0.1, 1]}
        />
        <Lightformer
          intensity={1.5}
          color="white"
          position={[1, 1, 1]}
          rotation={[0, 0, Math.PI / 3]}
          scale={[100, 0.1, 1]}
        />
        <Lightformer
          intensity={3}
          color="white"
          position={[-10, 0, 14]}
          rotation={[0, Math.PI / 2, Math.PI / 3]}
          scale={[100, 10, 1]}
        />
      </Environment>
    </Canvas>
  );
}
