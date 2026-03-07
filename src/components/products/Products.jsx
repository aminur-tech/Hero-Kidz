"use client";

import React, { useState, useMemo } from "react";
import ProductCard from "../cards/ProductCard";

const Products = ({ products }) => {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 8;

  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  // Filter + Sort
  const filteredProducts = useMemo(() => {
    let filtered = products.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    );

    if (sort === "price_low") filtered.sort((a, b) => a.price - b.price);
    if (sort === "price_high") filtered.sort((a, b) => b.price - a.price);

    return filtered;
  }, [products, search, sort]);

  // Pagination logic
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#0a0a0c] transition-colors duration-500">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-12">

          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              Explore Our Toys
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              Discover amazing toys for kids and collectors
            </p>
          </div>

          {/* Search + Sort */}
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">

            {/* Search */}
            <input
              type="text"
              placeholder="Search toys..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full sm:w-64 px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111] text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-purple-400 outline-none transition"
            />

            {/* Sort */}
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setCurrentPage(1);
              }}
              className="px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111] text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-purple-400 outline-none"
            >
              <option value="newest">Newest</option>
              <option value="price_low">Price: Low → High</option>
              <option value="price_high">Price: High → Low</option>
            </select>

          </div>
        </div>

        {/* Product Grid */}
        {paginatedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {paginatedProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-3xl">
            <div
              className={`w-16 h-16 rounded-3xl bg-gradient-to-br ${brandGradient} opacity-20 mb-4`}
            />
            <h3 className="text-xl font-semibold text-gray-500 dark:text-gray-400">
              No toys found
            </h3>
            <p className="text-gray-400 text-sm">
              Try searching with a different keyword
            </p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-16 flex-wrap">

            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              className="px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              Prev
            </button>

            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition
                ${
                  currentPage === i + 1
                    ? `bg-gradient-to-r ${brandGradient} text-white`
                    : "border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() =>
                setCurrentPage((p) => Math.min(p + 1, totalPages))
              }
              className="px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              Next
            </button>

          </div>
        )}

      </div>
    </section>
  );
};

export default Products;