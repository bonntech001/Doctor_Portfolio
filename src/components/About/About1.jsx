import React from "react";

const About1 = () => {
  return (
    <div  >
        <div className="flex justify-center bg-[#111827]">
      <div className="sm:flex sm:w-8/10 justify-center ">
        <div className="sm:w-1/2 flex items-center  ">
         <div className="sm:w-100  ">
            {/* <p className="pb-5 text-[#98DAD9]">Hello, Welcome</p> */}
          <p className=" p-3 text-3xl font-bold pb-5 text-white mt-10"> Im Dr. Gaurav Jadon</p>
          <p className="text-[#6B7280] p-3">
            Expert in Pediatrics, Neonatology, and Pediatric Intensive Care —
            committed to safe and evidence based child healthcare.
          </p>
           <div className="p-3 ">
            <button className="border-0 rounded bg-[#98DAD9] p-1 ">Contact</button>
           </div>
         </div>
        </div>

        <div className="sm:w-1/2 flex justify-center  " >
            <img src="public\about\drjadon.png" alt="" className="h-100 p-5"/>
        </div>
      </div>
      </div>



      <div className="  md:flex justify-center mt-20 mb-20 w-1/1">
        <div className="md:w-2/5  font-bold sm:text-4xl text-xl text-[#5B8291] ">
          <p className="pl-5">DR.</p>
          <p className="md:w-100 p-5"> Gaurav Jadon MBBS, DCH, DNB Pediatrics, EBP (Europe)</p>
        </div>

 
        <div className="md:w-2/5 text-[#5B8291]  text-lg p-5">

          <p>Gaurav Jadon is an experienced Consultant Pediatrician with 28 years of clinical practice across India, Kuwait, and the UAE. He specializes in General Pediatrics, Neonatology, and Pediatric Intensive Care, providing safe, compassionate, and evidence-based care for newborns, infants, and children.</p>
          <p>Over the years, he has managed a wide range of pediatric and neonatal conditions, including premature newborn care, pediatric emergencies, and complex critical cases. His calm approach, strong clinical judgment, and commitment to medical excellence have earned the trust of families and colleagues alike.</p>
           <p>Dr. Jadon is also actively involved in teaching, clinical audits, and international medical conferences, contributing to the advancement of pediatric healthcare. He currently serves at NMC Specialty Hospital, Dubai, where he continues to deliver high-quality child healthcare with a family-centered and empathetic approach.</p>
       
        </div>
      </div>



    </div>  // main div
  );
};

export default About1;
