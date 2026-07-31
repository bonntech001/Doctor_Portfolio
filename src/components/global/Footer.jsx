import React from 'react'
import { FaMapLocation } from "react-icons/fa6";
import { IoMailUnread } from "react-icons/io5";
import { IoCallSharp } from "react-icons/io5";

const Footer = () => {
  return (
    <div className='mb-5 bg-[#1F1F1F]  '>
      

<div className='flex justify-center  '>
    
    <div className='sm:flex w-9/10 justify-center text-[#98DAD9] mt-10'>
        <div className=' bg-[#617C8B] flex sm:w-1/3 items-center p-1 '>
            <div className='w-1/3 flex justify-center text-4xl '><FaMapLocation /></div>    {/* for icon */}
            <div className='w-2/3 '>
                <p>Find a clinic near you </p>
                <p className='md:text-xl'> Find Us On Map</p>
                
            </div>
        </div>


        
        <div className='bg-[#466774] flex sm:w-1/3 items-center p-1 '>
            <div className='w-1/3 flex justify-center text-4xl'><IoMailUnread /></div>   {/* for icon */}
            <div className='w-2/3'>
                <p>Feel free to message us!</p>
                <p className='md:text-xl'>Send an Email</p>
            </div>
        </div>



        <div className='bg-[#30515E] flex sm:w-1/3 items-center  p-1 pr-3'>
            <div className='w-1/3 flex justify-center text-4xl'><IoCallSharp /></div> {/* for icon */}
            <div className='w-2/3'>
                <p>To book an appointment, call us on</p>
                <p className='md:text-xl'>+91 9701757017</p>
            </div>
        </div>
    </div>
</div>





<div className='w-2/2 flex justify-center '>

<div className='text-[#5B8291] sm:w-8/10 sm:flex gap-10 text-center sm:text-left p-5 sm:p-0'>

<div className='sm:w-1/3'>
    <p className='text-2xl pb-5 pt-5 mt-5 sm:mt-0'>About us</p>
    <p>Dr. Vivekananda is one of the best orthopaedic surgeons in Hyderabad rendering expert treatment in replacement surgeries, bone trauma diagnosis and holds in-depth knowledge in pathologies around knee & hip joint, treatment and concerned surgeries.</p>
</div>


<div className='sm:w-1/3'>
    <p className='text-2xl pb-5 pt-5 mt-5 sm:mt-0'>Get in Touch</p>
    <p>Flat no 101, Madhura Heights, 1st floor, opposite Bank of Baroda, Rajeev Nagar, Hyderabad, Telangana – 500018 .</p>
    <p>dr.b.vivekananda@gmail.com</p>
    <p>+91 9701757017</p>
</div>


<div className='sm:w-1/3'>
    <p className='text-2xl pb-5 pt-5 '>Additional Link</p>
    <p>Core Clinic</p>
    <p>Service</p>
    <p>About</p>
    <p>Contact</p>
</div>

</div>
</div>






<div className=' flex flex-col items-center gap-5'>
<p className='text-[#5B8291] text-2xl font-bold pb-5 pt-10'>Scheduled An Appointment</p>

<div className='flex flex-col sm:flex-row items-center sm:flex justify-center sm:gap-20 gap-5'>
    <input type="text" placeholder='Name' className='bg-white p-1'  />
    <input type="text" placeholder='Last Name' className='bg-white p-1 ' />
</div>


<div className='flex flex-col sm:flex-row items-center sm:flex justify-center sm:gap-20 gap-5'>
    <input type="text" placeholder='Name' className='bg-white p-1' />
    <input type="text" placeholder='Last Name' className='bg-white p-1' />
</div>


<div>
    <button className='p-2 bg-[#2E424D] text-[#98DAD9] pl-15 pr-15 mt-10'>Submit</button>
</div>
    

</div>

<div className='bg-black sm:h-10 h-15 flex text-white justify-around gap-5 items-center mt-10'>

    <p>© 2023 Dr. Gaurav Jadon. All rights reserved.</p>


 <div className='flex gap-5 '>
       <p className='hidden md:block'>Privacy</p>
    <p className='hidden md:block' >Terms</p>
    <p className='hidden md:block'>SiteMap</p>
 </div>
</div>


   </div>     // main div


   
  )
}

export default Footer
