import React, { useCallback, useState } from 'react'
import Child from './Child'

const UseCallBackHooks = () => {
    // it will stop the unnecessary function recreation. 
    // reference based
    const[count,setCount]=useState(0)
    console.log("parent")

    const deleteUser=useCallback(()=>{
        console.log("user deleted")
    })
  return (
    <div>
        <h1>useCallbackHook</h1>
        <p>{count}</p>
        <button className='p-5 bg-blue-500 cursor-pointer' onClick={()=>{setCount(count+1)}}>Update</button>
        <Child data={deleteUser}/>
    </div>
  )
}

export default UseCallBackHooks