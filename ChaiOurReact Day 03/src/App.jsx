import { useState } from "react";


function App(){

  const [color, setColor] = useState("red")
  return(
<div className='w-full h-screen flex justify-center  relative' style={{backgroundColor: color}}>
 
<div className="fixed bottom-4 px-3 py-2 rounded-full  flex justify-center flex-wrap bg-white shadow-2xl">
<div className="flex  flex-wrap gap-3">
  <button style={{backgroundColor: "red"}} onClick={() => setColor("red")} className="bg-red-600  py-2 px-3 shadow-2xl cursor-pointer text-white rounded-full">Red</button>
  <button style={{backgroundColor: "yellow"}} onClick={() => setColor("yellow")} className="bg-yellow-500  shadow-2xl cursor-pointer py-2 px-3 text-white rounded-full">Yellow</button>
  <button style={{backgroundColor: "blue"}} onClick={() => setColor("blue")} className="bg-blue-700 shadow-2xl cursor-pointer  py-2 px-3 text-white rounded-full">Blue</button>
  <button style={{backgroundColor: "orange"}} onClick={() => setColor("orange")} className="bg-orange-600 shadow-2xl cursor-pointer  py-2 px-3 text-white rounded-full">Orange</button>
  <button style={{backgroundColor: "green"}} onClick={() => setColor("green")} className="bg-green-500 shadow-2xl cursor-pointer  py-2 px-3 text-white rounded-full">Green</button>
  <button style={{backgroundColor: "white"}} onClick={() => setColor("white")} className="bg-white shadow-2xl cursor-pointer  py-2 px-3 text-black rounded-full">White</button>
  <button style={{backgroundColor: "pink"}} onClick={() => setColor("pink")} className=" shadow-2xl cursor-pointer  py-2 px-3 text-black rounded-full">Pink</button>


</div>
</div>

</div>
  )
}
export default App;