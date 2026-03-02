"use client";

import { createOrder } from "@/actions/server/Order";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState, useMemo } from "react";
import { FiLoader, FiTruck, FiMapPin, FiPhone, FiInfo } from "react-icons/fi";
import Swal from "sweetalert2";

const CheckOut = ({ cartItems = [] }) => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  const totalItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const totalPrice = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity * item.price, 0),
    [cartItems]
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target;
    const payload = {
      name: form.name.value,
      email: form.email.value,
      contact: form.contactNo.value,
      address: form.deliveryInfo.value,
      instruction: form.specialInstruction.value,
    };

    const result = await createOrder(payload);
    if (result.success) {
      Swal.fire({
        title: "Order Confirmed!",
        text: "Your toys are being packed! Expect delivery within 7 days.",
        icon: "success",
        confirmButtonColor: "#ac75a8",
        background: document.documentElement.classList.contains('dark') ? '#121214' : '#fff',
        color: document.documentElement.classList.contains('dark') ? '#fff' : '#000',
      });
      router.push("/");
    } else {
      Swal.fire({
        title: "Error",
        text: "Something went wrong. Please try again.",
        icon: "error",
        background: document.documentElement.classList.contains('dark') ? '#121214' : '#fff',
        color: document.documentElement.classList.contains('dark') ? '#fff' : '#000',
      });
      router.push("/cart");
    }
    setLoading(false);
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-[#0a0a0c]">
        <FiLoader className="animate-spin text-4xl text-[#ac75a8]" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 transition-colors duration-500">
      {/* Processing Overlay */}
      {loading && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md flex flex-col justify-center items-center gap-4 text-white">
          <FiLoader size={50} className="animate-spin text-[#bc709b]" />
          <h2 className="text-2xl font-black uppercase tracking-widest animate-pulse">Processing Order</h2>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* LEFT: DELIVERY FORM (8 Columns) */}
        <div className="lg:col-span-7 xl:col-span-8">
          <div className="flex items-center gap-3 mb-8">
            <div className={`p-3 rounded-2xl bg-gradient-to-br ${brandGradient} text-white`}>
              <FiTruck size={24} />
            </div>
            <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Delivery Details</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400">Full Name</label>
                <input
                  type="text"
                  name="name"
                  defaultValue={session?.user?.name}
                  className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/10 focus:ring-2 focus:ring-[#9b7bb6] outline-none transition-all text-gray-400 cursor-not-allowed"
                  required
                  readOnly
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400">Email Address</label>
                <input
                  type="email"
                  name="email"
                  defaultValue={session?.user?.email}
                  className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/10 focus:ring-2 focus:ring-[#9b7bb6] outline-none transition-all text-gray-400 cursor-not-allowed"
                  required
                  readOnly
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-500 dark:text-gray-400">
                <FiMapPin className="text-[#ac75a8]" /> Shipping Address
              </label>
              <textarea
                name="deliveryInfo"
                className="w-full px-5 py-4 rounded-2xl bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/10 focus:border-[#9b7bb6] outline-none transition-all dark:text-white"
                placeholder="Street name, Apartment, City, Postal Code"
                rows={3}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-500 dark:text-gray-400">
                  <FiPhone className="text-[#ac75a8]" /> Contact Number
                </label>
                <input
                  type="tel"
                  name="contactNo"
                  placeholder="+880"
                  className="w-full px-5 py-4 rounded-2xl bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/10 focus:border-[#9b7bb6] outline-none transition-all dark:text-white"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-500 dark:text-gray-400">
                  <FiInfo className="text-[#ac75a8]" /> Delivery Note
                </label>
                <input
                  type="text"
                  name="specialInstruction"
                  placeholder="e.g. Leave at front door"
                  className="w-full px-5 py-4 rounded-2xl bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/10 focus:border-[#9b7bb6] outline-none transition-all dark:text-white"
                />
              </div>
            </div>

            <button
              disabled={cartItems.length === 0 || loading}
              type="submit"
              className={`w-full py-5 rounded-2xl bg-gradient-to-r ${brandGradient} text-white font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-purple-500/20 hover:shadow-purple-500/40 hover:-translate-y-1 active:scale-95 transition-all disabled:opacity-50`}
            >
              Confirm Order (Cash on Delivery)
            </button>
          </form>
        </div>

        {/* RIGHT: ORDER SUMMARY (4 Columns) */}
        <div className="lg:col-span-5 xl:col-span-4">
          <div className="sticky top-24 bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/5 rounded-[2.5rem] p-8">
            <h2 className="text-xl font-black text-gray-900 dark:text-white mb-6 uppercase tracking-tight">Summary</h2>
            
            <div className="space-y-4 mb-8 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
              {cartItems.map((item) => (
                <div key={item._id} className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-white/5">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-gray-800 dark:text-gray-200 truncate uppercase">{item.title}</p>
                    <p className="text-[10px] text-gray-500 font-medium">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-sm font-black text-gray-900 dark:text-white">৳{(item.quantity * item.price).toLocaleString()}</p>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-gray-400">
                <span>Items Total</span>
                <span>{totalItems}</span>
              </div>
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-gray-400">
                <span>Shipping</span>
                <span className="text-green-500 italic">Free</span>
              </div>
              <div className="pt-6 border-t border-dashed border-gray-200 dark:border-white/10 flex justify-between items-end">
                <span className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">Total</span>
                <span className={`text-3xl font-black bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent`}>
                  ৳{totalPrice.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckOut;