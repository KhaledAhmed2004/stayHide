import { useState, useEffect } from "react";

export function useCountUp(
  end: number,
  duration: number = 1000,
  delay: number = 0
) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    let animationFrame: number;

    const easeOutQuad = (t: number) => t * (2 - t);

    const step = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp + delay;
      }

      if (timestamp < startTime) {
        animationFrame = window.requestAnimationFrame(step);
        return;
      }

      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = easeOutQuad(progress);
      
      setCount(Math.floor(easedProgress * end));

      if (progress < 1) {
        animationFrame = window.requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };

    animationFrame = window.requestAnimationFrame(step);

    return () => {
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, [end, duration, delay]);

  return count;
}
