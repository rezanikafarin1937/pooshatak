
"use client";

import { Children, useRef, useState } from "react";
import styles from "./horizontalScroll.module.scss";

const HorizontalScroll = ({
  children,
  dir = "rtl",
  gap = null,
}) => {
  const containerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const startDrag = (e) => {
    setIsDragging(true);

    const clientX =
      e.type === "mousedown"
        ? e.clientX
        : e.touches[0].clientX;

    setStartX(clientX);
    setScrollLeft(containerRef.current?.scrollLeft || 0);
  };

  const drag = (e) => {
    if (!isDragging) return;

    const clientX =
      e.type === "mousemove"
        ? e.clientX
        : e.touches[0].clientX;

    const distance = clientX - startX;

    if (containerRef.current) {
      containerRef.current.scrollLeft = scrollLeft - distance;
    }
  };

  const stopDrag = () => {
    setIsDragging(false);
  };

  return (
    <div
      ref={containerRef}
      className={styles.slider}
      onMouseDown={startDrag}
      onMouseMove={drag}
      onMouseUp={stopDrag}
      onMouseLeave={stopDrag}
      onTouchStart={startDrag}
      onTouchMove={drag}
      onTouchEnd={stopDrag}
      style={{
        direction: dir,
        cursor: isDragging ? "grabbing" : "grab",
      }}
    >
      {Children.map(children, (child) => (
        <div
          style={
            gap
              ? { margin: `0 ${gap}` }
              : { margin: "0 .5rem" }
          }
        >
          {child}
        </div>
      ))}
    </div>
  );
};

export default HorizontalScroll;
