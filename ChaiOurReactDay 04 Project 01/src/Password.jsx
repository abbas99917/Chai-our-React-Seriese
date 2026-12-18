import React, { useState } from 'react'

const Password = () => {
const [password,setPassword] = useState("")
const [length, setLenght] = useState("")
const [charAllowd,setCharAllowd] = useState("")



  return (
    <div className="w-full max-w-120 text-white px-4 m-12 gap-3 rounded-sm py-3 flex-col justify-center items-center  mx-auto bg-blue-950 flex ">
        <h1 className='text-3xl text-center'>Password Generator</h1>

    <div className='flex '>
        <input type="text"
        placeholder='Password'
        className='border-1 w-100 outline-none px-3 rounded-sm py-1'
        />
        <button className='bg-blue-600 rounded-sm text-white px-3 py-1'>Copy</button>

    </div>
    <div className='flex justify-between gap-5 items-center'>

    <div>
    <input type="range"  />
    <label >length {8}</label>
    </div>

    <div>
    <input type="checkbox" />
    <label htmlFor="">Number</label>
    </div>

    <div>
    <input type="checkbox" />
    <label htmlFor="">Charactor</label>
    </div>
    </div>
    </div>
  )
}

export default Password
