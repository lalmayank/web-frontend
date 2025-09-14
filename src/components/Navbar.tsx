import React from 'react';

const Navbar = () => {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 flex justify-between items-center p-6 md:p-8">
      <div className="text-white font-bold text-xl">Northeast Explorer</div>
      <div className="flex items-center space-x-4">
        <button className="text-white hover:text-gray-300 transition-colors">Login</button>
        <button className="bg-yellow-500 text-white font-semibold px-4 py-2 rounded-md hover:bg-yellow-600 transition-colors">Sign Up</button>
      </div>
    </header>
  );
};

export default Navbar;