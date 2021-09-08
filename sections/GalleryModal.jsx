import { useState, useEffect } from "react";
import Image from "next/image";
import Overlay from "../components/Overlay";

import closeIcon from "../public/close.svg";

const GalleryModal = ({ images, selected, onClose }) => {
  const [step, setStep] = useState(selected);
  const currentPhoto = images[step];

  const onNext = () => {
    const increment = step < images.length - 1 ? step + 1 : 0;
    setStep(increment);
  };

  const onPrev = () => {
    const decrement = step > 0 ? step - 1 : images.length - 1;
    setStep(decrement);
  };

  const onSelect = (index) => {
    setStep(index);
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      onNext();
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      onPrev();
    } else if (event.key === "Escape") {
      onClose();
    }
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  });

  console.log("currentPhoto", currentPhoto);

  return (
    <div className="gallery absolute absolute--fill bg-black pv5 z-2">
      <div className="relative flex flex-column" style={{ height: "100%" }}>
        <div className="flex flex-1 items-center justify-center pa5 mv5">
          <div
            className="relative mw7"
            style={{ width: "100%", height: "100%" }}
          >
            <Image src={currentPhoto} alt="Photo" layout="fill" />
          </div>
        </div>
        <div
          className="ic-close absolute right-0 pa3 mh4 z-3"
          onClick={() => onClose()}
        >
          <Image src={closeIcon} alt="close" width="50px" height="50px" />
        </div>
        <Overlay
          step={step}
          items={images}
          onNext={onNext}
          onPrev={onPrev}
          onSelect={onSelect}
        />
      </div>
    </div>
  );
};

export default GalleryModal;
