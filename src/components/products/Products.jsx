import React from "react";
import ProductCard from "../cards/ProductCard";
import { getProducts } from "@/actions/server/product";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

const Products = async () => {
  const products = await getProducts();
  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#0a0a0c] transition-colors duration-500 overflow-hidden">
      
      {/* 1. Professional Background Layering */}
      <div className="absolute inset-0 z-0 opacity-30 dark:opacity-20 pointer-events-none">
        {/* Subtle radial glow */}
        <div className={`absolute -top-[10%] -right-[5%] w-[500px] h-[500px] bg-gradient-to-br ${brandGradient} blur-[120px] rounded-full opacity-20`} />
        {/* Dot Pattern (Adds that "premium" texture) */}
        <div className="absolute inset-0 [background-image:radial-gradient(#e5e7eb_1px,transparent_1px)] dark:[background-image:radial-gradient(#1f2937_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
       

        {/* 3. The Balanced Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>

        {/* 4. Empty State / Fallback */}
        {products.length === 0 && (
          <div className="flex flex-col items-center justify-center py-32 border-2 border-dashed border-gray-100 dark:border-gray-800 rounded-[3rem]">
            <div className={`w-16 h-16 rounded-3xl bg-gradient-to-br ${brandGradient} opacity-20 mb-4`} />
            <h3 className="text-xl font-bold text-gray-400">No toys found in our workshop!</h3>
            <p className="text-gray-500 text-sm">Check back later for new arrivals.</p>
          </div>
        )}

      </div>
    </section>
  );
};

export default Products;