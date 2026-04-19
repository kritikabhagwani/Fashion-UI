import React from 'react'
import Card from "./Card";
import img10 from "./assets/Rectangle 16.png";
import img11 from './assets/Rectangle 14.png'
import img12 from "./assets/Rectangle 17.png";
import img13 from "./assets/Rectangle 15.png";

const Section5 = () => {
  return (
    <div className=" flex flex-row gap-5 bg-white shadow-lg rounded-2xl p-4 text-center hover:scale-80 mt-[100px]">
      
      <img src={img10}  className="w-[310px] h-[380px] object-cover rounded-lg mb-4" />
       <img src={img11}  className="w-[310px] h-[380px] object-cover rounded-lg mb-4 mt-[50px]" />
        <img src={img12}  className="w-[310px] h-[380px] object-cover rounded-lg mb-4" />
         <img src={img13} className="w-[310px] h-[380px] object-cover rounded-lg mb-4 mt-[80px]" />
    
    </div>
  )
}

export default Section5
