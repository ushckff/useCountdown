import { useState, useRef } from "react";

export const useCountdown = ({
  countStart,
  countStop = 0,
  intervalMs = 1000,
  isIncrement = false,
}) => {
  const [count, setCount] = useState(countStart);
  const intervalRef = useRef(null);

  function start() {
    if (intervalRef.current !== null) {
      return;
    }

    if (
      (!isIncrement && count <= countStop) ||
      (isIncrement && count >= countStop)
    ) {
      return;
    }

    intervalRef.current = setInterval(() => {
      setCount((currentCount) => {
        const nextCount = isIncrement ? currentCount + 1 : currentCount - 1;

        const hasReachedStop = isIncrement
          ? nextCount >= countStop
          : nextCount <= countStop;

        if (hasReachedStop) {
          stop();
          return countStop;
        }

        return nextCount;
      });
    }, intervalMs);
  }

  function stop() {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }

  function reset() {
    stop();
    setCount(countStart);
  }

  return { count, start, stop, reset };
};
