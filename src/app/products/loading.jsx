import ProductSkeleton from "@/components/skeleton/ProductSkeleton";
import React from "react";

const Loading = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#0a0a0c]">
      <div className="max-w-7xl mx-auto">
        
       
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-12 animate-pulse">
          <div className="space-y-3">
            <div className="h-8 bg-gray-200 dark:bg-gray-800 rounded-lg w-48"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded-lg w-64"></div>
          </div>
          <div className="flex gap-4">
            <div className="h-12 bg-gray-200 dark:bg-gray-800 rounded-xl w-64"></div>
            <div className="h-12 bg-gray-200 dark:bg-gray-800 rounded-xl w-32"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {[...Array(8)].map((_, index) => (
            <ProductSkeleton key={index} />
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Loading;