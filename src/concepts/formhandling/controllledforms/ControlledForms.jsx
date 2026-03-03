import React, { useState } from 'react'

const ControlledForms = () => {

    //controllled component is when you handle one input field using usestate
    //controledform handling is when you handle more than one input field insidie a component using usestate.
    const [formData,setformData]=useState({
        username:"",
        // email:"",
        // password:"",
        // phoneno:""
    })
    const [errors,setErrors]=useState(null)
    const handleInput=(e)=>{
        const {name,value}=e.target
        setErrors(null)
        setformData({...formData,[name]:value})
    }
    const handleForm=(e)=>{
        e.preventDefault()
        if(!formData.username){
            setErrors(true)
        }
        setformData({
            username:""
        })
        // console.log(formData)
    }
  return (
    <div>
        <form onSubmit={handleForm}>
            <input type="text" placeholder='username' name='username' onChange={handleInput} value={formData.username}/>
            {
                errors?<p style={{color:"red"}}>Username is required <sup>*</sup></p>:""
            }
            {/* <input type="email" placeholder='email' name='email' onChange={handleInput}/>
            <br />
            <input type="password" placeholder='password' name='password' onChange={handleInput}/>
            <br />
            <input type="number" placeholder='phoneno' name='phoneno' onChange={handleInput}/> */}
            <br />
            <button>submit</button>
        </form>
        <h1>{formData.username}</h1>
        {/* // <h1>{formData.email}</h1>
        // <h1>{formData.password}</h1>
        // <h1>{formData.phoneno}</h1> */}

    </div>
  )
}

export default ControlledForms