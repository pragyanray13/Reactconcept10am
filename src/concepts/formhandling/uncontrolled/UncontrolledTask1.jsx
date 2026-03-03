import "./task.css"
import CAT from "../../../assets/cat2.png"
import { FaFacebookSquare } from "react-icons/fa"
import { AiFillGoogleSquare } from "react-icons/ai"
import { FaSquareGooglePlus, FaSquareInstagram } from "react-icons/fa6"
import { useRef } from "react"
import { toast } from "react-toastify"
import { BsFillLightningChargeFill } from "react-icons/bs"
const UncontrollledTask1=()=>{
    const userNameRef=useRef(null)
    const passwordRef=useRef(null)
    const formHandle=(e)=>{
        e.preventDefault()
        console.log(e)
        const userName=userNameRef.current.value
        const password=passwordRef.current.value
        if(!userName && !password){
            toast.error("All fields are required",{position:"top-center"})
            return
        }
        else{
            toast.success("Login Successfull",{position:"top-center", draggable: true,})
        }
    }
    return(
        <div className="mainpage">
            <div className="circle1"></div>
            <div className="circle2"></div>
            <div className="login">
                <h1>Login</h1>
                <p>Welcome, You need to login first.</p>
                <form className="form" onSubmit={formHandle}>
                    <input type="text" placeholder="username" ref={userNameRef}/>
                    <br />
                    <input type="text" placeholder="password" ref={passwordRef} />
                    <br />
                    <button >Submit</button>
                </form>
                <a href="">login</a>
                
                <div className="icons">
                    <button><a href=""><FaSquareGooglePlus/> Login with Google</a></button>
                    <button><a href=""><FaFacebookSquare /> Login with facebook</a></button>
                </div>
            </div>
            <div className="image">
                <div className="circle3">
                    <BsFillLightningChargeFill className="power" />
                </div>
                <img src={CAT} alt="hello kitty" />
            </div>
        </div>
    )
}
export default UncontrollledTask1