import React from 'react';
import { Link } from 'react-router-dom';

const Layout = ({ children }) => (
  <div className="min-h-screen bg-gray-50 flex flex-col">
    <header className="bg-white shadow-sm py-4 px-6 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-blue-600">SecureLife</h1>
      <div className="space-x-4">
        <Link
          to="/login"
          className="border px-4 py-2 rounded hover:bg-gray-100 text-gray-700"
        >
          Login
        </Link>
        <Link
          to="/signup"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Register
        </Link>
      </div>
    </header>

    <main className="flex-1 p-8">{children}</main>
  </div>
);

export default Layout;
