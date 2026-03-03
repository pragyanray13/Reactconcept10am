import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <div className='w-screen h-19.5 flex items-center justify-around bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 ... p-3.5 '>
        <div className='w-[15%] text-2xl font-serif'>LOGO</div>
        <ul className='w-[45%] h-full flex items-center justify-around'>
          <li className='p-2 hover:bg-cyan-100 rounded-lg font-bold cursor-pointer'><Link to="/Home">Home</Link></li>
          <li className='p-2 hover:bg-cyan-100 rounded-lg font-bold cursor-pointer'><Link to="/About">About</Link></li>
          <li className='p-2 hover:bg-cyan-100 rounded-lg font-bold cursor-pointer'><Link to="/Projects">Projects</Link></li>
          <li className='p-2 hover:bg-cyan-100 rounded-lg font-bold cursor-pointer'><Link to="/Contact">Contact</Link></li>
        </ul>
        <button className=' bg-amber-300 rounded-lg px-3 py-5 h-10 w-15'><Link to="/login">Login</Link></button>
    </div>
  )
}

export default Navbar