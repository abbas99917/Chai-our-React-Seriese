import { useState , useCallback, useRef, useEffect} from "react";

const PasswordInput = () => {

    const [length,setLength] = useState(0)
    const [charAllowed,setCharAllowed] = useState(false)
    const [numberAllowed,setNumberAllowed] = useState(false)
    const [password,setPassword] = useState()

    const generatePassword = useCallback(()=>{
        let pas = ""
        let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

        if(numberAllowed) str +="0123456789"
        if(charAllowed) str += "@#&^%[)!~`>?/)"

        for(let i = 1; i<length; i++){
          let char = Math.floor(Math.random() * str.length + 1)
          pas += str.charAt(char)
        }
        setPassword(pas)
    },[length,charAllowed,numberAllowed,setPassword])

    useEffect(()=>{
      generatePassword()
    },[length,charAllowed,numberAllowed,setPassword])

    // copytoclibbord
const passwordRef = useRef(null)
   const CopyToClibboard = useCallback(()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
   },[])
  return (
  <>
    <div className="min-h-screen   flex justify-center items-center p-4">

      <div className="bg-indigo-950 w-full max-w-lg p-8 rounded-2xl shadow-2xl border border-indigo-800">

        <h1 className="text-3xl font-bold text-white text-center mb-8">
          Password Generator
        </h1>

        <div className="flex gap-2 mb-8">
          <input
           type="text"
           value={password}
           ref={passwordRef}
           readOnly

            className="border border-indigo-700 bg-slate-900 text-white p-3 rounded-lg w-full outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            className="bg-blue-600 cursor-pointer hover:bg-blue-700 active:scale-95 transition-all px-6 rounded-lg text-white font-semibold" onClick={CopyToClibboard}
            >
        
            Copy
          </button>
        </div>

        <div className="flex flex-col gap-6 text-white">

          <div className="flex items-center gap-4">
            <input
              type="range"
             value={length}
             min={0}
             max={100}
             onChange={(e) => setLength(e.target.value)}
              className="w-full accent-blue-500 cursor-pointer"
            />

            <label className="font-semibold whitespace-nowrap text-blue-300">
              Length: {length}
            </label>
          </div>

          <div className="flex justify-between items-center">

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
               value={numberAllowed}
               onChange={() =>setNumberAllowed((prev) => !prev)}
                className="w-4 h-4 accent-blue-500 cursor-pointer"
              />
              <span>Numbers</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
               value={charAllowed}
               onChange={()=> setCharAllowed((prev)=> !prev)}
                className="w-4 h-4 accent-blue-500 cursor-pointer"
              />
              <span>Characters</span>
            </label>

          </div>

        </div>
      </div>
    </div>
  </>
)
}

export default PasswordInput;
