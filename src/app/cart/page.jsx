import { getCart } from "@/actions/server/cart";
import Cart from "@/components/home/Cart";
import { TbHorseToy } from "react-icons/tb";
import { FiShoppingBag, FiArrowRight } from "react-icons/fi";
import React from "react";
import Link from "next/link";

const CartPage = async () => {
  const cartItems = await getCart();
  const formattedItems = cartItems.map((item) => ({
    ...item,
    _id: item._id.toString(),
  }));

  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  return (
    <main className="min-h-screen bg-white dark:bg-[#0a0a0c] transition-colors duration-500 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. Header with Breadcrumb Style */}
        <div className="relative mb-16">
          <div className="flex items-center gap-6">
            {/* Branded Vertical Accent */}
            <div className={`h-16 w-1.5 rounded-full bg-gradient-to-b ${brandGradient} shadow-sm`} />
            
            <div className="space-y-1">
              <nav className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 mb-2">
                Store / Checkout / Cart
              </nav>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-gray-900 dark:text-white">
                Your <span className={`bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent`}>Toy Box</span>
              </h2>
            </div>
          </div>
        </div>

        {/* 2. Empty State Logic */}
        {cartItems.length === 0 ? (
          <section className="relative group overflow-hidden rounded-[3.5rem] border border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/[0.02] py-24 px-6 text-center transition-all duration-500 hover:border-[#9b7bb6]/30">
            {/* Large Ghost Icon in Background */}
            <FiShoppingBag className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] text-gray-200 dark:text-white/[0.02] -z-0 pointer-events-none transition-transform duration-700 group-hover:scale-110" />
            
            <div className="relative z-10 space-y-10">
              <div className="flex justify-center">
                <div className={`relative p-8 rounded-[2.5rem] bg-gradient-to-br ${brandGradient} shadow-2xl shadow-purple-500/20`}>
                   <TbHorseToy className="text-6xl text-white" />
                   {/* Decorative Sparkle */}
                   <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full blur-xl animate-pulse" />
                </div>
              </div>
              
              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white tracking-tight">
                  Your cart is feeling a bit lonely
                </h2>
                <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto leading-relaxed font-medium">
                  It looks like you haven&apos;t added any magic to your cart yet. Explore our latest collection to find the perfect gift.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/products"
                  className={`group/btn flex items-center gap-3 px-10 py-4 rounded-2xl bg-gradient-to-r ${brandGradient} text-white font-black uppercase tracking-widest text-[11px] shadow-xl shadow-purple-500/30 hover:shadow-purple-500/50 hover:-translate-y-1 transition-all duration-300`}
                >
                  Start Shopping 
                  <FiArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
                </Link>
                
                <Link
                  href="/categories"
                  className="px-10 py-4 rounded-2xl border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-300 font-black uppercase tracking-widest text-[11px] hover:bg-gray-50 dark:hover:bg-white/5 transition-all"
                >
                  View Collections
                </Link>
              </div>
            </div>
          </section>
        ) : (
          /* 3. Cart Items Section */
          <div className="animate-in fade-in slide-in-from-bottom-6 duration-1000 ease-out">
            <Cart cartItem={formattedItems} />
          </div>
        )}

        {/* 4. Small Trust Footer */}
        <div className="mt-16 pt-8 border-t border-gray-100 dark:border-white/5 flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
           <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 italic">Secure Checkout</p>
           <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 italic">Fast Delivery</p>
           <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 italic">Easy Returns</p>
        </div>
      </div>
    </main>
  );
};

export default CartPage;