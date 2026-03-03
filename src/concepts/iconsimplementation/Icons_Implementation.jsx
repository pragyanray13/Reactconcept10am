import React from "react";
import { FaHome } from "react-icons/fa";
import { CiHome } from "react-icons/ci";
import SUNDARI from "../../assets/sundari.jpg"
const Icons_Implementation=()=>{
    return(
        <div>
            <FaHome size={70}  color="green" />
            <CiHome size={50} fill="green" color="red"/>
            <img src={SUNDARI} alt="" width={300} height={300}/>
        </div>
    )
}
export default Icons_Implementation