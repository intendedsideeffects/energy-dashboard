import { useLayoutEffect, useState } from "react";

export const useDimensions = (targetRef) => {
  const [dimensions, setDimensions] = useState({
    width: 0,
    height: 0,
  });

  useLayoutEffect(() => {
    const element = targetRef.current;

    if (!element) return;

    const updateDimensions = () => {
      setDimensions({
        width: element.offsetWidth,
        height: element.offsetHeight,
      });
    };

    updateDimensions();

    const observer = new ResizeObserver(updateDimensions);

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [targetRef]);

  return dimensions;
};
