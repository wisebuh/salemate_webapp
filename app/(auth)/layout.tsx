
import React from "react"
import MyCarousel from "@/components/corousel/courosel"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      {/* LEFT PANEL */}
      <div className="hidden lg:flex relative flex-col justify-between bg-linear-to-br from-gray-900 to-black p-12 overflow-hidden">

        {/* Logo */}
        <a href="/" className="flex items-center gap-2 z-10">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
              />
            </svg>
          </div>
          <span className="text-white font-semibold text-lg">
            Salemate
          </span>
        </a>

        {/* CAROUSEL */}
        <div className="relative z-10 mt-10">
          <MyCarousel />
        </div>

      </div>

      {/* RIGHT PANEL */}
      <div className="flex flex-col">

        {/* Mobile logo */}
        <div className="flex justify-between items-center px-6 py-5 lg:hidden">
          <a href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 bg-blue-500 rounded-lg flex items-center justify-center">
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              </svg>
            </div>
            <span className="font-semibold text-gray-900">
              Salemate
            </span>
          </a>
        </div>

        {/* CONTENT */}
        <div className="flex-1 flex items-center justify-center px-6 py-12">
          <div className="w-full max-w-md">
            {children}
          </div>
        </div>

        {/* FOOTER */}
        <p className="text-center text-xs text-gray-400 py-6">
          © {new Date().getFullYear()} Salemate. All rights reserved.
        </p>
      </div>

    </div>
  )
}