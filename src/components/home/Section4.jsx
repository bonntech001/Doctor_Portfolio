import React from 'react'
import { FaUserDoctor } from "react-icons/fa6";
import { IoPeople } from "react-icons/io5";
import { LuDot } from "react-icons/lu";
import { FaEarthAfrica } from "react-icons/fa6";
import { IoMdPerson } from "react-icons/io";


const Section4 = () => {
  return (
    <div className='mt-5  h-160px'>

        <div className='flex items-center justify-center h-20 bg-black'>

            <button className=' bg-[#364F59] text-[#5B8291] p-2 rounded-lg'>Read More</button>
        </div>

        <div className='h-screen bg-[url("public/home2.jpg")] bg-cover bg-center text-white flex flex-col sm:flex-row justify-around items-center md:text-4xl text-2xl p-5  ' >

           <div className='flex flex-col items-center gap-5   '>

            <p className='text-9xl'><FaUserDoctor  /></p>
            <p>28+ Years</p>
            <p>Clinical Experience</p>


           </div>


           <div className='flex flex-col items-center  gap-5'>
            <p className='text-9xl'  ><IoMdPerson /></p>
            <p>50,000+</p>
            <p>Pediatric Patients</p>
            
           </div>


           <div className='flex flex-col items-center  gap-5'>
            <p className='text-9xl' ><FaEarthAfrica /></p>
            <p>3 Countries</p>

            <p className='flex'>India<LuDot />Kuwait<LuDot />UAE</p>
           </div>

        </div>
      
    </div>
  )
}

export default Section4
