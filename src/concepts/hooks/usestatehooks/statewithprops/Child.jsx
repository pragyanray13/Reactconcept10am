import React from "react";
const Child=({count,setCount})=>{
    console.log("child")
    return(
        <div>
            <h1>{count} in child</h1>
            <button onClick={()=>{setCount(count+1)}}>update from child</button>
        </div>
    )
}
export default Child