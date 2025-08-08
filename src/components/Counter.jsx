import React, { useMemo, useState } from "react";

function Counter() {
  const [countA, setCountA] = useState(0);
  const [countB, setCountB] = useState(2);
  const handleCountA = () => {
    setCountA((c) => c + 1);
  };
  const handleCountB = () => {
    setCountB((c) => c + 1);
  };
  const isEven = useMemo(() => {
    let i = 0;
    while (i < 2000000) i++;
    return countA % 2 === 0;
  }, [countA]);
  return (
    <div>
      <button onClick={handleCountA}>countA-{countA}</button>
      <span>{isEven ? "even" : "odd"}</span>
      <button onClick={handleCountB}>countB-{countB}</button>
    </div>
  );
}

export default Counter;
