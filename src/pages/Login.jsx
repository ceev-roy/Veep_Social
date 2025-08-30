import React from "react";
import { Star, Zap } from "lucide-react";
import { SignIn } from "@clerk/clerk-react";
import { assets } from "../assets/assets";

const Login = () => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Background Image */}
      <img
        src={assets.bgImage}
        alt=""
        className="absolute top-0 left-0 -z-1 w-full h-full object-cover"
      />

      {/* Left Section : Branding */}
      <div className="flex-1 flex flex-col items-start justify-between p-6 md:p-10 lg:pl-40">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <span className="relative inline-flex">
            <span className="absolute inset-0 rounded-md bg-gradient-to-tr from-indigo-500 to-purple-600 opacity-80 blur-[2px]" />
            <span className="relative rounded-md p-1 bg-gradient-to-tr from-indigo-500 to-purple-600">
              <Zap className="w-5 h-5 text-white" />
            </span>
          </span>
          <span className="text-2xl md:text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600">
            Veep
          </span>
        </div>

        {/* Users + Stars + Text */}
        <div>
          <div className="flex items-center gap-3 mb-4 max-md:mt-10">
            <img src={assets.group_users} alt="" className="h-8 md:h-10" />
            <div>
              <div className="flex">
                {Array(5)
                  .fill(0)
                  .map((_, i) => (
                    <Star
                      key={i}
                      className="size-4 md:size-4.5 text-transparent fill-amber-500"
                    />
                  ))}
              </div>
              <p>Used by 12k+ developers</p>
            </div>
          </div>

          <h1 className="text-3xl md:text-6xl md:pb-2 font-bold bg-gradient-to-r from-indigo-950 to-indigo-800 bg-clip-text text-transparent">
            More than just friends truly connect
          </h1>
          <p className="text-xl md:text-3xl text-indigo-900 max-w-72">
            connect with global community on Veep
          </p>
        </div>
        <span className="md:h-10"></span>
      </div>

      {/* Right Section : Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          <SignIn
            appearance={{
              elements: {
                formButtonPrimary:
                  "bg-indigo-800 hover:bg-indigo-700 text-white",
              },
            }}
            signInUrl="/"
            afterSignInUrl="/"
          />
        </div>
      </div>
    </div>
  );
};

export default Login;
