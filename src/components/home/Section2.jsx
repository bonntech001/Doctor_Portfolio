import React from 'react'

const Section2 = () => {
  return (
    <div className='md:absolute md:top-125 left-0 w-full '> 

      <div className='h-1 bg-amber-50 mb-2 hidden md:block'></div>
  
      <div className='flex justify-around font text-amber-50 mb-5 '>

        <div className='hidden md:block' >1</div>
        <div className='hidden md:block'>2</div>
        <div className='hidden md:block'>3</div>
       
        </div>




      <div className='sm:flex  sm:flex-row justify-center sm:gap-10 text-sm  text-white sm:pl-5 sm:pr-5 flex flex-col gap-10 m-5 sm:m-0 '>


        <div className=' sm:w-80  w-1/1  bg-[#364F59]  p-2'>
          <p className='pb-3'>Clinic Location</p>
          <p className='pb-3'>NMC Specialty Hospital, Dubai Al Nahda 2, Dubai, UAE</p>
          <p className='pb-3'> Providing comprehensive pediatric, neonatal & emergency care in a modern clinical environment.</p>
       

       <div>
        <button className='border-2 pl-2 pr-2 p-1 text-lg'>Contact Us</button>
       </div>
       
        </div>


        <div className='sm:w-80  w-1/1  bg-[#364F59] p-2 '>
          
          <div className='flex pb-3'>
            <div><p>Schedule an Appointment</p></div>
            <div></div>
          </div>

          <p className='pb-3'>NMC Specialty Hospital, Dubai</p>
          <hr className='w-50 p-3' />

          <div className='flex pb-5'> 
            <div>Mon - Sat</div>
            <div>5.30PM - 9.00PM</div>
          </div>
          <hr className='w-50 pb-3' />

          <p>For consultations, vaccinations, newborn care & pediatric follow-ups.</p>
          
          </div>



        <div className='sm:w-80 w-1/1   bg-[#364F59] p-2'>
          
          <p className='pb-10 text-xl'>Contact Details</p>

          <p className='pb-10'>For appointments and urgent queries:</p>

          <div>
            <button className='border md:text-2xl p-2'>+971 50 587 0574</button>
          </div>
          </div>
        
      </div>
      
    </div>
  )
}

export default Section2
