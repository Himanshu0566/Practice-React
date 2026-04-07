import Card from "./componant/Card";
function App() {
  const myObj = {
    name: "goutam",
  };
  return (
    <>
      <div className="flex flex-row justify-around h-200px w-150px">
        <Card username="goutam" supernman={myObj} />
        <Card username="goutam" supernman={myObj} />
        <Card username="goutam" supernman={myObj} />
      </div>
    </>
  );
}

export default App;
