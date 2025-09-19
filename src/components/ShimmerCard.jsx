import React from 'react';

// Shimmer Card component for the loading state
const ShimmerCard = () => {
  return (
    <div className="max-w-xs mb-8 p-2 rounded-lg bg-white shadow-md">
      <div className="w-full h-40 bg-gray-200 rounded-lg animate-pulse"></div>
      <div className="mt-4 space-y-2">
        <div className="h-6 bg-gray-200 rounded-lg w-3/4 animate-pulse"></div>
        <div className="h-4 bg-gray-200 rounded-lg w-1/2 animate-pulse"></div>
        <div className="h-4 bg-gray-200 rounded-lg w-2/3 animate-pulse"></div>
      </div>
    </div>
  );
};

export default ShimmerCard;