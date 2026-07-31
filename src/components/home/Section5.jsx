import React from 'react'

const Section5 = () => {
  return (
    <div className=' flex justify-center mb-5'>

      <div className='sm:flex mt-10   sm:w-9/10  gap-5 justify-center'>


        <div className='  flex justify-center items-center '>
        <img src="public\drjadonimg.png" alt=""  className='w-80 h-70'/>
        
        </div>


        <div className=' flex flex-col justify-between text-lg  sm:w-2/4 pt-5 '>
        <p className='pl-5 p-2 text-[#5B8291]   font-bold' >Areas of Expertise</p>
        <p className='p-5 text-[#5B8291] text-2xl font-bold'>Leading Consultant Pediatrician with 28 years of experience in General Pediatrics, Neonatology, and Pediatric Intensive Care. Trusted for compassionate, evidence-based care.</p>
        
          <div className='flex justify-end m-5 '>
          <button className=' bg-[#2E424D] text-[#5B8291] p-2 text-sm'>Read More</button>
        </div>
        </div>

      
      </div>
      
    </div>
  )
}

export default Section5
