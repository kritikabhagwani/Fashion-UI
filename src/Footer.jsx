import React from 'react'
import iggg from "./assets/Group 53.png";
const Footer = () => {
  return (
    <footer className="bg-[#f5f5f5] text-black px-[50px] py-[80px]">

      {/* Top Section */}
      <div className="flex justify-between items-start">

        {/* Left Links */}
        <div className="text-[12px] tracking-[2px] space-y-2">
          <p className="text-gray-400">INFO</p>
          <p>PRICING</p>
          <p>ABOUT</p>
          <p>CONTACTS</p>

          <div className="mt-6">
            <p className="text-gray-400">LANGUAGES</p>
            <p>ENG</p>
            <p>ESP</p>
            <p>SVE</p>
          </div>
        </div>

       
        <div className="text-center mr-[50px]">
          <p className="text-[12px] text-gray-400 tracking-[2px] mb-3">
            TECHNOLOGIES
          </p>
            <img src={iggg} className='ml-[15px]'/>
          <h1 className="text-[48px] font-extrabold leading-none">
            XIV <br /> QR
          </h1>

          <p className="text-[12px] text-gray-400 mt-2">
            Near-field communication
          </p>
        </div>

        {/* Right Empty (for balance) */}
        <div></div>
      </div>

      {/* Bottom Bar */}
      <div className="flex justify-between items-center mt-[80px] text-[12px] text-gray-400">
        <p>© 2024 — copyright</p>
        <p>privacy</p>
      </div>

    </footer>
  );
};

export default Footer;