import { getCart } from "@/actions/server/cart";
import CheckOut from "@/components/home/CheckOut";
import React from "react";
import { TbHorseToy } from "react-icons/tb";
import { FiArrowLeft } from "react-icons/fi";
import Link from "next/link";

const CheckOutPage = async () => {
  const cartItems = await getCart();
  const formattedItems = cartItems.map((item) => ({
    ...item,
    _id: item._id.toString(),
  }));

  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  return (
    <main className="min-h-screen bg-white dark:bg-[#0a0a0c] transition-colors duration-500 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="flex items-center gap-6">
            <div className={`h-16 w-1.5 rounded-full bg-gradient-to-b ${brandGradient} shadow-sm`} />
            <div className="space-y-1">
              <nav className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 mb-2">
                Secure Checkout
              </nav>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-gray-900 dark:text-white">
                Final <span className={`bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent`}>Step</span>
              </h2>
            </div>
          </div>

          <Link 
            href="/cart" 
            className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-[#ac75a8] transition-colors group"
          >
            <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" /> 
            Back to Cart
          </Link>
        </div>

        {/* Conditional Content */}
        {cartItems.length === 0 ? (
          <div className="relative overflow-hidden rounded-[3.5rem] border border-dashed border-gray-200 dark:border-white/10 bg-gray-50/50 dark:bg-white/[0.02] py-24 px-6 text-center">
            <div className="relative z-10 space-y-8">
              <div className="flex justify-center">
                <div className={`p-8 rounded-[2.5rem] bg-gradient-to-br ${brandGradient} opacity-20`}>
                   <TbHorseToy className="text-6xl text-[#ac75a8]" />
                </div>
              </div>
              
              <div className="space-y-3">
                <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white">
                  Your selection is empty
                </h2>
                <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto font-medium leading-relaxed">
                  You haven&apos;t selected any products for checkout yet. Let&apos;s find something special!
                </p>
              </div>

              <Link
                href="/products"
                className={`inline-flex items-center gap-3 px-10 py-4 rounded-2xl bg-gradient-to-r ${brandGradient} text-white font-black uppercase tracking-widest text-xs shadow-xl shadow-purple-500/30 hover:scale-105 transition-all active:scale-95`}
              >
                Explore Products
              </Link>
            </div>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-6 duration-1000">
            <CheckOut cartItems={formattedItems} />
          </div>
        )}
      </div>
    </main>
  );
};

export default CheckOutPage;