"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <Link href="/dashboard" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-teslamr-blue rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">T</span>
            </div>
            <span className="text-xl font-bold text-gray-900">
              TeslaMR <span className="text-teslamr-blue">Simulator</span>
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex space-x-4">
            <Link
              href="/dashboard"
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                pathname === "/dashboard"
                  ? "bg-teslamr-blue text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              Dashboard
            </Link>
            <Link
              href="/simulator"
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                pathname === "/simulator"
                  ? "bg-teslamr-blue text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              Simulator
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

