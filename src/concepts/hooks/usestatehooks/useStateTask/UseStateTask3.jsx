import React, { useState } from "react";
import CardTask3 from "./CardTask3";
import { Atom } from "react-loading-indicators";
const UseStateTask3=()=>{
    const [userData,setUserData]=useState([])
    const [loading,setLoading]=useState(false)
    const fdata=async ()=>{
        setLoading(true)
        try{
            const data= await fetch("https://api.github.com/users")
            const res= await data.json()
            console.log(res)
            setTimeout(()=>{
                setUserData(res)
                setLoading(false)
            },1000)
        }
        catch(error){
            console.log(error)
        }
    }
    const deleteUser=(id)=>{
        const filterUser=userData.filter((ele)=>ele.id !==id)
        setUserData(filterUser)
    }
    return(
        <div className="container">
            <div className="btn">
                <button onClick={fdata}>fetch data</button>
            </div>
            {
                loading?<Atom color="#9f150b" size="medium" text="loading........" textColor="#821010" />
            :<div className="cardpage">
                {
                userData.map((ele)=>{
                    return <CardTask3 userData={ele} deleteUser={deleteUser}/>
                })
            }
            </div>
        }
        </div>
    )
}
export default UseStateTask3