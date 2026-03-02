"use client";

import { useMemo, useState } from "react";
import CartItem from "../cards/CartItem";
import Link from "next/link";
import { FiChevronRight, FiShield } from "react-icons/fi";

const Cart = ({ cartItem = [] }) => {
  const [items, setItems] = useState(cartItem);
  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const removeItem = (id) => {
    setItems((prevItems) => prevItems.filter((item) => item._id != id));
  };

  const updateQuantity = (id, q) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item._id == id ? { ...item, quantity: q } : item
      )
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      {/* LEFT: CART ITEMS (Wider Column) */}
      <div className="lg:col-span-2 space-y-2">
        {items.map((item) => (
          <CartItem
            key={item._id.toString()}
            item={{ ...item, _id: item._id.toString() }}
            removeItem={removeItem}
            updateQuantity={updateQuantity}
          />
        ))}
      </div>

      {/* RIGHT: SUMMARY CARD (Professional Sidebar) */}
      <div className="lg:col-span-1 sticky top-24">
        <div className="bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/5 rounded-[2.5rem] p-6 shadow-sm">
          <h2 className="text-xl font-black text-gray-900 dark:text-white mb-6 tracking-tight">
            Order Summary
          </h2>

          {/* Mini Item List */}
          <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
            {items.map((item) => (
              <div key={item._id} className="flex justify-between items-start gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-gray-700 dark:text-gray-200 truncate uppercase tracking-tighter">
                    {item.title}
                  </p>
                  <p className="text-[10px] text-gray-400 font-medium">
                    Qty: {item.quantity} × ৳{item.price.toLocaleString()}
                  </p>
                </div>
                <p className="text-xs font-black text-gray-800 dark:text-gray-100 whitespace-nowrap">
                  ৳{(item.price * item.quantity).toLocaleString()}
                </p>
              </div>
            ))}
          </div>

          <div className="my-6 border-t border-dashed border-gray-200 dark:border-white/10" />

          {/* Pricing Calculation */}
          <div className="space-y-3">
            <div className="flex justify-between text-sm font-medium text-gray-500">
              <span>Items Total</span>
              <span>{totalItems}</span>
            </div>
            <div className="flex justify-between text-sm font-medium text-gray-500">
              <span>Shipping</span>
              <span className="text-green-500 font-bold uppercase text-[10px]">Calculated at next step</span>
            </div>
            
            <div className="pt-4 flex justify-between items-end">
              <span className="text-sm font-black uppercase tracking-widest text-gray-400">Total Price</span>
              <span className={`text-3xl font-black bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent`}>
                ৳{totalPrice.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Professional Action Button */}
          <Link
            href="/checkout"
            className={`group relative flex items-center justify-center gap-2 w-full mt-8 py-4 rounded-2xl bg-gradient-to-r ${brandGradient} text-white text-xs font-black uppercase tracking-[0.2em] transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/40 active:scale-95 disabled:grayscale disabled:opacity-50`}
            style={{ pointerEvents: items.length ? 'auto' : 'none' }}
          >
            Confirm Order
            <FiChevronRight className="group-hover:translate-x-1 transition-transform" />
          </Link>

          {/* Trust Badge */}
          <div className="mt-6 flex items-center justify-center gap-2 text-gray-400 dark:text-gray-500 text-[9px] font-bold uppercase tracking-widest">
            <FiShield className="text-[#9b7bb6] text-sm" />
            Secure & Encrypted Checkout
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;