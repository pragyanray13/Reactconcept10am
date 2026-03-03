import React, { useState } from 'react'

const ControlledForm2 = () => {
    const [formData,setformData]=useState({
        username:"",
        email:"",
        password:"",
        course:"",
        gender:""
    })
    const {username,email,password,course,gender}=formData
    const handleInput=(e)=>{
        const {name,value}=e.target
        setformData({...formData,[name]:value})
    }
    const handleForm=(e)=>{
        e.preventDefault()
        //!write a logic to sen d the data to backend
        console.log(formData)
        setformData({
            username:"",
            email:"",
            password:"",
            course:"",
            gender:""
        })
    }
    
  return (
    <div>
        <form onSubmit={handleForm}>
            <div>
                <input type="text" placeholder='your username' name='username' onChange={handleInput} value={username}/>
            </div>
            <div>
                <input type="email" placeholder='your email' name='email' onChange={handleInput} value={email}/>
            </div>
            <div>
                <input type="password" placeholder='your password' name='password' onChange={handleInput} value={password}/>
            </div>
            <label htmlFor="">Course</label>
            <select name="course" onChange={handleInput} value={course}>
                <option value="" selected={!course?true:false}></option>
                <option value="B.Tech">B.Tech</option>
                <option value="B.Sc">B.Sc</option>
                <option value="MCA">MCA</option>
            </select>
            <label htmlFor="">Gender</label>
            <input type="radio" name='gender' value={gender} onChange={handleInput}/>Male
            <input type="radio" name='gender' value={gender} onChange={handleInput}/>Female
            <button>Submit</button>
        </form>
    </div>
  )
}

export default ControlledForm2