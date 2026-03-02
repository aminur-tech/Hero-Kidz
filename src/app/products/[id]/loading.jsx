import React from "react";

const ProductDetailsSkeleton = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0c] py-12 animate-pulse">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Top Section Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left: Image Skeleton */}
          <div className="w-full h-[500px] rounded-[3rem] bg-gray-100 dark:bg-white/5" />

          {/* Right: Info Skeleton */}
          <div className="flex flex-col">
            <div className="h-3 w-32 bg-gray-100 dark:bg-white/5 rounded-full mb-6" />
            <div className="h-12 w-3/4 bg-gray-200 dark:bg-white/10 rounded-2xl mb-4" />
            <div className="h-12 w-1/2 bg-gray-200 dark:bg-white/10 rounded-2xl mb-8" />

            {/* Stats Row */}
            <div className="flex items-center gap-4 mb-10 pb-8 border-b border-gray-100 dark:border-white/5">
              <div className="h-4 w-24 bg-gray-100 dark:bg-white/5 rounded-md" />
              <div className="h-4 w-[1px] bg-gray-100 dark:bg-white/5" />
              <div className="h-4 w-16 bg-gray-100 dark:bg-white/5 rounded-md" />
            </div>

            {/* Price & Button */}
            <div className="space-y-4 mb-10">
              <div className="h-10 w-40 bg-gray-200 dark:bg-white/10 rounded-xl" />
              <div className="h-14 w-full bg-gray-200 dark:bg-white/10 rounded-2xl" />
            </div>

            {/* Trust Badges */}
            <div className="h-24 w-full bg-gray-50 dark:bg-white/[0.02] rounded-[2rem] border border-gray-100 dark:border-white/5" />
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-24 grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Description Content */}
          <div className="lg:col-span-8 space-y-12">
            <div className="space-y-4">
              <div className="h-8 w-48 bg-gray-200 dark:bg-white/10 rounded-lg" />
              <div className="space-y-2">
                <div className="h-4 w-full bg-gray-100 dark:bg-white/5 rounded-md" />
                <div className="h-4 w-full bg-gray-100 dark:bg-white/5 rounded-md" />
                <div className="h-4 w-2/3 bg-gray-100 dark:bg-white/5 rounded-md" />
              </div>
            </div>

            {/* Q&A Skeletons */}
            <div className="space-y-4">
              <div className="h-8 w-64 bg-gray-200 dark:bg-white/10 rounded-lg mb-6" />
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-24 w-full bg-gray-50/50 dark:bg-white/[0.02] rounded-3xl border border-gray-100 dark:border-white/5" />
              ))}
            </div>
          </div>

          {/* Sidebar Skeleton */}
          <div className="lg:col-span-4">
            <div className="h-64 w-full rounded-[2.5rem] bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/5" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsSkeleton;