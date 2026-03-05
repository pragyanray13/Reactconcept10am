import React from 'react'
import { FaFile, FaHome, FaUser } from 'react-icons/fa'
import { MdCall } from 'react-icons/md'
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
  const listitems=[
        {
            id:1,
            item:"home",
            icon:<FaHome />,
            path:"/home"
        },
        {
            id:2,
            item:"about",
            icon:<FaUser />,
            path:"/about"
        },
        {
            id:3,
            item:"contact",
            icon:<MdCall />,
            path:"/contact"
        },
        {
            id:4,
            item:"help",
            icon:<FaFile />,
            path:"/help"
        },
    ]
  return (
    <div className='w-screen h-19.5 flex items-center justify-around h-14 bg-linear-65 from-purple-500 to-pink-500'>
        <div className='w-[15%] h-full flex items-center justify-center text-3xl font-extrabold font-sans tracking-widest'>LOGO</div>
        <ul className='w-[45%] h-full flex items-center justify-around capitalize font-bold text-md'>
            {
                listitems.map((ele)=>{
                    return(
                        <li key={ele.id} className='p-1 hover:bg-amber-300 rounded-sm hover:underline '><NavLink to={ele.path} className='flex items-center gap-2'>{ele.icon}{ele.item}</NavLink></li>
                    )
                })
            }
        </ul>
        <button className='h-8 w-14 bg-amber-200 rounded-md'><Link to="/login">Login</Link></button>
    </div>
  )
}

export default Navbar