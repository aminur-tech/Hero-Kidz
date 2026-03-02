"use client";
import { handleCart } from "@/actions/server/cart";
import { useSession } from "next-auth/react";
import { usePathname, useRouter } from "next/navigation";
import React, { useState } from "react";
import { FaCartPlus } from "react-icons/fa";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import Swal from "sweetalert2";

const CartButton = ({ product }) => {
  const session = useSession();
  const path = usePathname();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const islogin = session?.status === "authenticated";

  // Brand color from your theme
  const brandColor = "text-[#9b7bb6]";
  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  const handleAdd2Cart = async () => {
    setIsLoading(true);
    if (islogin) {
      const result = await handleCart(product._id);
      if (result.success) {
        Swal.fire({
          title: "Added to Cart",
          text: `${product.title} has been added to the cart`,
          icon: "success",
          background: document.documentElement.classList.contains('dark') ? '#121214' : '#fff',
          color: document.documentElement.classList.contains('dark') ? '#fff' : '#000',
          showCancelButton: true,
          confirmButtonColor: "#ac75a8",
          cancelButtonColor: "#6b7280",
          cancelButtonText: "Continue Shopping",
          confirmButtonText: "Go to Checkout",
        }).then((res) => {
          if (res.isConfirmed) router.push("/cart");
        });
      } else {
        Swal.fire("Oops", "Something went wrong", "error");
      }
      setIsLoading(false);
    } else {
      router.push(`/login?callbackUrl=${path}`);
      setIsLoading(false);
    }
  };

  return (
    <button
      disabled={session.status === "loading" || isLoading}
      onClick={handleAdd2Cart}
      className="group relative w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border-2 border-[#9b7bb6]/30 dark:border-[#9b7bb6]/20 bg-transparent hover:bg-[#9b7bb6]/5 transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
    >
      {/* Subtle hover glow effect */}
      <div className={`absolute inset-0 bg-gradient-to-r ${brandGradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
      
      {isLoading ? (
        <AiOutlineLoading3Quarters className="animate-spin text-[#ac75a8]" />
      ) : (
        <FaCartPlus className={`text-sm ${brandColor} group-hover:scale-110 transition-transform`} />
      )}
      
      <span className="text-[10px] font-black uppercase tracking-widest text-gray-700 dark:text-gray-200">
        {isLoading ? "Adding..." : "Add to Cart"}
      </span>
    </button>
  );
};

export default CartButton;