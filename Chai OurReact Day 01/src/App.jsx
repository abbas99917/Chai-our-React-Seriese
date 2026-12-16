import { useState } from "react";




function App(){
const [count,setCount] = useState(0)


function handleIncrease(){
  if(count < 20){
    setCount(count + 1)
  }
}

function handleDecrease(){
  if(count > 0){
    setCount(count -1)
  }
}

return(
  <div>
    <p>{count}</p>
    <button onClick={handleIncrease}>Increase</button>
    <button onClick={handleDecrease}>decrease</button>
  </div>
)
}
export default App;