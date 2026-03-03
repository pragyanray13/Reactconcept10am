import React, { useRef } from "react"
import "./userefhook.css"
const UserRefHookTask1=()=>{

    const themeRef=useRef()
    const changeTheme=()=>{
        themeRef.current.classList.toggle("dark")
    }
    return(
        <div className="homepage" ref={themeRef}> 
            <button onClick={changeTheme}>Theme</button>
            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. 
                Illo amet architecto atque, molestias error culpa, 
                quaerat sint tenetur perferendis laborum deserunt dicta, 
                optio recusandae aut vero accusantium temporibus officia eveniet!</p>
        </div>
    )
}
export default UserRefHookTask1