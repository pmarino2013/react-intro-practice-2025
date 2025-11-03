import React, { useState } from "react";
import ButtonPropsApp from "./ButtonPropsApp";

const CouterApp = () => {
  const [counter, setCounter] = useState(0);

  const increment = () => {
    setCounter(counter + 1);
  };
  const decrement = () => setCounter(counter - 1);
  const reset = () => setCounter(0);

  return (
    <div className="contador-container">
      <h2>{counter}</h2>
      <div>
        <ButtonPropsApp action={increment} title="+ 1" />
        <ButtonPropsApp action={reset} title="Reset" />
        <ButtonPropsApp action={decrement} title="- 1" />
      </div>
    </div>
  );
};

export default CouterApp;
