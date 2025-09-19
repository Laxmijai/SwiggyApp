import React from 'react';

const Shimmer = () => {
  return (
    <div className="flex flex-wrap justify-center gap-6 p-8 bg-gray-100 min-h-screen">
      {Array(10).fill("").map((_, index) => (
        <div key={index} className="w-[280px] h-[190px] bg-white rounded-xl shadow-lg animate-pulse overflow-hidden">
          <div className="w-full h-4/5 bg-gray-400"></div>
          <div className="p-4 space-y-3">
            <div className="h-4 bg-gray-300 rounded w-3/4"></div>
            <div className="h-4 bg-gray-300 rounded w-1/2"></div>
            <div className="h-4 bg-gray-300 rounded w-2/3"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Shimmer;