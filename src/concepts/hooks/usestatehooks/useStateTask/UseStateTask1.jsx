import React, { useState } from "react";
import { IoIosHeartEmpty } from "react-icons/io";
import { IoIosHeart } from "react-icons/io";
import { FaHeartCrack } from "react-icons/fa6";
const UseStateTask1=()=>{
    const [proposal,setProposal]=useState(<IoIosHeartEmpty />)

    const acceptProposal=()=>{
        setProposal(<IoIosHeart fill="red" />)
    }
    const rejectProposal=()=>{
        setProposal(<FaHeartCrack fill="red"/>)
    }
    const reset=()=>{
        setProposal(<IoIosHeartEmpty />)
    }
    return(
        <div className="mainbox">
            <div className="box">
                    <div className="heart">
                        {proposal}
                    </div>

                <div className="btn">
                <button onClick={acceptProposal}>Accept😍</button>
                <button onClick={rejectProposal}>Reject☹️</button>
                <button onClick={reset}>Change your mind</button>
                </div>
            </div>
           
        </div>
    )
}
export default UseStateTask1