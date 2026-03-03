import React, { useEffect, useState } from 'react'

const UseEffectHooks = () => {
    const fdata=()=>{
        console.log("fdata function")
    }
    const [count,setCount]=useState(0)
    const [val,setValue]=useState(0)
    
    //empty dependency will be used when you want to execute the code only once.
    
    // useEffect(()=>{
    //     fdata()
    // },[])


    // with dependency will execute  each time if the dependency value changes/updates
    // useEffect(()=>{
    //     fdata()
    // },[count,val])

    //useEffect with no dependency will behave like a normal code.
    useEffect(()=>{
      fdata()
    })
  return (
    <div>
        <h2>{count}</h2>
        <p>{val}</p>
        <button onClick={()=>{setCount(count+1)}}>update</button>
        <button onClick={()=>{setValue(val+10)}}>update val</button>
    </div>
  )
}

export default UseEffectHooks