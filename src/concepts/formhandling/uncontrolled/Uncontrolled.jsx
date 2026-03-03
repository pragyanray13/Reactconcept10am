import { useRef } from "react"
import { toast } from "react-toastify"
const Uncontrolled=()=>{

    //return is used to stop the entire execution of the function
    const usernameRef=useRef(null)
    const passwordRef=useRef(null)
    const maleRef=useRef(null)
    const femaleRef=useRef(null)
    const othersRef=useRef(null)
    const formHandle=(e)=>{
        e.preventDefault()
        console.log(e)
        const userName=usernameRef.current.value
        const password=passwordRef.current.value
        // const male=maleRef.current.checked
        // const female=femaleRef.current.checked
        // const others=othersRef.current.checked
        const gender=(maleRef.current.checked)?"male":(femaleRef.current.checked)?
        "female":(othersRef.current.checked)?"others":null
        if(!userName){
            toast.error("Username is required",{position:"top-center"})
            return
        }
        if(!password){
            toast.error("Password is required",{position:"top-center"})
            return
        }
        if (!gender) {
        toast.error("Please select gender");
        return;
        }
        console.log(gender)
        const data={
            userName,password,gender
        }
        localStorage.setItem("details",JSON.stringify(data))
        toast.success("register successfull")
        usernameRef.current.value=""
        passwordRef.current.value=""
        maleRef.current.checked = false;
        femaleRef.current.checked = false;
        othersRef.current.checked = false;

    }
    return(
        <>
          <form onSubmit={formHandle}>
            <input type="text" placeholder="Enter your name" ref={usernameRef}/>
            <br />
            <input type="password" placeholder="enter your password" ref={passwordRef} />
            <br />
            <label htmlFor="male">
                <input type="radio" value="male" id="male" name="gender" ref={maleRef}/>male
            </label>
            <label htmlFor="female">
                <input type="radio" value="female" id="female" name="gender" ref={femaleRef}/>female
            </label>
            <label htmlFor="others">
                <input type="radio" value="others" id="others" name="gender" ref={othersRef}/>others
            </label>
            <button>Submit</button>
            </form>  
        </>
    )
}
export default Uncontrolled