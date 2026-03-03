import React, { useState } from 'react';
import { IoIosEye, IoIosEyeOff } from 'react-icons/io';
import { IoEyeOutline } from 'react-icons/io5';
import { Form, Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [passwordIcon,setPasswordIcon]=useState(false)

  const navigate=useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]:value
    })
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("jwt_token", JSON.stringify("hdwijwhddhhwi"))
    navigate("/dashboard")
  }
  return (  
    <div className="w-screen h-screen flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-[350px] h-[350px] bg-gray-100 flex flex-col items-center gap-6 rounded-lg p-4"
      >
        <h1 className="text-xl font-bold font-sans">Login</h1>

        <div>
            <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-70 h-10 py-10 border-2 rounded"
          value={formData.email}
          onChange={handleChange}
        />
        </div>

        <div className='relative'>
            <input
          type={passwordIcon?"text":"password"}
          name="password"
          placeholder="Password"
          className="w-70 h-10 p-2 border-2 rounded"
          value={formData.password}
          onChange={handleChange}
        />
        <div className='p-1 absolute  absolute top-3 right-2 flex items-center justify-center' onClick={()=>setPasswordIcon(!passwordIcon)}>
            {
                passwordIcon?<IoIosEyeOff size={20}/>:<IoIosEye size={20} />
            }
        </div>
        </div>

        <button
          type="submit"
          className="w-40 h-10 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        >
          Login
        </button>

        <p className="text-sm">
          Don't have an account?
          <span className='text-cyan-600 hover:underline cursor-pointer'>
            <Link to="/dashboard">Sign up</Link>
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login