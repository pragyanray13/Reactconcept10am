import React from "react"
import Child from "./Child"

const Parent=()=>{
    return(
        <div id="parent" className="parent">
            <Child name="kavya" age={22} email="kavya@gmail.com"/> 
            <Child name="sheela" age={22} email="sheelsa@gmail.com"/> 
            <Child name="mala" age={22} email="mala@gmail.com"/>

        </div>
    ) 
}
export default Parent