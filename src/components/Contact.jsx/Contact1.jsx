import React from 'react'


const Contact1 = () => {
  return (
    <div>
      
        <div className='flex w-1/1 justify-center mt-10 mb-10  '>
      <div className='sm:flex w-8/10  gap-15 '>


        <div className='sm:w-4/5 flex flex-col gap-2' >
            <p className='text-4xl font-bold '>Get in <span className='text-[#2E424D]'>Touch</span></p>
            <p className=' font-bold '>Enim tempor eget pharetra facilisis sed maecenas adipiscing. Eu leo molestie vel, ornare non id blandit netus.</p>
             

             <input type="text" name="" id="" placeholder='Name' className='w-1/1 p-2 border '  />
             <input type="email" name="" id="" placeholder='Email' className='w-1/1 p-2 border ' />
             <input type="number" name="" id="" placeholder='Phone Number' className='w-1/1 p-2 border ' />

             
             <select name="" id="" className='border p-2'>

                <option value="source">How do you know us? </option>
                <option value="source">Source </option>
                <option value="source">Source </option>
                <option value="source">Source </option>
             </select>


             <div>
              <button className='border w-3/3 p-1 bg-[#2E424D] text-white font-bold'> Send</button>
             </div>

             <div className='w-1/1 flex  '>


              <div className='flex  w-1/3'>
                <p className='w-1/3'></p>
                
                <div className='w-2/3'>
                  <p>Phone</p>
                  <p className='text-sm'>03 5432 1234</p>
                </div>
              </div>


              <div className='w-1/3 flex'>
                <p className='w-1/3'></p>

                <div className='w-2/3'>
                <p>FAX </p>
                <p className='text-sm'>03 5432 1234</p>
                
                </div>
              </div>


              <div className='w-1/3 flex'>

                <p className='w-1/3'></p>
                <div className='w-2/3 '>
                  <p>EMAIL</p>
                  <p className='text-sm'>info@marcc.com</p>
                </div>
              </div>
             </div>



        </div>


        <div className='sm:w-4/5 '>

        <img src="public\map.png" alt="" className='h-100 w-1/1 border mt-5' />
        
        </div>



      </div>
      </div>
    </div> // MAIN DIV
  )
}

export default Contact1
