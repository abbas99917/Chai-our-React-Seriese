import { useCallback, useState,useEffect,useRef } from "react"


const App = () => {

  const [length, setLength] = useState(8)
  const [numberAllowed,setNumberAllowed] = useState(false)
  const [charAllowed,setCharAllowed]= useState(false)
  const [password,setPassowrd] = useState()

  const passwordRef = useRef(null)

  const passGenerator = useCallback(()=>{

    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numberAllowed) str += "123456789"
    if(charAllowed) str += "@#*!{]^&%`~"

    for(let i  = 1; i<= length; i++){
      let char = Math.floor( Math.random()  * str.length + 1)

      pass += str.charAt(char)
    }
    setPassowrd(pass)



  },[length,numberAllowed,charAllowed,setPassowrd])

  const copyToClibboard = useCallback(()=>{

    passwordRef.current?.select()
    // passwordRef.current?.setSelectionRange(0,5) // password range select krta hai k ktna charactor copy krna ahi
    window.navigator.clipboard.writeText(password)
  },[password])

  useEffect(()=>{
    passGenerator()
  },[length,numberAllowed,charAllowed,setPassowrd])
  return (
      <>
      <div className="bg-indigo-950 flex flex-col text-white text-center w-100 p-4">
        <h1>Password Generator</h1>
        
        <div>
          <input type="text" value={password} ref={passwordRef}  placeholder="Password" readOnly className="border p-2" />
        <button className="bg-blue-700 p-2 text-white" onClick={copyToClibboard}>Copy</button>
        </div>
       
    <div className="flex justify-between items-center ">
    <div>
         <input type="range"
          min={6} max={100}
           value={length} 
           onChange={(e) => setLength(e.target.value)}
           className="cursor-pointer" />
        <label >Length: {length}</label>
    </div>

    <div>
          <input type="checkbox"
          defaultChecked={numberAllowed}
          onChange={() =>{setNumberAllowed((prev)=> !prev)}}
          
          />
        <label >Number</label>
    </div>


       <div>
         <input type="checkbox"
         defaultChecked={charAllowed}
         onChange={()=>{setCharAllowed((prev) => !prev)}}     
         />
        <label >Charactor</label>
       </div>
    </div>

      </div>
      </>
  )
}

export default App
