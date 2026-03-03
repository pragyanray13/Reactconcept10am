import React, { useState } from 'react'
import ROMAN from "../../../assets/romanchat.png"
import "./controlled.css"
import { FaFacebook, FaGooglePlus } from 'react-icons/fa6'
import { BiLogoInstagramAlt } from 'react-icons/bi'
import { RiLockPasswordFill } from 'react-icons/ri'
import { MdEmail } from 'react-icons/md'
import { FaUserCircle } from 'react-icons/fa'
import { toast } from 'react-toastify'
const ControlledTask1 = () => {
    const [formData,setformData]=useState({
        firstName:"",
        lastName:"",
        userName:"",
        email:"",
        password:"",
        confirmPassword:""
    })
    const [errors,setErrors]=useState(null)
    const handleInput=(e)=>{
        const {name,value}=e.target
        setErrors(null)
        setformData({...formData,[name]:value})
    }
    const isStrongPassword = (password) => {
    return (
      password.length >= 8 &&
      /[A-Z]/.test(password) &&
      /[a-z]/.test(password) &&
      /\d/.test(password) &&
      /[@$!%*?&]/.test(password)
    );
    };
    const handleForm=(e)=>{
        e.preventDefault()
        if(!formData.firstName ||
            !formData.lastName ||
            !formData.userName ||
            !formData.email ||
            !formData.password ||
            !formData.confirmPassword
        ){
            setErrors("* All fields are required")
            return
        }
        if (!isStrongPassword(formData.password)) {
      setErrors(
        "Password must be at least 8 characters and include uppercase, lowercase, number & special character"
      );
      return;
    }
        if (formData.password !== formData.confirmPassword) {
      setErrors("Passwords do not match");
      return;
    }
    toast.success("🎉 Registration successful!");
        setformData({
            firstName:"",
            lastName:"",
            userName:"",
            email:"",
            password:"",
            confirmPassword:""
        })
        console.log(formData)
    }
  return (
    <div className='mainpage'>
        <div className="card">
            <div className='profile'>
                <img src={ROMAN} alt="" />
                <p>Romanchat is a modern social platform designed to help you connect, chat, and build meaningful relationships. Discover new people, share moments, and start conversations that matter — all in a safe, simple, and beautiful experience made just for you.</p>
                <button className="btn">Get Started</button>
            </div>
            <div className='register'>
                    <h2>Register</h2>
                    <p>Create your account. It's free and takes only few minutes.</p>
                    {errors && <p style={{ color: "red", marginBottom: "10px" }}>{errors}</p>}
                    <form className="forms" onSubmit={handleForm}>
                        <div className="wrapper">
                            <input type="text" placeholder="Firstname" name='firstName' onChange={handleInput} value={formData.firstName}/> 
                            {/* {
                                errors?<p style={{color:"red"}}>firstName is required <sup>*</sup></p>:""
                            } */}
                        </div>
                        <div className="wrapper">
                            <input type="text" placeholder="Lastname" name='lastName' onChange={handleInput} value={formData.lastName}/>
                            {/* {
                                errors?<p style={{color:"red"}}>lastName is required <sup>*</sup></p>:""
                            } */}
                        </div>
                        <div className="wrapper">
                        <FaUserCircle className="icon" />
                        <input type="text" placeholder="Username" name='userName' onChange={handleInput} value={formData.userName}/>
                            {/* {
                                errors?<p style={{color:"red"}}>userName is required <sup>*</sup></p>:""
                            } */}
                        </div>
                        <div className="wrapper">
                            <MdEmail className="icon"/>
                            <input type="email" placeholder="Email" name='email' onChange={handleInput} value={formData.email}/>
                            {/* {
                                errors?<p style={{color:"red"}}>email is required <sup>*</sup></p>:""
                            } */}
                        </div>
                        <div className="wrapper">
                            <RiLockPasswordFill className="icon"/>
                            <input type="password" placeholder="Password" name='password' onChange={handleInput} value={formData.password}/>
                            {/* {
                                errors?<p style={{color:"red"}}>password is required <sup>*</sup></p>:""
                            } */}
                        </div>
                        <div className="wrapper">
                            <RiLockPasswordFill className="icon" />
                            <input type="password" placeholder="Confirm Password" name='confirmPassword' onChange={handleInput} value={formData.confirmPassword}/>
                        </div>
                        <div className="form-check">
                            <input className="form-check-input" type="checkbox" value="" id="" />
                            <label className="form-check-label" htmlFor=""> I accept the terms & policies. </label>
                        </div>
                        <p className="para"><span>Already a member?</span><a href=""> SignIn</a><button className="btn">Sign Up</button></p>
                    </form>
                    
                    <div className="divider">
                        <span></span>
                        <p>Or sign up with</p>
                        <span></span>
                    </div>
                    <div className="social">
                        <FaGooglePlus/>
                        <FaFacebook/>
                        <BiLogoInstagramAlt/>
                    </div>
                </div>
            </div>
    </div>
  )
}

export default ControlledTask1