import React from "react";
import Resumepick from "./Resumepick"; // 👈 import

const Home = () => {
  return (
    <div className="text-center p-6">

      <h1 className="text-3xl font-bold text-blue-600">
        Welcome to AI Resume Analyzer
      </h1>

      {/* Job Description */}
      <textarea
        placeholder="Paste job description here..."
        className="w-2/3 h-48 text-lg border border-gray-300 rounded-lg p-4 resize-none overflow-y-auto focus:outline-none focus:ring-2 focus:ring-blue-500 mx-auto block mt-8"
      />

      {/* Resume Upload */}
      <Resumepick />   {/* 👈 use component */}

      {/* Analyze Button */}
      <button className="mt-6 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded">
        Analyze Resume
      </button>

    </div>
  );
};

export default Home;