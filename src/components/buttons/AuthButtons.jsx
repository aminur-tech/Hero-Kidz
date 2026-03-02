"use client";

import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { FiLogOut, FiLogIn } from "react-icons/fi";

const AuthButtons = () => {
  const session = useSession();

  // Custom brand gradient from your uploaded image
  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  return (
    <div className="flex items-center gap-3">
      {session.status === "authenticated" ? (
        <button
          onClick={() => signOut()}
          className={`group relative flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-medium overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 active:scale-95 bg-gradient-to-r ${brandGradient}`}
        >
          {/* Subtle overlay for depth */}
          <span className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></span>
          <FiLogOut className="text-lg" />
          <span>Log Out</span>
        </button>
      ) : (
        <Link href={"/login"}>
          <button className={`group relative flex items-center gap-2 px-6 py-2.5 rounded-xl text-white font-bold transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25 active:scale-95 bg-gradient-to-r ${brandGradient}`}>
            {/* Subtle dark overlay on hover to give it "press" feel */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>

            <FiLogIn className="text-lg relative z-10" />
            <span className="relative z-10">Login</span>
          </button>
        </Link>
      )}
    </div>
  );
};

export default AuthButtons;