import { useState } from "react";
import Nav from "./assets/components/Nav";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="container">
        <h2>{count}</h2>
        <button className="bold" onClick={() => setCount(count + 1)}>click-1</button>
        <button className="bold2" onClick={() => setCount(count - 1)}>click-2</button>
      </div>
      <Nav/>
    </>
  );
}

export default App;