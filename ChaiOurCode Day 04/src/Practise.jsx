import React, { useCallback, useState } from 'react'

const Practise = () => {

    const [count,setCount] = useState(0)


const increaseCount = useCallback(() => {

    setCount(prevCount => prevCount + 1)

}, []);

    return(
        <>
        <h1>{count}</h1>
        <button onClick={increaseCount}>increase</button>
        </>
    )
}

export default Practise
