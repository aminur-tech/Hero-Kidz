import Logo from "@/components/layouts/Logo";
import React from "react";

const loading = () => {
  return (
    <div className="flex flex-col min-h-screen justify-center items-center  bg-white dark:bg-gray-900 gap-5">
      <h2 className="text-5xl font-bold animate-pulse text-gray-800 dark:text-gray-200 ">Loading</h2>
      <div className="animate-ping">
        <Logo></Logo>
      </div>
    </div>
  );
};

export default loading;
