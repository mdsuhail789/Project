import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import Color from "./src/component/Color.js"; 

function App() {
  // yaha state banate hain
  const [count, setCount] = useState(0);

  // increment function component ke andar hona chahiye
  function increment() {
    setCount(count + 1);
  }

  return (
    <>
      <div className="counter">
        <h1>Color Changes {count}</h1>
        <div className="btn">
          <button onClick={increment}>Increment</button>
        </div>
      </div>

      {/* Color component */}
      <Color />
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

