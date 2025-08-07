import React from 'react';

const PlanTableRow = ({ plan, coverage, premium, deductible }) => (
  <tr className="border-t">
    <td className="py-3 px-4 font-medium">{plan}</td>
    <td className="py-3 px-4 text-gray-700">{coverage}</td>
    <td className="py-3 px-4">{premium}</td>
    <td className="py-3 px-4">{deductible}</td>
    <td className="py-3 px-4">
      <button className="text-blue-600 hover:underline">View Details</button>
    </td>
  </tr>
);

export default PlanTableRow;
