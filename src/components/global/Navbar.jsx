import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { RxHamburgerMenu } from "react-icons/rx";
import { RxCross2 } from "react-icons/rx";

const Navbar = () => {

  const [isOpen,setIsOpen]=useState(false)

  const handleToggle=()=>{
    setIsOpen(!isOpen)

  }
  return (
    <div className="relative   pt-5 pb-5">

        <div className='flex justify-between items-center'>
       
         <img src="public/Group1.png" alt="" className='w-5/7 md:w-3/12' />
        


        <div className='hidden md:flex gap-10 mr-5 '>
       <Link to={"/"} className='text-[#5B8291] hidden sm:block'>Home</Link>
       <Link to={"/about"} className='text-[#5B8291] hidden sm:block' >About</Link>
       <Link to={"/services" }className='text-[#5B8291] hidden sm:block'>Services</Link>
       <Link to={"/contact"} className='text-[#5B8291] hidden sm:block'>Contact</Link>
        </div>

        <button onClick={handleToggle} className='md:hidden text-[30px] mr-5 '>
          {isOpen?<RxCross2 />:<RxHamburgerMenu />}

        </button>

        </div>



       {isOpen &&(
         <div className=' gap-10 absolute right-0 h-screen bg-white w-1/3 sm:w-1/6 p-5 flex flex-col md:hidden'>
       <Link to={"/"} className='text-[#5B8291] '>Home</Link>
       <Link to={"/about"} className='text-[#5B8291] ' >About</Link>
       <Link to={"/services" }className='text-[#5B8291] '>Services</Link>
       <Link to={"/contact"} className='text-[#5B8291] '>Contact</Link>
        </div>

       )}
      
    </div>
  )
}

export default Navbar
