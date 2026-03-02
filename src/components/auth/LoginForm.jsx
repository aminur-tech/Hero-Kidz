"use client";
import Link from "next/link";
import { SocialButtons } from "./SocialButton";
import { signIn } from "next-auth/react";
import Swal from "sweetalert2";
import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
import { AiOutlineLoading } from "react-icons/ai";
import { FiUser, FiShield, FiEye, FiEyeOff } from "react-icons/fi"; // Added Eye icons

const LoginForm = () => {
  const params = useSearchParams();
  const router = useRouter();
  const callback = params.get("callbackUrl") || "/";
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // Toggle state
  
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
  };

  const fillDemo = (role) => {
    if (role === "admin") {
      setCredentials({ email: "admin.herokidz@gmail.com", password: "admin123" });
    } else {
      setCredentials({ email: "user.herokidz@gmail.com", password: "user123" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const result = await signIn("credentials", {
      email: credentials.email,
      password: credentials.password,
      redirect: false,
      callbackUrl: callback,
    });

    if (!result.ok) {
      Swal.fire({
        icon: "error",
        title: "Access Denied",
        text: "Credentials not recognized.",
        confirmButtonColor: "#ac75a8",
        background: document.documentElement.classList.contains('dark') ? '#1a1a1a' : '#fff',
        color: document.documentElement.classList.contains('dark') ? '#fff' : '#000',
      });
    } else {
      Swal.fire({
        icon: "success",
        title: "Identity Verified",
        timer: 1500,
        showConfirmButton: false,
      });
      router.push(callback);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-white dark:bg-[#0a0a0c] transition-colors duration-500 px-4 py-12 overflow-hidden">
      
      {/* Background Decor */}
      <div className={`absolute -top-24 -left-24 w-96 h-96 bg-gradient-to-br ${brandGradient} opacity-10 blur-[100px] rounded-full`} />
      <div className={`absolute -bottom-24 -right-24 w-96 h-96 bg-gradient-to-br ${brandGradient} opacity-10 blur-[100px] rounded-full`} />

      {loading && (
        <div className="fixed inset-0 z-50 backdrop-blur-md bg-white/30 dark:bg-black/60 flex flex-col justify-center items-center gap-4 transition-all">
          <AiOutlineLoading size={50} className="animate-spin text-[#ac75a8]" />
          <h2 className="text-xl font-black uppercase tracking-widest text-[#ac75a8] animate-pulse">Verifying...</h2>
        </div>
      )}

      <div className="relative z-10 w-full max-w-md">
        <div className="bg-white dark:bg-white/[0.03] border border-gray-100 dark:border-white/10 shadow-2xl rounded-[3rem] p-8 md:p-10 backdrop-blur-xl">
          
          <div className="text-center mb-8">
            <h2 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter mb-2">
              Kidz <span className={`bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent`}>Hub</span>
            </h2>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">Authorized Access Only</p>
          </div>

          {/* Demo Buttons */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            <button type="button" onClick={() => fillDemo('user')} className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-gray-50 dark:bg-white/5 border border-dashed border-gray-200 dark:border-white/10 text-[10px] font-black uppercase tracking-widest text-gray-500 hover:border-[#ac75a8] hover:text-[#ac75a8] transition-all">
              <FiUser /> Demo User
            </button>
            <button type="button" onClick={() => fillDemo('admin')} className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-gray-50 dark:bg-white/5 border border-dashed border-gray-200 dark:border-white/10 text-[10px] font-black uppercase tracking-widest text-gray-500 hover:border-[#ac75a8] hover:text-[#ac75a8] transition-all">
              <FiShield /> Demo Admin
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Email Address</label>
              <input
                type="email"
                name="email"
                value={credentials.email}
                onChange={handleChange}
                placeholder="hero@gmail.com"
                className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-transparent focus:border-[#ac75a8] outline-none transition-all dark:text-white"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Password</label>
              <div className="relative group">
                <input
                  type={showPassword ? "text" : "password"} // Dynamic Type
                  name="password"
                  value={credentials.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-transparent focus:border-[#ac75a8] outline-none transition-all dark:text-white pr-14"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-[#ac75a8] transition-colors"
                >
                  {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                </button>
              </div>
            </div>

            <button
              disabled={loading}
              type="submit"
              className={`w-full py-4 rounded-2xl bg-gradient-to-r ${brandGradient} text-white font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-purple-500/20 hover:shadow-purple-500/40 hover:-translate-y-1 transition-all active:scale-95 disabled:opacity-50`}
            >
              Login to Hub
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100 dark:border-white/10"></div></div>
            <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest"><span className="bg-white dark:bg-[#121214] px-4 text-gray-400">Social Connect</span></div>
          </div>

          <SocialButtons />

          <p className="text-center text-[10px] font-black text-gray-500 dark:text-gray-400 mt-8 uppercase tracking-widest">
            First mission?{" "}
            <Link href={`/register?callbackUrl=${callback}`} className="text-[#ac75a8] hover:underline underline-offset-4">Create Account</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;