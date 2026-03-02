"use client";

import { decreaseItemDb, deleteItemsFromCart, increaseItemDb } from "@/actions/server/cart";
import Image from "next/image";
import { useState } from "react";
import { FiPlus, FiMinus, FiTrash2, FiLoader } from "react-icons/fi";
import Swal from "sweetalert2";

const CartItem = ({ item, removeItem, updateQuantity }) => {
  const { title, image, quantity, price, _id } = item;
  const [loading, setLoading] = useState(false);
  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  // Professional SweetAlert Helper
  const toast = (title, icon) => {
    Swal.fire({
      title,
      icon,
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 3000,
      background: document.documentElement.classList.contains('dark') ? '#121214' : '#fff',
      color: document.documentElement.classList.contains('dark') ? '#fff' : '#000',
    });
  };

  const handleDeleteCart = async () => {
    Swal.fire({
      title: "Remove Item?",
      text: "Are you sure you want to remove this toy from your box?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ac75a8",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, remove it!",
      background: document.documentElement.classList.contains('dark') ? '#121214' : '#fff',
      color: document.documentElement.classList.contains('dark') ? '#fff' : '#000',
    }).then(async (result) => {
      if (result.isConfirmed) {
        setLoading(true);
        const res = await deleteItemsFromCart(_id);
        if (res.success) {
          removeItem(_id);
          toast("Item removed from cart", "success");
        } else {
          toast("Failed to remove item", "error");
        }
        setLoading(false);
      }
    });
  };

  const handleUpdate = async (type) => {
    setLoading(true);
    const result = type === 'inc' 
      ? await increaseItemDb(_id, quantity) 
      : await decreaseItemDb(_id, quantity);

    if (result.success) {
      updateQuantity(_id, type === 'inc' ? quantity + 1 : quantity - 1);
      toast(type === 'inc' ? "Quantity increased" : "Quantity decreased", "success");
    }
    setLoading(false);
  };

  return (
    <div className="group relative flex items-center gap-4 p-4 mb-4 bg-white dark:bg-white/[0.03] border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-md transition-all duration-300 rounded-[2rem] overflow-hidden">
      
      {/* Loading Overlay */}
      {loading && (
        <div className="absolute inset-0 z-20 bg-white/50 dark:bg-black/40 backdrop-blur-[2px] flex items-center justify-center">
          <FiLoader className="animate-spin text-[#ac75a8] text-2xl" />
        </div>
      )}

      {/* Product Image */}
      <div className="relative w-20 h-20 md:w-24 md:h-24 bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden flex-shrink-0">
        <Image
          src={image}
          alt={title}
          fill
          className="object-contain p-2 transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Info Section */}
      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-sm md:text-base text-gray-800 dark:text-gray-100 truncate pr-4">
          {title}
        </h3>
        <p className="text-xs font-bold text-[#ac75a8] mt-1">
          ৳ {price.toLocaleString()}
        </p>

        {/* Quantity Controls */}
        <div className="flex items-center gap-3 mt-3">
          <div className="flex items-center bg-gray-100 dark:bg-white/5 rounded-xl p-1 border border-gray-200 dark:border-white/10">
            <button
              className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-white/10 text-gray-500 transition-colors disabled:opacity-30"
              onClick={() => handleUpdate('dec')}
              disabled={quantity === 1 || loading}
            >
              <FiMinus className="text-xs" />
            </button>
            <span className="w-8 text-center text-xs font-black text-gray-700 dark:text-gray-200">
              {quantity}
            </span>
            <button
              className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-white/10 text-gray-500 transition-colors disabled:opacity-30"
              onClick={() => handleUpdate('inc')}
              disabled={quantity === 10 || loading}
            >
              <FiPlus className="text-xs" />
            </button>
          </div>
        </div>
      </div>

      {/* Total & Delete */}
      <div className="flex flex-col items-end justify-between self-stretch py-1">
        <button
          onClick={handleDeleteCart}
          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-all"
        >
          <FiTrash2 className="text-lg" />
        </button>
        
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-0.5">Subtotal</p>
          <p className={`text-lg font-black bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent`}>
            ৳ {(price * quantity).toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CartItem;