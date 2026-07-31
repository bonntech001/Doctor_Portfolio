import React from 'react'
import { FaLongArrowAltRight } from "react-icons/fa";


const Section6 = () => {
  return (
    <div>

        <div className=' flex flex-col sm:flex-row justify-around  h-50 items-center bg-[#D9D9D9] mb-10  '>
          
          <p className='text-[#5B8291] text-lg text-shadow-2xs'>In case of EMERGENCY, call +91 9701757017</p>

          <button className=' flex bg-[#2E424D] text-[#98DAD9] p-2 gap-2'>
           <p>OR SEND US MESSAGE </p> 
           <div className='flex items-center text-2xl'>
            <FaLongArrowAltRight />
           </div>
          </button>

        </div>
      
    </div>
  )
}

export default Section6
