import { useEffect, useState } from "react";
import Image from "next/image";
import placeholder from "../public/placeholder.svg";

import Overlay from "../components/Overlay";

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
        <Image src={placeholder} alt="Placeholder" />
      </div>
    </>
  );
}

export default Carousel;
