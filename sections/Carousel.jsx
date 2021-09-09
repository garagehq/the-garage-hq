import React, { Suspense, useRef, useEffect, useState } from "react";
import Image from "next/image";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";

import placeholder from "../public/placeholder.svg";

import Overlay from "../components/Overlay";
import Box from "../components/Box";

const Placeholder = () => <Image src={placeholder} alt="Placeholder" />;

function AsyncResource(props) {
  const ref = useRef();
  const gltf = useLoader(GLTFLoader, props.url);
  useFrame((state, delta) => {
    ref.current.rotation.y += 0.001;
  });

  return (
    <mesh {...props} ref={ref}>
      <primitive object={gltf.scene} />
    </mesh>
  );
}

function Carousel({ selected, projects, nextPage }) {
  const [step, setStep] = useState(0);

  const onNext = () => {
    const increment = step < projects.length - 1 ? step + 1 : 0;
    nextPage && nextPage(projects[increment]);
    setStep(increment);
  };

  const onPrev = () => {
    const decrement = step > 0 ? step - 1 : projects.length - 1;
    nextPage && nextPage(projects[decrement]);
    setStep(decrement);
  };

  const onSelect = (index) => {
    nextPage && nextPage(projects[index]);
    setStep(index);
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      onNext();
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      onPrev();
    }
  };

  useEffect(() => {
    if (selected) {
      const index = projects.findIndex((el) => el.id === selected.id);
      setStep(index);
    }
  }, [selected, projects]);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  });

  return (
    <>
      <Overlay
        step={step}
        items={projects}
        selected={selected}
        onNext={onNext}
        onPrev={onPrev}
        onSelect={onSelect}
      />
      <div className="flex w-100 items-center justify-center">
        <Canvas>
          <ambientLight />
          <pointLight position={[10, 10, 10]} />
          <Suspense fallback={<Box position={[0, 0, 0]} />}>
            <AsyncResource
              url={projects[step].scan}
              position={[0, 0, 0]}
              rotation-y={1.2}
              k
              scale={3}
            />
          </Suspense>
        </Canvas>
      </div>
    </>
  );
}

export default Carousel;
