import { useState } from "react";
import Image from "next/image";
import Overlay from "../components/Overlay";

const GalleryModal = ({ photos, selected }) => {
  const [currentPhoto, setCurrentPhoto] = useState(selected);
  const [step, setStep] = useState(0);
  console.log("currentPhoto", selected);
  return (
    <div className="gallery absolute absolute--fill flex flex-column bg-black z-2">
      <div className="flex flex-1 items-center justify-center pa5 mv5 ba b--blue">
        <div
          className="ba b--red relative mw7"
          style={{ width: "100%", height: "100%" }}
        >
          <Image src={selected} alt="Photo" layout="fill" />
        </div>
      </div>
      <Overlay step={step} items={photos} />
    </div>
  );
};

export default GalleryModal;
