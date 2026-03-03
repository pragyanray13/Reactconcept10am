import React, { useState } from "react";
const UseStateCase1=()=>{
    const [count,setCount]=useState(0)
    console.log(count)
    // setCount(count+1)

    return(
        <div>
            <h1>{count}</h1>
            <button onClick={setCount(count+1)}>click</button>
        </div>
    )
}
export default UseStateCase1