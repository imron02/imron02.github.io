import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { useEffect, useRef, type RefObject } from "react";
import { Group, TextureLoader, SRGBColorSpace } from "three";
import { layers } from "../data/story";
import { pose } from "../story/progress";
export type Signal = { value: number; events: EventTarget };
type Props = {
  signal: RefObject<Signal>;
  images: string[];
  active: number;
  onFail: () => void;
  lite: boolean;
};
function Phone({ signal, images, active, onFail }: Props) {
  const root = useRef<Group>(null);
  const textures = useLoader(TextureLoader, images);
  const { invalidate, gl, size } = useThree();
  useEffect(() => {
    const element = gl.domElement;
    const current = signal.current;
    const draw = () => invalidate();
    current.events.addEventListener("draw", draw);
    element.addEventListener("webglcontextlost", onFail);
    invalidate();
    return () => {
      current.events.removeEventListener("draw", draw);
      element.removeEventListener("webglcontextlost", onFail);
    };
  }, [gl, invalidate, onFail, signal]);
  useFrame(() => {
    const group = root.current;
    if (!group) return;
    const { depths, angle } = pose(signal.current.value);
    group.rotation.set(0.09, angle, -0.055);
    group.children.forEach((child, i) => {
      child.position.z = depths[i]!;
    });
    // Orthographic projected width of the two outer corners plus room for tilt.
    const width =
      1.8 * Math.cos(angle) + (depths[0]! - depths[4]!) * Math.abs(Math.sin(angle)) + 0.42;
    group.scale.setScalar(Math.min(size.width / width, size.height / 4.6));
  });
  return (
    <group ref={root} name="PhoneRoot">
      {textures.map((map, i) => (
        <mesh key={i} name={layers[i]!.node} renderOrder={active === i ? 10 : 5 - i}>
          <boxGeometry args={[1.8, 3.57, 0.048]} />
          <meshBasicMaterial
            map={map}
            map-colorSpace={SRGBColorSpace}
            transparent
            depthWrite={false}
            opacity={active < 0 || active === i ? 1 : 0.36}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}
export default function PhoneCanvas(props: Props) {
  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0, 1500], near: 0.1, far: 3000 }}
      frameloop="demand"
      dpr={props.lite ? 1 : Math.min(devicePixelRatio, innerWidth < 768 ? 1.25 : 1.5)}
      gl={{ alpha: true, antialias: !props.lite }}
    >
      <Phone {...props} />
    </Canvas>
  );
}
