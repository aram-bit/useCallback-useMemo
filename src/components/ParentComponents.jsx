import React, { useCallback, useState } from "react";
import Title from "./Title";
import Count from "./Count";
import Button from "./Button";

function ParentComponents() {
  const [age, setAge] = useState(0);
  const [score, setScore] = useState(0);
  const ageHandler = useCallback(() => {
    setAge((age) => age + 1);
  }, [age]);
  const scoreHandler = useCallback(() => {
    setScore((score) => score + 1);
  }, [score]);
  return (
    <div>
      <Title />
      <Count text="age" count={age} />
      <Button handleClick={ageHandler}>Age</Button>
      <Count text="score" count={score} />

      <Button handleClick={scoreHandler}>Score</Button>
    </div>
  );
}

export default ParentComponents;
