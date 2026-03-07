const ProductSkeleton = () => {
  return (
    <div className="bg-white dark:bg-[#111] rounded-3xl p-4 border border-gray-100 dark:border-gray-800 animate-pulse">
      {/* Image area */}
      <div className="w-full h-64 bg-gray-200 dark:bg-gray-800 rounded-2xl mb-4" />
      
      {/* Title */}
      <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded-md w-3/4 mb-3" />
      
      {/* Subtitle/Price area */}
      <div className="flex justify-between items-center mb-4">
        <div className="h-5 bg-gray-200 dark:bg-gray-800 rounded-md w-1/4" />
        <div className="h-5 bg-gray-200 dark:bg-gray-800 rounded-md w-1/4" />
      </div>

      {/* Button area */}
      <div className="h-10 bg-gray-200 dark:bg-gray-800 rounded-xl w-full" />
    </div>
  );
};

export default ProductSkeleton;