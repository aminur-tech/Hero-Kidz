import React from "react";
import { getProducts } from "@/actions/server/product";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import ProductGrid from "./ProductGrid"; 

const FeatureProducts = async () => {
  const products = await getProducts();
  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#0a0a0c] transition-colors duration-500 overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 opacity-30 dark:opacity-20 pointer-events-none">
        <div className={`absolute -top-[10%] -right-[5%] w-[500px] h-[500px] bg-gradient-to-br ${brandGradient} blur-[120px] rounded-full opacity-20`} />
        <div className="absolute inset-0 [background-image:radial-gradient(#e5e7eb_1px,transparent_1px)] dark:[background-image:radial-gradient(#1f2937_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />
      </div>

      <div className="w-full md:w-11/12 mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-900/30 border border-purple-100 dark:border-purple-800">
              <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${brandGradient} animate-pulse`} />
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#ac75a8] dark:text-purple-300">Featured</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-gray-900 dark:text-white leading-tight">
              Our <span className={`bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent`}>Premium</span> Selection
            </h2>
          </div>
          
          <Link href="/products" className="group flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white hover:text-[#9b7bb6] transition-colors">
            See All Items
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Use the new Client Grid */}
        <ProductGrid products={products} />

        {/* Empty State */}
        {products.length === 0 && (
          <div className="flex flex-col items-center justify-center py-32 border-2 border-dashed border-gray-100 dark:border-gray-800 rounded-[3rem]">
            <h3 className="text-xl font-bold text-gray-400">Workshop is currently empty!</h3>
          </div>
        )}

      </div>
    </section>
  );
};

export default FeatureProducts;