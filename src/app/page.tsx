// page.tsx
"use client";

import React from "react";

const Home: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
      {/* Header Section */}
      <header className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold">Welcome to My Website</h1>
        <p className="mt-3 text-lg md:text-xl">
          Simple Home Page with Next.js + Tailwind CSS
        </p>
      </header>

      {/* Buttons Section */}
      <div className="flex gap-4">
        <button className="px-6 py-2 bg-white text-indigo-600 font-semibold rounded-lg shadow hover:bg-gray-100 transition">
          Get Started
        </button>
        <button className="px-6 py-2 bg-transparent border border-white rounded-lg hover:bg-white hover:text-indigo-600 transition">
          Learn More
        </button>
      </div>

      {/* Footer Section */}
      <footer className="mt-20 text-sm text-gray-200">
        © {new Date().getFullYear()} My Website. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;
