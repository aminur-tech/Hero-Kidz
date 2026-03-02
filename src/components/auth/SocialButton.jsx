"use client";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { FcGoogle } from "react-icons/fc"; // Switch to FcGoogle for the authentic multi-color look

export const SocialButtons = () => {
  const params = useSearchParams();
  const callbackUrl = params.get("callbackUrl") || "/";

  const handleSignIn = async () => {
    await signIn("google", {
      callbackUrl: callbackUrl,
    });
  };

  return (
    <div className="flex flex-col gap-3 mt-4">
      <button
        type="button"
        onClick={handleSignIn}
        className="group relative flex items-center justify-center gap-3 w-full py-4 rounded-2xl bg-white dark:bg-white/[0.03] border border-gray-100 dark:border-white/10 hover:border-[#ac75a8]/50 hover:bg-gray-50 dark:hover:bg-white/[0.06] transition-all duration-300 shadow-sm"
      >
        {/* Subtle inner glow on hover */}
        <div className="absolute inset-0 rounded-2xl bg-[#ac75a8] opacity-0 group-hover:opacity-[0.03] transition-opacity" />
        
        <FcGoogle className="text-2xl group-hover:scale-110 transition-transform duration-300" />
        
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
          Continue with Google
        </span>
      </button>

    </div>
  );
};