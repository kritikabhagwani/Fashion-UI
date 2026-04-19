import React from 'react'
import logo from "./assets/Group 36.png";
import iggg from "./assets/Group 53.png";
import igggg from "./assets/Group 8.png";
import iggggg from "./assets/Rectangle 1.png";
import igggggg from "./assets/Group 7.png";
import iggggggg from "./assets/Group 6.png";


const Navbar = () => {
  return (
  
      <div>
      <div className="flex items-center gap-8 px-[50px] ">
      <img src={logo} className="w-[20px] h-auto" />

      <div className="flex gap-6 text-[14px]">
        <span>Home</span>
        <span>Collection</span>
        <span>New</span>
      </div>
      
      <img src={iggg} className="py-[20px] pl-[400px]" />
      <img src={igggg} className="py-[20px] pl-[180px]" />
     <div className="flex flex-row gap-0 pl-[15px]">
           <img src={iggggg} />
      <img src={igggggg} />
     </div>
         
      <img src={iggggggg} className="py-[20px] pl-[0px]" />
    </div>
      
    </div>
    
  )
}

export default Navbar