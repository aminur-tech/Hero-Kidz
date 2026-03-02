"use client";

import React, { useState } from "react";
import ProductCard from "../cards/ProductCard";
import { FiPlus, FiMinus } from "react-icons/fi";

const ProductGrid = ({ products }) => {
  const [showAll, setShowAll] = useState(false);
  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  // Default to 4 cards, or show all if toggled
  const visibleProducts = showAll ? products : products.slice(0, 4);

  return (
    <div className="space-y-16">
      {/* The Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10 animate-in fade-in duration-700">
        {visibleProducts.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>

      {/* Control Button */}
      {products.length > 4 && (
        <div className="flex justify-center pt-4">
          <button
            onClick={() => setShowAll(!showAll)}
            className="group relative flex items-center gap-3 px-10 py-4 rounded-2xl overflow-hidden bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/10 transition-all hover:border-[#ac75a8]/50"
          >
            {/* Hover Gradient Fill */}
            <div className={`absolute inset-0 bg-gradient-to-r ${brandGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
            
            <div className="relative z-10 flex items-center gap-2">
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-gray-600 dark:text-gray-300 group-hover:text-white transition-colors">
                {showAll ? "Show Less" : "View More Toys"}
              </span>
              {showAll ? (
                <FiMinus className="text-[#ac75a8] group-hover:text-white transition-colors" />
              ) : (
                <FiPlus className="text-[#ac75a8] group-hover:text-white transition-colors" />
              )}
            </div>
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductGrid;