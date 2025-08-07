import React from "react";

const Button = ({ children, loading = false, full = false, ...props }) => {
  return (
    <button
      {...props}
      className={`mt-2 ${
        full ? "w-full" : ""
      } flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition ${
        loading ? "opacity-70 cursor-not-allowed" : ""
      }`}
      disabled={loading}
    >
      {loading ? (
        <svg
          className="animate-spin h-5 w-5 text-white"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v8z"
          ></path>
        </svg>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
