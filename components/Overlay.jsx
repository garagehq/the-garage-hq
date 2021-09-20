import Image from "next/image";
import Link from "next/link";
import cx from "classnames";
import leftArrow from "../public/left-arrow.svg";
import rightArrow from "../public/right-arrow.svg";
import rightArrow2 from "../public/right-arrow-2.svg";

const Dot = ({ active, onClick }) => {
  return (
    <div onClick={onClick} className={cx("dot mt2", { active: active })} />
  );
};

const DotsNav = ({ step, items, onSelect }) => {
  return (
    <div className="flex justify-center">
      {items.map((_, index) => (
        <Dot
          key={index}
          active={step === index}
          onClick={() => onSelect(index)}
        />
      ))}
    </div>
  );
};

const ArrowsNav = ({ onNext, onPrev }) => {
  return (
    <div className="flex justify-between items-center flex-1">
      <button className="reset left-arrow" onClick={onPrev}>
        <Image src={leftArrow} alt="Back arrow" />
      </button>
      <button className="reset right-arrow" onClick={onNext}>
        <Image src={rightArrow} alt="Next arrow" />
      </button>
    </div>
  );
};

const TitleNav = ({ item }) => {
  return (
    <div className="f6 flex items-center justify-center i">
      {item.name && (
        <Link href={`/projects/${item.id}`}>
          <a className="title-nav flex items-center pa3">
            <div className="mr2">{item.name}</div>
            <div style={{ width: "18px" }}>
              <Image src={rightArrow2} alt="Go to page" />
            </div>
          </a>
        </Link>
      )}
    </div>
  );
};

const Overlay = ({ step, items, onNext, onPrev, selected, onSelect }) => {
  return (
    <div
      className={`absolute absolute--fill flex flex-column z-2 ${
        selected ? "pa3" : "pa4"
      }`}
    >
      <DotsNav onSelect={onSelect} step={step} items={items} />
      <ArrowsNav onNext={onNext} onPrev={onPrev} />
      <div className={selected ? "pa3" : ""}>
        {!selected && <TitleNav item={items[step]} />}
      </div>
    </div>
  );
};

export default Overlay;
