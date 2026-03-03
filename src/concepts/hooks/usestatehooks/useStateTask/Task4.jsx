import React, { useState } from "react";
import Card4 from "./Card4";
import { Atom } from "react-loading-indicators";
const Task4=()=>{
    const [userData,setUserData]=useState([])
    const [loading,setLoading]=useState(false)
    const fdata=async ()=>{
        setLoading(true)
        try{
            const data= await fetch("https://fakestoreapi.com/products")
            const res= await data.json()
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
            <button onClick={fdata} className="btn">Fetch Data</button>

            {/* conditional rendering if the loading is true show the loader else show the cards */}

            {       
                loading?<Atom color="#9f150b" size="medium" text="loading........" textColor="#1e1c1c" />:
                <div className="cardpage">
                {
                userData.map((ele)=>{
                    return  <Card4 userData={ele} key={ele.id} deleteUser={deleteUser}/>
                })
                }
            </div>
            }
        </div>
    )
}
export default Task4