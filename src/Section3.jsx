import React from 'react'
import img6 from "./assets/Rectangle 18.png";
import img7 from "./assets/Group 64.png";
import img8 from "./assets/Group 65.png";
import Card from "./Card";
import img9 from "./assets/Group 51.png";

const Section3 = () => {
  return (

       <div>
          <h2 className="font-beatrice font-extrabold text-[48px] leading-[40px] tracking-[2px] uppercase ml-[30px]">XIV<br/>
Collections<br/>
23-24</h2>
              
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 py-10 px-12 ml-[250px]">
      
          <Card img={img6} title="Basic Heavy Weight T-shirt" desc="Cotton T Shirt" />
          <Card img={img7} title="Soft Wash straight Fit Jeans" desc="Cotton  jeans" />
          <Card img={img8} title="Basic Heavy Weight T-shirt" desc="Cotton T Shirt" />
        </div>
         <img src={img9} className="pl-[620px] mt-[80px] ml-[20px]" />
         </div>
    
  )
}

export default Section3
