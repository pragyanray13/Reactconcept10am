import { useRef, useState } from "react"

const UseRefHookHome=()=>{

    //useRef is used to target an element on the real dom directly to update the component without re-rendering.

    // const [text,setText]=useState("sundari")

    const nameRef=useRef()
    const updateName=()=>{
        nameRef.current.innerText="leela"
    }
    console.log("hii")
    return (
        <div>
            {/* <h1>{text}</h1>
             <button onClick={()=>{setText("lela")}}>update name</button> */}

             <h1 ref={nameRef}>sundari</h1>
             <button onClick={updateName}>update name</button>
        </div>
    )
}
export default UseRefHookHome