import React from 'react'
import Card from "./Card";
import img1 from "./assets/Group 66.png";
import img2 from "./assets/Group 67.png";
import img3 from "./assets/Group 68.png";
import img4 from "./assets/Group 69.png";
import img5 from "./assets/Group 49.png";

const Section2 = () => {
  return (
   <div>
    <h2 className="font-extrabold text-[48px] leading-[40px] tracking-[2px] uppercase ml-[50px] ">New<br />
This week</h2>
        
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 py-10 px-6">

    <Card img={img1} title="Embroidered Seersucker Shirt" desc="V-Neck T-Shirt"/>
    <Card img={img2} title="Basic Slim Fit T-Shirt" desc="Cotton T Shirt" />
    <Card img={img3} title="Blurred Print T-Shirt" desc="Henley T-Shirt" />
    <Card img={img4} title="Full Sleeve Zipper" desc="Crewneck T-Shirt" />

  </div>
   <img src={img5} className="pl-[620px]" />
   </div>
  
  )
}

export default Section2
