import ProductSkeleton from "@/components/skeleton/ProductSkeleton";
import React from "react";

const loading = () => {
  return (
    <div className="grid md:grid-cols-4 gap-5 md:w-11/12 mx-auto">
      {[...Array(9)].map((_, index) => (
        <ProductSkeleton key={index}></ProductSkeleton>
      ))}
    </div>
  );
};

export default loading;
