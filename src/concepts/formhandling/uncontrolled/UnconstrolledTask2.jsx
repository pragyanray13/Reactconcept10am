import { useRef, useState } from "react";
import { BiLogoInstagramAlt } from "react-icons/bi";
import { FaFacebook, FaGooglePlus, FaUserCircle } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { toast } from "react-toastify";
import ROMAN from "../../../assets/romanchat.png"

const UncontrollledTask2=()=>{
    const [activeTab,setActiveTab]=useState("intro")

    const firstRef=useRef(null)
    const lastRef=useRef(null)
    const usernameRef=useRef(null)
    const emailRef=useRef(null)
    const passworRef=useRef(null)
    const confirmRef=useRef(null)


    const validatePassword=(password)=>{
        if(password.length <8){
            toast.error("password must be atleast 8 characters")
            return false
        }
        if(! /[A-Z]/.test(password)){
            toast.error("Must contain an uppercase letter")
            return false
        }
        if(! /[a-z]/.test(password)){
            toast.error("must contain a lowercase letter")
            return false
        }
        if(!/[0-9]/.test(password)){
            toast.error("must contain a number")
            return false
        }
        if(!/[!@#$%^&*(),.?":{}|<>]/.test(password)){
            toast.error("must contain a special character")
            return false
        }
        return true
    }
    const formHandle=((e)=>{
        e.preventDefault()
        console.log(e)
        const Firstname=firstRef.current.value
        const lastname=lastRef.current.value
        const username=usernameRef.current.value
        const email=emailRef.current.value
        const password=passworRef.current.value
        const confirmpassword=confirmRef.current.value
        if(!Firstname){
            toast.error("firstname is required",{position:"top-center"})
            return
        }
        if(!lastname){
            toast.error("Lastname is required",{position:"top-center"})
            return
        }
        if(!username){
            toast.error("username is required")
            return
        }
        if(!email){
            toast.error("email is reuired")
            return
        }
        if(!password){
            toast.error("password is required")
            return
        }
        if(!validatePassword(password)){
            passworRef.current.focus()
            return
        }
        if (!confirmpassword) {
            toast.error("confirm password is required");
            confirmRef.current.focus();
            return;
        }
        if (password !== confirmpassword) {
            toast.error("passwords do not match");
            confirmRef.current.focus();
            return;
        }

        toast.success("Registration successfull")

        firstRef.current.value = "";
        lastRef.current.value = "";
        usernameRef.current.value = "";
        emailRef.current.value = "";
        passworRef.current.value = "";
        confirmRef.current.value = "";
    })

    return(
        <div className="mainpage">
            
            <div className="card">
                <div className={`profile ${activeTab==="intro"?"show":""}`}>
                    <img src={ROMAN} alt="" />
                    <p>Romanchat is a modern social platform designed to help you connect, chat, and build meaningful relationships. Discover new people, share moments, and start conversations that matter — all in a safe, simple, and beautiful experience made just for you.</p>
                    <button className="btn" onClick={()=>setActiveTab("register")}>Get Started</button>
                </div>
                <div className={`register ${activeTab==="register"?"show":""}`}>
                    <h2>Register</h2>
                    <p>Create your account. It's free and takes only few minutes.</p>
                    <form className="forms" onSubmit={formHandle}>
                        <div className="wrapper">
                            <input type="text" placeholder="Firstname" ref={firstRef}/> 
                        </div>
                        <div className="wrapper">
                            <input type="text" placeholder="Lastname" ref={lastRef}/>
                        </div>
                        <div className="wrapper">
                        <FaUserCircle className="icon" />
                        <input type="text" placeholder="Username" ref={usernameRef}/>
                        </div>
                        <div className="wrapper">
                            <MdEmail className="icon"/>
                            <input type="email" placeholder="Email" ref={emailRef}/>
                        </div>
                        <div className="wrapper">
                            <RiLockPasswordFill className="icon"/>
                            <input type="password" placeholder="Password" ref={passworRef} />
                        </div>
                        <div className="wrapper">
                            <RiLockPasswordFill className="icon" />
                            <input type="password" placeholder="Confirm Password" ref={confirmRef}/>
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
export default UncontrollledTask2