import React, { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  useTexture,
  Sparkles,
  RoundedBox,
} from "@react-three/drei";
import { useInView, useReducedMotion } from "framer-motion";
import * as T from "three";

const icons =
  "react typescript nodejs python mongodb git java postgresql javascript tailwindcss vite mysql opencv html5 css3 vscode nextjs".split(
    " ",
  );
const vertex = `
varying vec2 v;
void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`;
function Planet() {
  const rot = useRef<T.Group>(null!);
  const textures = useTexture(icons.map((n) => "/icons/" + n + ".svg"));
  const { width, height } = useThree((s) => s.viewport);
  const dots = useMemo(() => {
    const a = [];
    for (let j = 1; j < 70; j++) {
      const phi = (j * Math.PI) / 70,
        n = Math.floor(144 * Math.sin(phi));
      for (let i = 0; i < n; i++)
        a.push(
          ...new T.Vector3()
            .setFromSphericalCoords(1.51, phi, (i * Math.PI * 2) / n)
            .toArray(),
        );
    }
    return new Float32Array(a);
  }, []);
  useFrame((s, d) => {
    rot.current.rotation.y += Math.min(d, 0.05) * 0.18;
    rot.current.rotation.x = T.MathUtils.damp(
      rot.current.rotation.x,
      -s.pointer.y * 0.23,
      3,
      d,
    );
  });
  return (
    <group scale={Math.min(width, height) / 4.75} rotation={[0, 0, 0.22]}>
      <mesh>
        <sphereGeometry args={[1.5, 80, 64]} />
        <shaderMaterial
          transparent
          depthWrite={false}
          vertexShader={`varying vec3 n;void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`}
          fragmentShader={`
varying vec3 n;
void main(){
float edge=pow(1.-abs(normalize(n).z),2.);
vec3 c=mix(vec3(.49,.31,1.),vec3(.18,.93,1.),smoothstep(-1.,1.,n.y-n.x));
gl_FragColor=vec4(vec3(.035,.06,.15)+c*(.065+edge),.84);
}`}
        />
      </mesh>
      <group ref={rot}>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[dots, 3]} />
          </bufferGeometry>
          <shaderMaterial
            transparent
            depthWrite={false}
            vertexShader={`
varying vec3 col;void main(){
vec4 p=modelViewMatrix*vec4(position,1.);
col=mix(vec3(.6,.46,1.),vec3(.32,.95,1.),smoothstep(-2.,2.,position.y-position.x));
gl_PointSize=12./-p.z;gl_Position=projectionMatrix*p;}`}
            fragmentShader={`varying vec3 col;void main(){gl_FragColor=vec4(col,.64*(1.-smoothstep(.24,.5,length(gl_PointCoord-.5))));}`}
          />
        </points>
        {textures.map((tex, i) => (
          <Logo key={i} tex={tex} index={i} />
        ))}
      </group>
      {[0, 1, 2].map((i) => (
        <Orbit key={i} index={i} />
      ))}
      <Sparkles count={170} scale={5} size={2} color="#a3cdff" />
    </group>
  );
}
function Orbit({ index: i }: { index: number }) {
  const g = useRef<T.Group>(null!);
  useFrame((_, d) => (g.current.rotation.z += d * (0.23 + i * 0.08)));
  const color = ["#66efff", "#ac86ff", "#ffae8e"][i];
  return (
    <group rotation={[1.24, i * 0.52 - 0.45, i]}>
      <group ref={g}>
        <mesh>
          <torusGeometry args={[1.92 + i * 0.16, 0.004, 6, 160]} />
          <meshBasicMaterial color={color} transparent opacity={0.56} />
        </mesh>
        <mesh position={[1.92 + i * 0.16, 0, 0]}>
          <sphereGeometry args={[0.037]} />
          <meshBasicMaterial color={color} />
        </mesh>
      </group>
    </group>
  );
}
function Logo({ tex, index: i }: { tex: T.Texture; index: number }) {
  const ref = useRef<T.Mesh>(null!);
  const pos = useMemo(
    () =>
      new T.Vector3().setFromSphericalCoords(
        1.62,
        Math.acos(1 - (2 * (i + 0.5)) / icons.length),
        i * 2.4,
      ),
    [i],
  );
  const uniforms = useMemo(
    () => ({ logo: { value: tex }, front: { value: 0 } }),
    [tex],
  );
  const q = useMemo(() => new T.Quaternion(), []);
  const p = useMemo(() => new T.Vector3(), []);
  useFrame(({ camera }) => {
    const mesh = ref.current;
    mesh.parent!.getWorldQuaternion(q);
    mesh.quaternion.copy(q.invert()).multiply(camera.quaternion);
    mesh.getWorldPosition(p).applyMatrix4(camera.matrixWorldInverse);
    uniforms.front.value = T.MathUtils.smoothstep(
      p.z + camera.position.length(),
      -0.1,
      0.85,
    );
  });
  return (
    <mesh ref={ref} position={pos} renderOrder={3}>
      <planeGeometry args={[0.46, 0.46]} />
      <shaderMaterial
        transparent
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={vertex}
        fragmentShader={`
 varying vec2 v;uniform sampler2D logo;uniform float front;
 void main(){
 vec2 p=v-.5;vec4 c=texture2D(logo,p/(.16+.74*front)+.5);
 if(max(abs(p.x),abs(p.y))>.08+.37*front)c.a=0.;
 float dust=0.;
 for(int j=0;j<9;j++){
 float a=float(j)*2.4;
 vec2 offset=vec2(cos(a),sin(a))*sqrt(float(j))*.14*sin(3.14159*front);
 dust+=exp(-800.*dot(p-offset,p-offset));
 }
 float glow=exp(-11.*dot(p,p));
 vec3 base=mix(vec3(.1,.23,.46),vec3(.52,1.,1.),min(1.,dust));
 gl_FragColor=vec4(mix(base,c.rgb,c.a*front),max(c.a*front,min(1.,dust*(1.-front)+.46*glow*front)));
 }`}
      />
    </mesh>
  );
}

const supported = !!document.createElement("canvas").getContext("webgl2");
export function Scene({ id }: { id?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const visible = useInView(box, { margin: "100px" });
  const reduced = useReducedMotion();
  const fallback = id ? (
    <img src={"/art/" + id + ".webp"} alt="" />
  ) : (
    <div className="static-globe">
      {icons.slice(0, 9).map((n) => (
        <img key={n} width="36" src={"/icons/" + n + ".svg"} alt={n} />
      ))}
    </div>
  );
  return (
    <div ref={box} className={id ? "art-scene" : "scene-wrap"}>
      {!supported || reduced
        ? fallback
        : visible && (
            <Canvas
              dpr={[1, 1.6]}
              camera={{ position: [0, 0, 6], fov: 42 }}
              gl={{ alpha: true, antialias: true }}
            >
              <Suspense fallback={null}>
                {id ? (
                  <Artwork id={id} />
                ) : (
                  <>
                    <Planet />
                    <OrbitControls
                      enableZoom={false}
                      enablePan={false}
                      rotateSpeed={0.6}
                    />
                  </>
                )}
              </Suspense>
            </Canvas>
          )}
    </div>
  );
}

// Coordinates follow the original 268px artwork, measured from its upper left.
const effects: Record<string, string> = {
  PB: `
vec2 q=p-vec2(120.,164.);
q=mat2(.862,-.507,.507,.862)*q;
float r=length(vec2(max(abs(q.x)-52.,0.),q.y));
c=mix(vec3(.063,.22,.24)+.09*noise(p),c,smoothstep(32.,39.,r));
float a=atan(q.y,q.x);
c+=vec3(.16,.9,.8)*exp(-abs(length(q)-93.)*.7)*pow(max(0.,cos(a-time)),8.);
`,
  SF: `
for(int i=0;i<5;i++){
float f=float(i);
vec2 center=vec2(62.+38.*f,186.-30.*f);
vec2 d=p-center;
float pulse=exp(-pow(abs(mod(time,6.)-f-.6)*2.,2.));
c+=vec3(.22,.47,1.)*pulse*exp(-dot(d,d)/750.);
}
vec2 d=p-vec2(242.,46.);
c+=vec3(.6,.7,1.)*smoothstep(4.,5.,mod(time,6.))*(1.-smoothstep(5.,6.,mod(time,6.)))*exp(-abs(d.x)*.075-abs(d.y)*.024);
`,
  GCC: `
for(int i=0;i<4;i++){
float y=80.+float(i)*48.;
float u=fract(time*.52+float(i)*.23);
vec2 point=mix(vec2(94.,163.),vec2(175.,y),vec2(u,smoothstep(.25,.7,u)));
float dy=p.y-mix(163.,y,smoothstep(114.,151.,p.x));
if(p.x>94.&&p.x<176.)c+=vec3(.24,.8,1.)*(.36*exp(-abs(dy))+exp(-length(point-p)*.32));
c+=vec3(.5,.8,1.)*exp(-length(p-vec2(175.,y))*.073)*smoothstep(.62,1.,u);
if(abs(p.y-143.-float(i)*8.)<1.&&p.x>219.&&p.x<234.+11.*sin(time*2.+y))c+=vec3(.2,.64,.85);
}
`,
  AI: `
for(int i=0;i<4;i++){
vec2 center=i==0?vec2(188.,174.):i==1?vec2(72.,152.):i==2?vec2(66.,237.):vec2(51.,80.);
float side=i==2?-1.:1.;
float k=i==3?.68:1.;
vec2 q=p-center;
vec2 dir=vec2(.9,.426*side);
mat2 turn=mat2(dir.x,-dir.y,dir.y,dir.x);
vec2 shift=dir*(i==1?-1.:1.)*k*(21.*sin(time*.9+float(i)));
vec2 a=abs(turn*q)/k;
vec2 b=abs(turn*(q-shift))/k;
if(max(a.x/34.,a.y/14.)<1.)c=vec3(.025,.032,.035);
if(max(b.x/34.,b.y/14.)<1.)c=sampleArt(p-shift);
float border=abs(max(b.x-35.,b.y-15.));
c+=vec3(.1,.95,.76)*.85*exp(-border*1.6);
if(b.x<34.&&b.y<14.)c+=vec3(.1,.6,.7)*exp(-abs((turn*(q-shift)).x-30.*sin(time*2.)));
}
c+=mix(vec3(1.,.16,.1),vec3(.1,1.,.4),step(0.,sin(time)))*exp(-length(p-vec2(25.,51.))*.22);
`,
};
function Artwork({ id }: { id: string }) {
  const map = useTexture("/art/" + id + ".webp");
  const uniforms = useMemo(
    () => ({ art: { value: map }, time: { value: 0 } }),
    [map],
  );
  const group = useRef<T.Group>(null!);
  useFrame((s, d) => {
    uniforms.time.value += Math.min(0.05, d);
    group.current.rotation.y = T.MathUtils.damp(
      group.current.rotation.y,
      s.pointer.x * 0.085,
      5,
      d,
    );
  });
  return (
    <group ref={group}>
      <ambientLight intensity={1.6} />
      <directionalLight position={[3, 5, 4]} intensity={3} />
      <mesh>
        <planeGeometry args={[4.9, 4.9]} />
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={vertex}
          fragmentShader={`
uniform float time;uniform sampler2D art;varying vec2 v;
vec3 sampleArt(vec2 p){return texture2D(art,vec2(p.x,268.-p.y)/268.).rgb;}
float noise(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
vec2 p=vec2(v.x,1.-v.y)*244.+vec2(4.,20.);
vec3 c=sampleArt(p);
${effects[id]}
gl_FragColor=vec4(c,1.);
}`}
        />
      </mesh>
      {id === "PB" && <Capsule />}
      {id === "SF" && <Roadmap />}
    </group>
  );
}
function Capsule() {
  const g = useRef<T.Group>(null!);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    g.current.rotation.z = -0.53 + 0.23 * Math.sin(t);
    g.current.children.forEach((m, i) => {
      m.position.x = (i ? 1 : -1) * (0.5 + 0.26 * (1 - Math.cos(t * 1.6)));
      m.rotation.x = t;
    });
  });
  return (
    <group scale={0.9} position={[-0.12, -0.39, 0.6]} ref={g}>
      {[-1, 1].map((side) => (
        <group key={side} rotation={[0, 0, (-side * Math.PI) / 2]}>
          <mesh>
            <cylinderGeometry args={[0.5, 0.5, 1, 64]} />
            <meshPhysicalMaterial
              color={side < 0 ? "#39c6c5" : "#ece8ff"}
              clearcoat={1}
              roughness={0.23}
            />
          </mesh>
          <mesh position={[0, 0.5, 0]}>
            <sphereGeometry
              args={[0.5, 48, 32, 0, Math.PI * 2, 0, Math.PI / 2]}
            />
            <meshPhysicalMaterial
              color={side < 0 ? "#39c6c5" : "#ece8ff"}
              clearcoat={1}
              roughness={0.23}
            />
          </mesh>
          <mesh position={[0, -0.42, 0]}>
            <cylinderGeometry args={[0.506, 0.506, 0.045, 48]} />
            <meshBasicMaterial color="#a0ffff" />
          </mesh>
          <mesh position={[0, 0.06, 0.495]}>
            <boxGeometry args={[0.29, 0.08, 0.02]} />
            <meshBasicMaterial color="#126979" />
          </mesh>
          <mesh position={[0, 0.06, 0.495]}>
            <boxGeometry args={[0.08, 0.29, 0.02]} />
            <meshBasicMaterial color="#126979" />
          </mesh>
        </group>
      ))}
      <Sparkles count={70} size={4} scale={[1.12, 0.65, 0.7]} color="#acffff" />
    </group>
  );
}
function Roadmap() {
  const g = useRef<T.Group>(null!);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime % 6;
    g.current.children.forEach((m, i) => {
      const lift = Math.exp(-(((t - i - 0.6) * 2) ** 2));
      m.position.z = 0.02 + lift * 0.24;
      m.rotation.x = i === 4 ? lift * 1.45 : -0.65;
      m.scale.setScalar(0.75 + lift * 0.25);
    });
  });
  return (
    <group ref={g}>
      {Array.from({ length: 5 }, (_, i) => (
        <group
          key={i}
          position={[
            (62 + i * 38 - 126) * 0.02,
            (142 - 186 + i * 30) * 0.02,
            0,
          ]}
          rotation={[0, 0, -0.25]}
        >
          <RoundedBox args={[1.28, 0.68, 0.055]} radius={0.025}>
            <meshStandardMaterial color="#8c98ff" transparent opacity={0.19} />
          </RoundedBox>
          <mesh position={[0, -0.33, 0.03]}>
            <boxGeometry args={[1.22, 0.025, 0.025]} />
            <meshBasicMaterial color="#97dcff" />
          </mesh>
        </group>
      ))}
    </group>
  );
}
