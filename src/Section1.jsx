import React from 'react'
import img from "./assets/Group 44.png";
import imag from "./assets/Group 39.png";
import image from "./assets/Rectangle 12.png";
import igg from "./assets/Group 43.png";
import ig from "./assets/Group 42.png";
import imagee from "./assets/Rectangle 13.png";

const Section1 = () => {
  return (

       <div className="flex flex-row">
      <div className="flex flex-col px-[50px]">
      <div className="flex flex-col gap-2 text-[14px]">
        <span>MEN</span>
        <span>WOMEN</span>
        <span>KIDS</span>
      </div>
      <img src={img} className="w-[300px] h-auto" />
      <div className="px-[5px] py-[50px]">
        <h1 className="font-beatrice font-extrabold text-[48px] leading-[40px] tracking-[2px] uppercase">
          New <br /> Collection
        </h1>

        <h2 className="text-[18px] mt-4">
          Summer <br /> 2024
        </h2>
      </div>
      <div className="px-[5px] mt-[130px] mb-[50px]">
        <img src={imag} className="w-[300px] h-auto" />
      </div>  
    </div>
    
    <div className="flex flex-row gap-[15px] mt-[250px] px-[100px]">
      
      <div className="flex flex-row gap-[5px] py-[20px]">
        <img src={igg} className="w-[30px] h-[30px] mt-[245px]" />
              <img src={ig} className="w-[30px] h-[30px] mt-[245px]" />
      </div>
              <div className="flex flex-row gap-[80px]">
                   <img src={image} className="w-[300px] h-[300px]" />
            <img src={imagee} className="w-[300px] h-[300px]" />
              </div> 
    </div>
  
    </div>
    
    
  )
}

export default Section1