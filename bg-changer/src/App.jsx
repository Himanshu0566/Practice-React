import { useState } from "react";

function App() {
  const [color, setColor] = useState("black");

  return (
    <div
      className="w-full h-screen duration-200"
      style={{ backgroundColor: color }}
    >
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl ">
          <button
            onClick={() => setColor("red")}
            //? onClick expect a function when we right like this onClick={setColor} then it have its refrence but which color if required it should be passed in parameter so if we wright like this onClick={{onClick("red")}} then its get exuted and it it does not expect its return , it expect a function thats why it should be written like this onClick(()=> setColor("red"))
            className=" outline-none px-4 py-2 rounded-full text-white shadow-lg"
            style={{ backgroundColor: "red" }}
          >
            red
          </button>
          <button
            onClick={() => setColor("blue")}
            className=" outline-none px-4 py-2 rounded-full text-white shadow-lg"
            style={{ backgroundColor: "blue" }}
          >
            blue
          </button>
          <button
            onClick={() => setColor("green")}
            className=" outline-none px-4 py-2 rounded-full text-white shadow-lg"
            style={{ backgroundColor: "green" }}
          >
            green
          </button>
          <button
            onClick={() => setColor("violet")}
            className=" outline-none px-4 py-2 rounded-full text-white shadow-lg"
            style={{ backgroundColor: "violet" }}
          >
            violet
          </button>
          <button
            onClick={() => setColor("gray")}
            className=" outline-none px-4 py-2 rounded-full text-white shadow-lg"
            style={{ backgroundColor: "gray" }}
          >
            gray
          </button>
          <button
            onClick={() => setColor("yellow")}
            className=" outline-none px-4 py-2 rounded-full text-white shadow-lg"
            style={{ backgroundColor: "yellow" }}
          >
            yellow
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
