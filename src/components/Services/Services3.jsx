import React from 'react'
import { BiCapsule } from "react-icons/bi";
import { BiInjection } from "react-icons/bi";
import { LuBrain } from "react-icons/lu";
import { PiHeartbeat } from "react-icons/pi";
import { FaClinicMedical } from "react-icons/fa";
import { FaPeopleGroup } from "react-icons/fa6";
import { GiDna1 } from "react-icons/gi";
import { PiEyeClosedDuotone } from "react-icons/pi";
import { GiFirstAidKit } from "react-icons/gi";



const Services3 = () => {
  return (
    <div>
      
         <div className='flex flex-col items-center text-center bg-[#F9FCFF] '>

          
 
            <div className=' flex  flex-col w-7/10  gap-10 '> 

                <div className='sm:flex flex flex-col sm:flex-row w-1/1 items-center md:justify-between gap-10'>


                    <div className='w-5/7 md:w-2/7 rounded-md  '>
                        <p className='flex justify-center text-6xl p-3 text-[#0086FF] '><BiCapsule /></p>
                        <p className='text-2xl font-bold pb-2 '>Dentistry</p>
                        <p className=''>Get consultation Form our Dentistry team</p>
                    </div>




                    <div className=' w-5/7 md:w-2/7 rounded-md '>
                    <p className='flex justify-center text-6xl p-3 text-[#0086FF] '><BiInjection /></p>
                    <p className='text-2xl font-bold pb-2'>General Diagnosis</p>
                    <p className=''>Get consultation form our General </p>
                    <p className=''>Diagnosis team</p>
                    
                    </div>



                    <div className='  w-5/7 md:w-2/7  rounded-md '>
                    <p className='flex justify-center text-6xl p-3 text-[#0086FF] ' ><LuBrain /></p>
                    <p className='text-2xl font-bold pb-2'>Neuro Surgery</p>
                    <p className=''>Get consultation form ourNeuro</p>
                    <p className=''> Surgery team</p>
                    </div>


                    
                </div>


                {/* 2nd lamw */}
                <div className='sm:flex flex flex-col sm:flex-row w-1/1 items-center md:justify-between gap-10'>


                    <div className=' w-5/7 md:w-2/7  rounded-md  '>
                        <p className='flex justify-center text-7xl p-3 text-[#0086FF] '><PiHeartbeat /></p>
                        <p className='text-2xl font-bold pb-2'>Cardiology</p>
                        <p className=''>Get consultation Form our Cardiology team</p>
                    </div>




                    <div className=' w-5/7 md:w-2/7  rounded-md '>
                    <p className='flex justify-center text-6xl p-3 text-[#0086FF] '><FaClinicMedical /></p>
                    <p className='text-2xl font-bold pb-2'>Pharmacy</p>
                    <p className=''>Get consultation form our  </p>
                    <p className=''>Pharmacy team</p>
                    
                    </div>



                    <div className=' w-5/7 md:w-2/7  rounded-md '>
                    <p className='flex justify-center text-6xl p-3 text-[#0086FF] ' ><FaPeopleGroup /></p>
                    <p className='text-2xl font-bold pb-2'>Trained Staff</p>
                    <p className=''>Get consultation form our</p>
                    <p className=''> Trained Staff team</p>
                    </div>


                    
                </div>

                {/* 3rd lane */}
                <div className='sm:flex flex flex-col sm:flex-row w-1/1 items-center md:justify-between gap-10'>


                    <div className=' w-5/7 md:w-2/7  rounded-md  '>
                        <p className='flex justify-center text-6xl p-3 text-[#0086FF] '><GiDna1 /></p>
                        <p className='text-2xl font-bold pb-2'>DNA Mapping</p>
                        <p className=''>Get consultation Form our DNA Mapping team</p>
                    </div>




                    <div className=' w-5/7 md:w-2/7  rounded-md '>
                    <p className='flex justify-center text-6xl p-3 text-[#0086FF] '><PiEyeClosedDuotone />
</p>
                    <p className='text-2xl font-bold pb-2'>Ophthalmology</p>
                    <p className=''>Get consultation form our  </p>
                    <p className=''>Ophthalmology team</p>
                    
                    </div>



                    <div className=' w-5/7 md:w-2/7  rounded-md '>
                    <p className='flex justify-center text-6xl p-3 text-[#0086FF] ' ><GiFirstAidKit />

</p>
                    <p className='text-2xl font-bold pb-2'>Medical Aid </p>
                    <p className=''>Get consultation form our</p>
                    <p className=''> Medical Aid  team</p>
                    <br />
                    </div>
    
                </div>
                
            </div>
         </div>
    </div>
  )
}

export default Services3
