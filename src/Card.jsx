import React from 'react'

const Card = ({ img, title, desc }) => {
  return (
    <div className="bg-white shadow-lg rounded-2xl p-4 text-center hover:scale-105 transition">
      
      <img src={img} alt={title} className="w-full h-full object-cover rounded-lg mb-4" />
        <p className="text-gray-600">{desc}</p>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      

    </div>
  );
};

export default Card
