import React from 'react'

const Section8 = () => {
  return (
    <div className='flex justify-center flex-col items-center gap-10 mb-5'>

        <div className='flex flex-col sm:flex-row sm:w-9/10 justify-around gap-10'>
            <div className='md:w-1/4   p-3  bg-[#E8E8E8] rounded-md ' >
                <img src="public\s8m2.png" alt="" />
                <p className='pt-2 pb-4 text-lg font-bold'>Newborn &Neonatal Care</p>
                <p className='text-[#5B8291]'>Comprehensive care for newborns, including premature babies and NICU-level support. Expert in neonatal resuscitation, ventilation, surfactant therapy, and management of high-risk newborn conditions.</p>
            </div>



            <div className='md:w-1/4   p-3  bg-[#E8E8E8]  rounded-md' >
                <img src="public\s8m2.png" alt="" />
                <p className='pt-2 pb-4 text-lg font-bold'>General Pediatrics</p>
                <p className='text-[#5B8291]'>Comprehensive care for newborns, including premature babies and NICU-level support. Expert in neonatal resuscitation, ventilation, surfactant therapy, and management of high-risk newborn conditions.</p>
            </div>


            <div className='md:w-1/4   p-3  bg-[#E8E8E8] rounded-md' >
                <img src="public\s8m3.png" alt="" />
                <p className='pt-2 pb-4 text-lg font-bold'>Pediatric Intensive Care</p>
                <p className='text-[#5B8291]'>Comprehensive care for newborns, including premature babies and NICU-level support. Expert in neonatal resuscitation, ventilation, surfactant therapy, and management of high-risk newborn conditions.</p>
            </div>
      
        </div>

        <div className='flex justify-center'>
            <button className='text-[#5B8291] bg-[#2E424D] text-md p-2 pl-10 pr-10 rounded-md'>View More</button>
        </div>
      
    </div>
  )
}

export default Section8
