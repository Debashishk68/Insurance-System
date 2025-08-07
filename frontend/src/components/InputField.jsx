import React from "react";

const InputField = ({ name,label, type, placeholder, value, onChange, error }) => {
  return (
    <div className="flex flex-col space-y-1">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`px-4 py-2 border rounded-md focus:outline-none focus:ring ${
          error ? "border-red-500 ring-red-200" : "border-gray-300 ring-transparent"
        }`}
      />
    </div>
  );
};

export default InputField;
