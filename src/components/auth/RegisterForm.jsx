"use client";
import Link from "next/link";
import { SocialButtons } from "./SocialButton";
import { useState } from "react";
import { postUser } from "@/actions/server/auth";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import Swal from "sweetalert2";
import { AiOutlineLoading } from "react-icons/ai";
import { FiEye, FiEyeOff, FiUserPlus } from "react-icons/fi";

export const RegisterForm = () => {
  const params = useSearchParams();
  const router = useRouter();
  const callbackUrl = params.get("callbackUrl") || "/";
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Validation Logic
    if (!form.email.endsWith("gmail.com")) {
      showError("We only Accept Gmail", "অনুগ্রহ করে Gmail ব্যবহার করুন");
      setLoading(false);
      return;
    }

    if (form.password.length < 6) {
      showError("Weak Password", "কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন");
      setLoading(false);
      return;
    }

    const result = await postUser(form);

    if (result.acknowledged) {
      const authResult = await signIn("credentials", {
        email: form.email,
        password: form.password,
        redirect: false,
        callbackUrl: callbackUrl,
      });
      
      if (authResult.ok) {
        Swal.fire({
          icon: "success",
          title: "Welcome to Hero Kidz!",
          text: "Registration successful.",
          showConfirmButton: false,
          timer: 1500,
        });
        router.push(callbackUrl);
      }
    } else {
      showError("Account Exists", "এই ইমেইলে একটি একাউন্ট আছে। লগইন করুন।");
    }
    setLoading(false);
  };

  // Helper for consistent themed errors
  const showError = (title, text) => {
    Swal.fire({
      icon: "error",
      title,
      text,
      confirmButtonColor: "#ac75a8",
      background: document.documentElement.classList.contains('dark') ? '#1a1a1a' : '#fff',
      color: document.documentElement.classList.contains('dark') ? '#fff' : '#000',
    });
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-white dark:bg-[#0a0a0c] transition-colors duration-500 px-4 py-12 overflow-hidden">
      
      {/* Decorative Background */}
      <div className={`absolute -top-24 -left-24 w-96 h-96 bg-gradient-to-br ${brandGradient} opacity-10 blur-[100px] rounded-full`} />
      <div className={`absolute -bottom-24 -right-24 w-96 h-96 bg-gradient-to-br ${brandGradient} opacity-10 blur-[100px] rounded-full`} />

      {/* Modern Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 z-50 backdrop-blur-md bg-white/30 dark:bg-black/60 flex flex-col justify-center items-center gap-4 transition-all">
          <AiOutlineLoading size={50} className="animate-spin text-[#ac75a8]" />
          <h2 className="text-xl font-black uppercase tracking-widest text-[#ac75a8] animate-pulse">Creating Hero...</h2>
        </div>
      )}

      <div className="relative z-10 w-full max-w-md">
        <div className="bg-white dark:bg-white/[0.03] border border-gray-100 dark:border-white/10 shadow-2xl rounded-[3rem] p-8 md:p-10 backdrop-blur-xl">
          
          <div className="text-center mb-8">
            <h2 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter mb-2">
              Join the <span className={`bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent`}>Hub</span>
            </h2>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">Start your kid&apos;s adventure</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name Input */}
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="John Doe"
                className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-transparent focus:border-[#ac75a8] outline-none transition-all dark:text-white"
                onChange={handleChange}
                required
              />
            </div>

            {/* Email Input */}
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Gmail Address</label>
              <input
                type="email"
                name="email"
                placeholder="hero@gmail.com"
                className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-transparent focus:border-[#ac75a8] outline-none transition-all dark:text-white"
                onChange={handleChange}
                required
              />
            </div>

            {/* Password Input */}
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="min 6 characters"
                  className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-transparent focus:border-[#ac75a8] outline-none transition-all dark:text-white pr-14"
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-[#ac75a8]"
                >
                  {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                </button>
              </div>
            </div>

            <button
              disabled={loading}
              type="submit"
              className={`w-full py-4 rounded-2xl bg-gradient-to-r ${brandGradient} text-white font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-purple-500/20 hover:shadow-purple-500/40 hover:-translate-y-1 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2`}
            >
              <FiUserPlus className="text-lg" /> Create Hero Profile
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100 dark:border-white/10"></div></div>
            <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest"><span className="bg-white dark:bg-[#111113] px-4 text-gray-400">Quick Join</span></div>
          </div>

          <SocialButtons />

          <p className="text-center text-[10px] font-black text-gray-500 dark:text-gray-400 mt-8 uppercase tracking-widest">
            Already a member?{" "}
            <Link href="/login" className="text-[#ac75a8] hover:underline underline-offset-4 font-black">
              Login to Hub
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;