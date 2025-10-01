import  React, { useEffect, useState } from "react";
function Color() {
let [color, setColor] = useState("black");

  useEffect(() => {
    
    document.body.style.backgroundColor = color;
  }, [color]); // color badlega tab background change hoga

  function changeColor(newColor) {
    console.log("Button clicked:", newColor);
    setColor(newColor);
  }

  return (
    <div>
      <h1>Hello World</h1>
      <div id="but">
        <button style={{backgroundColor:"Red"}} onClick={() => changeColor("red")}>Red</button>
        <button style={{backgroundColor:"blue"}} onClick={() => changeColor("blue")}>Blue</button>
        <button style={{backgroundColor:"pink"}} onClick={() => changeColor("pink")}>Pink</button>
        <button style={{backgroundColor:"green"}} onClick={() => changeColor("green")}>Green</button>
      </div>
    </div>
  );
}
export default Color;