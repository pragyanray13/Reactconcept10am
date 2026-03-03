import React, { useState } from 'react'
import Child from './Child'

const ReactMemo = () => {
  const [count,setCount]=useState(0)
  console.log("parent")  
  return (
    <div>
        <h1>ReactMemo</h1>
        <p>{count}</p>
        <button onClick={()=>{setCount(count+1)}} className=' border-blue-500 bg-blue-500'>Update</button>
        <Child name={"leela"}/>
    </div>
  )
}

export default ReactMemo