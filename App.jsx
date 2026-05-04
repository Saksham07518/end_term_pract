// create  a conter application with the foloowing features :
// 1. Increment Button
// 2. Decrement button
// 3. Reset Button
// Display the updated count on the screen 

import { useState } from "react";

function App(){

  const [count,setCount] = useState(0);

  function Increment(){
    setCount(count + 1);
  }

  function Decrement(){
    if (count > 0){
    setCount(count - 1);
  }

  }

  function Reset(){
    setCount(0);
  }

  return(
    <>
    <h1>React Counter</h1>
    <h1>{count}</h1>
    <button onClick={Increment}>+</button>
    <button onClick={Decrement}>-</button>
    <button onClick={Reset}>Reset</button>
    </>
  )
}

export default App;