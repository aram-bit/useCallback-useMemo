import React, { useState } from "react";
import Title from "./Title";
import Count from "./Count";
import Button from "./Button";

function ParentComponents() {
  const [age, setAge] = useState(0);
  const [score, setScore] = useState(0);
  return (
    <div>
      <Title/>
      <Count text="age" count={age} />
      <Button handleClick={() => {setAge(a=>a+1)}}>Age</Button>
      <Count text="score" count={score} />

      <Button handleClick={() => {setScore(s=>s+1)}}>Score</Button>
    </div>
  );
}

export default ParentComponents;
