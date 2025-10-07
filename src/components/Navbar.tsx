"use client";

import Link from "next/link";
import { Home, Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-white/80 backdrop-blur-sm border-b border-doge-200 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="bg-gradient-to-br from-doge-400 to-doge-500 p-2 rounded-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-doge-600 to-doge-400 bg-clip-text text-transparent">
              DogeIDP
            </span>
          </Link>
          
          <div className="flex items-center gap-2">
            <Link 
              href="/" 
              className="flex items-center gap-2 text-gray-700 hover:text-doge-600 transition-colors px-3 py-2 rounded-lg hover:bg-doge-50"
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">首页</span>
            </Link>
            <Link 
              href="/about" 
              className="text-gray-700 hover:text-doge-600 transition-colors px-3 py-2 rounded-lg hover:bg-doge-50"
            >
              <span className="hidden sm:inline">关于</span>
              <span className="sm:hidden">关于</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

