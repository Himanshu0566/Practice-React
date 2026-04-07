import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  //? useState returns an array with exactly two values:

  //? 1) The current state. During the first render, it will match the initialState you have passed.
  //? 2) The set function that lets you update the state to a different value and trigger a re-render.

  const addCount = () => {
    setCount(count + 1);
  };
  const removeCount = () => {
    if (count > 0) {
      setCount(count - 1);
    } else count == 0;
  };

  return (
    <>
      <div id="body">
        <h1>Self Hook</h1>
        <h2>Counter value:{count}</h2>
        <button id="incre" onClick={addCount}>
          Increse
        </button>
        <br />
        <button id="decre" onClick={removeCount}>
          Decrese
        </button>
      </div>
    </>
  );
}

export default App;
