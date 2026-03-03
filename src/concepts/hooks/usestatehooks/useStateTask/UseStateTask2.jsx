import React, { useState } from "react";
import CAT from "../../../../assets/cat.jpg"
import { FiEdit3 } from "react-icons/fi";
import { CiCircleMinus } from "react-icons/ci";
import { CiCirclePlus } from "react-icons/ci";
const UseStateTask2=()=>{
    // const [Name,setName]=useState("Pragyan")
    // const newName=()=>{
    //     setName(prompt("Enter your name"))
    // }

    // const [age, setAge] = useState(22);
    // const older=()=>{
    //     setAge(age+1)
    // }
    // const younger=()=>{
    //     setAge(age-1)
    // }

    // const [gender, setGender] = useState("Female");
    // const [email, setEmail] = useState("pragyan@gmail.com");
    // const [phone, setPhone] = useState("9876543210");
    // const [blood, setBlood] = useState("O+");
    // const [loc, setLocation] = useState("Bhubaneswar");


    const [userData,setUserData]=useState({
        username:"pragyan",
        age:22,
        gender:"female",
        loc:"bhubaneswar",
        email:"pragyan@gmail.com",
        phone:1233456789,
        b_group:"B+"
    })
    const {username,age,gender,loc,email,b_group}=userData
    const updateName=()=>{
        const newvalue=prompt("enter your name")
        setUserData({...userData,username:newvalue})
    }
    const updateAge=()=>{
        const newAge=Number(prompt("enter your age:"))
        setUserData({...userData,age:newAge})
    }
    return(
        <div className="card"> 
           <div className="profile">
            
            </div> 
            <div className="details">
                <h2>{username}<FiEdit3 onClick={updateName}/></h2>
                <p>{age}</p>
            </div>
        </div>
    )
    // return(
    //     <div className="main">
    //         <div className="card">
    //             <div className="profile">
    //                 <img src={CAT} alt="profile" />
    //             </div>
    //             <div className="details">
    //                 {/* <h2>Name: {Name} <button onClick={newName}><FiEdit3 /></button></h2>
    //                 <p><b>Age:</b> {age} <button onClick={older} style={{ marginLeft: "10px" }}><CiCirclePlus  size={15}/></button>
    //                 <button onClick={younger}style={{ marginLeft: "10px" }}><CiCircleMinus size={15} /></button>
    //                 </p>
    //                 <p><b>Gender:</b> {gender}
    //                 <label style={{ marginLeft: "10px" }}>
    //                 <input
    //                     type="radio"
    //                     name="gender"
    //                     onClick={() => setGender("Male")}
    //                   />
    //                   M
    //                 </label>
                        
    //                 <label style={{ marginLeft: "10px" }}>
    //                   <input
    //                     type="radio"
    //                     name="gender"
    //                     onClick={() => setGender("Female")}
    //                   />
    //                   F
    //                 </label>
    //                 </p>
                    
    //                 <p><b>Email:</b>{email} <button onClick={()=>{setEmail(prompt("enter your mail"))}}><FiEdit3 /></button></p>
    //                 <p><b>Phn:</b> {phone} <button onClick={()=>{setPhone(prompt("enter new number"))}}><FiEdit3 /></button></p> */}
    //                 <h2>{username}<FiEdit3 onClick={updateName} /></h2>


    //             </div>
    //             <div className="foot">
    //                 <p style={{fontSize:"15px"}}>🩸: {blood} <button onClick={()=>{setBlood(prompt("enter your blood group"))}}><FiEdit3 /></button></p>
    //                 <p>📍: {loc} <button onClick={()=>{setLocation(prompt("enter your location:"))}}><FiEdit3 /></button></p>
    //             </div>
    //         </div>

    //     </div>
    // )
}
export default UseStateTask2