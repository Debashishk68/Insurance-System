import React from 'react';

const PlanCard = ({ title, description, image }) => (
  <div className="flex items-center bg-white shadow rounded-lg p-6 mb-6 hover:shadow-md transition">
    <div className="flex-1">
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <p className="text-gray-600">{description}</p>
      <button className="mt-4 text-blue-600 hover:underline">View Details</button>
    </div>
    <img src={image} alt={title} className="w-32 h-32 object-cover rounded-md ml-6" />
  </div>
);

export default PlanCard;
