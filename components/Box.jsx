import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";

function Box(props) {
  const ref = useRef();
  useFrame((state, delta) => {
    ref.current.rotation.x += 0.001;
    ref.current.rotation.y += 0.0075;
  });

  return (
    <mesh {...props} ref={ref} scale={0.25}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={"white"} />
    </mesh>
  );
}

export default Box;
