import React, { useRef, useMemo, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, Sparkles } from "@react-three/drei";
import * as T from "three";

type V = [number, number, number];
const ice = "#75f6ff",
  mint = "#58ffbe",
  gold = "#ffcb69",
  purple = "#a58bff",
  ink = "#111733";
const list = (n: number) => Array.from({ length: n }, (_, i) => i);
function Block({
  p = [0, 0, 0],
  s,
  c = ink,
  r = 0.08,
  lit = false,
}: {
  p?: V;
  s: V;
  c?: string;
  r?: number;
  lit?: boolean;
}) {
  const material = lit ? (
    <meshBasicMaterial color={c} />
  ) : (
    <meshStandardMaterial color={c} metalness={0.28} roughness={0.29} />
  );
  return r ? (
    <RoundedBox
      position={p}
      args={s}
      radius={Math.min(r, ...s.map((x) => x * 0.49))}
      smoothness={2}
    >
      {material}
    </RoundedBox>
  ) : (
    <mesh position={p}>
      <boxGeometry args={s} />
      {material}
    </mesh>
  );
}
function Dot({ p, c, size = 0.06 }: { p: V; c: string; size?: number }) {
  return (
    <mesh position={p}>
      <sphereGeometry args={[size, 16, 12]} />
      <meshBasicMaterial color={c} />
    </mesh>
  );
}
function Halo({ p, c, size = 1 }: { p: V; c: string; size?: number }) {
  const map = useMemo(() => {
    const el = document.createElement("canvas");
    el.width = el.height = 128;
    const ctx = el.getContext("2d")!,
      grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, "#fff");
    grad.addColorStop(0.25, "#ffffff66");
    grad.addColorStop(1, "#ffffff00");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
    return new T.CanvasTexture(el);
  }, []);
  useEffect(() => () => map.dispose(), [map]);
  return (
    <sprite position={p} scale={[size, size, 1]}>
      <spriteMaterial
        map={map}
        color={c}
        blending={T.AdditiveBlending}
        transparent
        depthWrite={false}
      />
    </sprite>
  );
}
function Label({
  p,
  value,
  w,
  c = "white",
}: {
  p: V;
  value: string;
  w: number;
  c?: string;
}) {
  const map = useMemo(() => {
    const el = document.createElement("canvas");
    el.width = 768;
    el.height = 160;
    const ctx = el.getContext("2d")!;
    ctx.font = "bold 106px monospace";
    ctx.fillStyle = c;
    ctx.textAlign = "center";
    ctx.fillText(value, 384, 116, 740);
    const tex = new T.CanvasTexture(el);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, [value, c]);
  useEffect(() => () => map.dispose(), [map]);
  return (
    <mesh position={p}>
      <planeGeometry args={[w, w / 4.8]} />
      <meshBasicMaterial map={map} transparent depthWrite={false} />
    </mesh>
  );
}
function Step({ i }: { i: number }) {
  const g = useRef<T.Group>(null!),
    lid = useRef<T.Group>(null!);
  useFrame(({ clock }) => {
    const t = (clock.elapsedTime + 4.65) % 6;
    const lift = Math.exp(-(((t - i - 0.55) * 2) ** 2));
    g.current.position.y = (i - 2) * 0.76 - 0.24 + lift * 0.18;
    if (lid.current)
      lid.current.rotation.x =
        -0.12 -
        1.22 *
          (T.MathUtils.smoothstep(t, 3.5, 4.5) -
            T.MathUtils.smoothstep(t, 5.65, 6));
  });
  const color = [ice, "#87bcff", "#aa99ff", "#cf93ff", gold][i];
  return (
    <group
      ref={g}
      position={[(i - 2) * 1.28, 0, -i * 0.4]}
      rotation={[1.01, -0.22, 0]}
    >
      <Block s={[2.23, 1.32, 0.24]} c="#45328a" />
      <Block p={[0, 0, 0.115]} s={[2.22, 1.31, 0.065]} c={color} lit />
      <Block p={[0, 0, 0.154]} s={[2.13, 1.22, 0.06]} c="#182254" />
      <Label
        p={[0, 0.13, 0.2]}
        w={1.85}
        value={["01 PLAN", "02 CODE", "03 TEST", "04 BUILD", "05 SHIP"][i]}
      />
      {list(5).map((j) => (
        <Block
          key={j}
          s={[0.28, 0.055, 0.02]}
          p={[(j - 2) * 0.35, -0.29, 0.2]}
          lit
          c={j <= i ? color : "#383d74"}
        />
      ))}
      <Halo p={[-0.95, -0.55, 0.25]} c={color} size={1.25} />
      {i === 4 && (
        <group ref={lid} position={[0, 0.59, 0.2]}>
          <Block p={[0, -0.56, 0]} s={[2.18, 1.1, 0.09]} c="#6246aa" />
          <Block p={[0, -0.56, 0.05]} s={[2.04, 1.05, 0.04]} c="#20254d" />
          <Label p={[0, -0.58, 0.09]} w={1.9} value="</>" c={ice} />
          <Halo p={[0, -1.07, 0.11]} size={1.5} c={purple} />
        </group>
      )}
    </group>
  );
}
function Path({
  points,
  c,
  delay = 0,
}: {
  points: V[];
  c: string;
  delay?: number;
}) {
  const path = useMemo(
    () => new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p))),
    [points],
  );
  const g = useRef<T.Group>(null!);
  useFrame(({ clock }) =>
    path.getPointAt((clock.elapsedTime * 0.45 + delay) % 1, g.current.position),
  );
  return (
    <>
      <mesh>
        <tubeGeometry args={[path, 64, 0.016, 6, false]} />
        <meshBasicMaterial color={c} transparent opacity={0.68} />
      </mesh>
      <group ref={g}>
        <Dot p={[0, 0, 0]} c="white" />
        <Halo p={[0, 0, 0]} c={c} />
      </group>
    </>
  );
}
function Forge() {
  return (
    <>
      <Path
        points={[
          [-3.8, -2.7, -3],
          [-1, -1.9, -3],
          [-2, -0.5, -3],
          [1, 0.1, -3],
          [0.6, 1.1, -3],
          [3.5, 1.7, -3],
        ]}
        c={purple}
      />
      {list(5).map((i) => (
        <Step key={i} i={i} />
      ))}
    </>
  );
}
function Hiring() {
  const ring = useRef<T.Group>(null!);
  useFrame(({ clock }) => (ring.current.rotation.z = clock.elapsedTime * 0.7));
  return (
    <>
      {list(3).map((i) => (
        <group key={i}>
          <Path
            c={[purple, ice, gold][i]}
            delay={i * 0.3}
            points={[
              [-2.35, (i - 1) * 1.57, 0],
              [-1.83, (i - 1) * 1.57, 0],
              [-1.25, (i - 1) * 0.45, 0],
              [0, 0, 0],
            ]}
          />
          <group
            position={[-3.04, (i - 1) * 1.57, 0]}
            rotation={[0.02, 0.23, -0.04]}
          >
            <Block s={[1.45, 1.24, 0.21]} c="#314067" r={0.16} />
            <Block p={[0, 0, 0.11]} s={[1.36, 1.15, 0.06]} c="#111c3b" />
            <Dot p={[0, 0.17, 0.17]} size={0.215} c={[purple, ice, gold][i]} />
            <Block
              p={[0, -0.226, 0.17]}
              s={[0.84, 0.29, 0.26]}
              c={[purple, ice, gold][i]}
              r={0.14}
            />
          </group>
        </group>
      ))}
      <Path
        c={mint}
        points={[
          [0, 0, 0],
          [2.5, 0, 0],
        ]}
      />
      <group ref={ring}>
        {list(3).map((i) => (
          <mesh key={i} rotation={[0, 0, i * 2.094]}>
            <torusGeometry args={[1.03, 0.035, 10, 60, 1.69]} />
            <meshBasicMaterial color={ice} />
          </mesh>
        ))}
      </group>
      <mesh>
        <icosahedronGeometry args={[0.85, 1]} />
        <meshStandardMaterial color="#273d82" flatShading />
      </mesh>
      <Label p={[0, 0, 0.9]} value="AI" w={2.9} />
      <Halo p={[0, 0, -1]} size={4} c="#347fea" />
      <group position={[2.99, 0, 0]} rotation={[0, -0.3, 0]}>
        <Block s={[2.36, 3.04, 0.26]} c="#246278" r={0.18} />
        <Block p={[0, 0, 0.14]} s={[2.24, 2.92, 0.07]} c="#0b2034" />
        <Label p={[0, 1, 0.21]} value="MATCH" w={2} c={mint} />
        {[0.72, 0.94, 0.56].map((v, i) => (
          <group key={i} position={[0, 0.51 - i * 0.52, 0.22]}>
            <Block s={[1.8, 0.14, 0.04]} c="#273752" />
            <Block
              p={[-0.9 * (1 - v), 0, 0.04]}
              s={[1.8 * v, 0.14, 0.04]}
              c={[purple, mint, gold][i]}
              lit
            />
          </group>
        ))}
        <Label p={[0, -1, 0.22]} value="94%" w={1.8} />
      </group>
    </>
  );
}
function Car({
  lane,
  offset,
  color,
}: {
  lane: number;
  offset: number;
  color: string;
}) {
  const car = useRef<T.Group>(null!);
  useFrame(({ clock }) => {
    // Alternate right of way on the two roads.
    const t = (clock.elapsedTime + offset) % 10;
    car.current.position.x =
      t < 5 ? -3.24 + t * 2.65 : Math.min(-3.24, -10 + (t - 5) * 2.7);
  });
  return (
    <group rotation={[0, (lane * Math.PI) / 2, 0]}>
      <group ref={car} position={[0, 0.15, 0.76]}>
        <Block s={[1.6, 0.38, 0.72]} c={color} r={0.15} />
        <Block
          p={[-0.06, 0.25, 0]}
          s={[0.92, 0.32, 0.67]}
          c="#142337"
          r={0.15}
        />
        <Block p={[-0.09, 0.4, 0]} s={[0.69, 0.07, 0.62]} c={color} />
        {[-1, 1].map((side) => (
          <group key={side}>
            {[-0.51, 0.51].map((x) => (
              <mesh
                key={x}
                position={[x, -0.09, side * 0.34]}
                rotation={[Math.PI / 2, 0, 0]}
              >
                <cylinderGeometry args={[0.17, 0.17, 0.11, 16]} />
                <meshStandardMaterial color="#060914" />
              </mesh>
            ))}
            <Dot p={[0.79, 0.03, side * 0.21]} c="white" />
            <Halo p={[0.86, 0.03, side * 0.21]} c={ice} size={0.58} />
            <Dot p={[-0.77, 0.03, side * 0.22]} c="#ff3838" />
          </group>
        ))}
        <lineSegments position={[0, 0.15, 0]}>
          <edgesGeometry args={[carBox]} />
          <lineBasicMaterial color={mint} />
        </lineSegments>
        <group rotation={[-Math.PI / 2, 0, 0]}>
          <Label
            p={[0, 0.02, 0.88]}
            w={1.6}
            value={"ID 0" + (lane + 1)}
            c={mint}
          />
        </group>
      </group>
    </group>
  );
}
const carBox = new T.BoxGeometry(1.92, 0.91, 0.97);
function Signal({ i }: { i: number }) {
  const light = useRef<T.MeshBasicMaterial>(null!);
  useFrame(({ clock }) =>
    light.current.color.set(
      clock.elapsedTime % 10 < 5 === (i % 2 === 0) ? mint : "#ff4646",
    ),
  );
  return (
    <group>
      <group position={[-1.97, 0, 1.95]}>
        <Block s={[0.075, 1.2, 0.075]} p={[0, 0.6, 0]} c="#829ab7" />
        <mesh position={[0, 1.25, 0]}>
          <sphereGeometry args={[0.145]} />
          <meshBasicMaterial ref={light} />
        </mesh>
      </group>
    </group>
  );
}
function Traffic() {
  return (
    <group rotation={[0.79, 0.64, 0]} scale={0.82}>
      <Block p={[0, -0.26, 0]} s={[18, 0.2, 18]} c="#143344" />
      {list(4).map((i) => (
        <group key={i} rotation={[0, (i * Math.PI) / 2, 0]}>
          <Block p={[5, -0.1, 0]} s={[10, 0.14, 3.38]} c="#121829" r={0} />
          <Block p={[5, 0, 1.65]} s={[6.62, 0.02, 0.035]} c={ice} lit r={0} />
          {list(8).map((j) => (
            <Block
              key={j}
              p={[2.9 + j * 0.78, 0, 0]}
              s={[0.42, 0.02, 0.046]}
              c={gold}
              r={0}
            />
          ))}
          {list(10).map((j) => (
            <Block
              key={j}
              p={[2, 0, (j - 4.5) * 0.31]}
              s={[0.52, 0.02, 0.16]}
              c="#92a9c4"
              r={0}
            />
          ))}
          {list(4).map((j) => (
            <Block
              key={j}
              p={[3.3 + (j % 2) * 1.83, 0.08, 3.3 + Math.floor(j / 2) * 1.88]}
              s={[1.64, 0.6 + (j % 3) * 0.7, 1.65]}
              c="#213c55"
            />
          ))}
          <Signal i={i} />
        </group>
      ))}
      {list(4).map((i) => (
        <Car
          key={i}
          lane={i}
          offset={(i % 2) * 5}
          color={["#fbfaff", "#57c5ff", "#ff7350", "#ffe098"][i]}
        />
      ))}
    </group>
  );
}
function Campus() {
  const g = useRef<T.Group>(null!);
  useFrame(({ clock }) => {
    g.current.rotation.y = Math.sin(clock.elapsedTime) * 0.37;
    g.current.position.y = Math.sin(clock.elapsedTime * 1.6) * 0.17;
  });
  return (
    <group ref={g} rotation={[0.27, 0, -0.11]}>
      <mesh position={[0, 0.32, 0]}>
        <cylinderGeometry args={[1.36, 1.22, 1.05, 64]} />
        <meshStandardMaterial color="#662d94" />
      </mesh>
      <mesh position={[0, -0.14, 0]}>
        <cylinderGeometry args={[1.25, 1.25, 0.085, 64]} />
        <meshStandardMaterial color={gold} />
      </mesh>
      <group rotation={[0, 0.78, 0]}>
        <Block p={[0, 0.88, 0]} s={[3.68, 0.22, 3.68]} c="#923bab" />
        <Block p={[0, 0.8, 0]} s={[3.63, 0.06, 3.63]} c="#ff91d8" lit />
      </group>
      <Path
        points={[
          [0, 1.05, 0],
          [1.24, 1.06, 0.53],
          [2.04, 0.93, 0.54],
          [2.1, -0.16, 0.54],
        ]}
        c={gold}
      />
      <mesh position={[2.1, -0.33, 0.54]}>
        <coneGeometry args={[0.155, 0.55, 20]} />
        <meshStandardMaterial color={gold} />
      </mesh>
      <group position={[-0.14, -1.22, 0.45]} rotation={[0, 0.29, 0.23]}>
        {[-1, 0, 1].map((i) => (
          <mesh
            key={i}
            rotation={[0, 0, Math.PI / 2]}
            position={[i * 1.02, 0, 0]}
          >
            <cylinderGeometry
              args={[i ? 0.36 : 0.39, i ? 0.36 : 0.39, i ? 1.53 : 0.54, 48]}
            />
            <meshStandardMaterial color={i ? "#fff0db" : "#ce285d"} />
          </mesh>
        ))}
        <Dot p={[0, 0, 0.4]} c={gold} size={0.24} />
      </group>
      {[-1, 1].map((i) => (
        <group
          key={i}
          position={[3.16 * i, -0.41, 0]}
          rotation={[0, -i * 0.32, i * 0.17]}
        >
          <Block s={[1.19, 1.61, 0.14]} c="#6e356e" />
          <Dot p={[0, 0.29, 0.13]} size={0.24} c="#ffc0e6" />
          {list(2).map((j) => (
            <Block
              key={j}
              p={[0, -0.22 - j * 0.23, 0.1]}
              s={[0.79 - j * 0.22, 0.065, 0.04]}
              c="#ffa7e4"
              lit
            />
          ))}
        </group>
      ))}
    </group>
  );
}
function Desk() {
  const g = useRef<T.Group>(null!),
    eyes = useRef<T.Group>(null!);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    g.current.position.y = 0.22 * Math.sin(t * 2);
    g.current.rotation.y = 0.36 * Math.sin(t);
    eyes.current.scale.y = 0.08 + 0.92 * Math.min(1, Math.abs(Math.sin(t)) * 9);
  });
  return (
    <>
      <group ref={g}>
        <Block s={[3.47, 2.47, 2.1]} c="#d5ebff" r={0.81} />
        <Block p={[0, 0, 0.93]} s={[2.94, 1.87, 0.57]} c="#081432" r={0.55} />
        <group ref={eyes}>
          {[-1, 1].map((i) => (
            <group key={i} position={[i * 0.55, 0.11, 1.24]}>
              <Block s={[0.25, 0.56, 0.11]} c={ice} lit />
              <Halo p={[0, 0, 0.07]} size={1.2} c="#209dff" />
            </group>
          ))}
        </group>
        <mesh position={[0, 0.22, 0]}>
          <torusGeometry args={[1.76, 0.111, 12, 64, Math.PI]} />
          <meshStandardMaterial color="#6391ff" />
        </mesh>
        {[-1, 1].map((i) => (
          <Block
            key={i}
            p={[i * 1.77, 0, 0]}
            s={[0.49, 1.31, 1.31]}
            r={0.22}
            c="#4267ea"
          />
        ))}
        <Path
          points={[
            [1.86, -0.24, 0.5],
            [1.83, -0.94, 1.24],
            [0.71, -1.09, 1.47],
          ]}
          c={ice}
        />
        <Block p={[0.62, -1.09, 1.47]} s={[0.59, 0.25, 0.26]} c="#5888ff" />
      </group>
      {[-1, 1].map((i) => (
        <group
          key={i}
          position={[3.15 * i, 0.62 * i, 0]}
          rotation={[0, -0.28 * i, 0.12]}
        >
          <Block
            s={[1.92, 1.16, 0.18]}
            c={i < 0 ? "#2a4ab3" : "#177769"}
            r={0.14}
          />
          <Label
            p={[0, 0.14, 0.12]}
            w={1.66}
            value={i < 0 ? "#042" : "SOLVED"}
          />
          <Block
            p={[0, -0.25, 0.12]}
            s={[1.24, 0.075, 0.03]}
            lit
            c={i < 0 ? ice : mint}
          />
        </group>
      ))}
      <Path
        points={[
          [-3.1, -1.4, 0],
          [-2, -1.83, 0],
          [1.8, -1.83, 0],
          [3.15, -0.36, 0],
        ]}
        c={mint}
      />
    </>
  );
}
const scenes: Record<string, React.ComponentType> = {
  SF: Forge,
  GCC: Hiring,
  AI: Traffic,
  EV: Campus,
  SH: Desk,
};
export function Project({ id }: { id: string }) {
  const View = scenes[id];
  const { width, height } = useThree((s) => s.viewport);
  return (
    <group scale={Math.min(width / 9.5, height / 5.75)}>
      <hemisphereLight intensity={1.9} color="#edfaff" groundColor="#9786fd" />
      <directionalLight position={[4, 6, 5]} intensity={2.5} />
      <directionalLight position={[-4, 3, -3]} intensity={4} color="#66ccff" />
      <View />
      {id !== "AI" && (
        <Sparkles
          count={92}
          scale={[10, 5, 3]}
          size={2.3}
          speed={0.45}
          color={id === "EV" ? "#ffb1ee" : ice}
        />
      )}
    </group>
  );
}
