"use client";

import { useState } from "react";
import { Wallet, Shield, Zap, Users, ArrowRight, Sparkles } from "lucide-react";
import WalletConnect from "@/components/WalletConnect";
import { useRouter } from "next/navigation";

export default function Home() {
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState("");
  const router = useRouter();

  const handleConnect = (address: string) => {
    setIsConnected(true);
    setWalletAddress(address);
    // 连接成功后跳转到仪表板
    setTimeout(() => {
      router.push(`/dashboard?address=${address}`);
    }, 1000);
  };

  const features = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "安全可靠",
      description: "基于区块链技术的去中心化身份认证，保障您的数据安全"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "快速便捷",
      description: "一键连接钱包，即可完成身份认证，无需繁琐的注册流程"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "隐私保护",
      description: "您的个人信息完全由您掌控，无需担心隐私泄露"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 sm:py-12">
      {/* Hero Section */}
      <div className="text-center mb-12 sm:mb-16 pt-4 sm:pt-8 animate-fade-in">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-doge-400 blur-3xl opacity-30 rounded-full"></div>
            <div className="relative bg-gradient-to-br from-doge-300 to-doge-500 p-6 rounded-3xl">
              <Sparkles className="w-16 h-16 text-white" />
            </div>
          </div>
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-doge-600 to-doge-400 bg-clip-text text-transparent px-4">
          DogeIDP
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-gray-600 mb-3 sm:mb-4 px-4">
          狗狗币统一认证平台
        </p>
        <p className="text-base sm:text-lg text-gray-500 mb-8 sm:mb-12 max-w-2xl mx-auto px-4">
          基于 Dogecoin 区块链的去中心化身份认证系统，让您的数字身份更安全、更私密
        </p>

        {/* Wallet Connect Section */}
        <div className="max-w-md mx-auto">
          <WalletConnect onConnect={handleConnect} />
        </div>

        {isConnected && (
          <div className="mt-6 p-4 bg-green-50 border-2 border-green-200 rounded-lg inline-block">
            <p className="text-green-700 font-semibold">
              ✓ 已连接: {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
            </p>
          </div>
        )}
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        {features.map((feature, index) => (
          <div key={index} className="card hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="text-doge-500 mb-4">{feature.icon}</div>
            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
            <p className="text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>

      {/* How it Works Section */}
      <div className="card max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">如何使用</h2>
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="bg-doge-400 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
              1
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">连接钱包</h3>
              <p className="text-gray-600">点击上方"连接钱包"按钮，输入您的狗狗币钱包地址</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="bg-doge-400 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
              2
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">验证身份</h3>
              <p className="text-gray-600">系统将验证您的钱包地址并创建去中心化身份</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="bg-doge-400 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
              3
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">开始使用</h3>
              <p className="text-gray-600">完成认证后，您可以使用该身份访问各种 DApp 应用</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="mt-12 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto">
        <div className="text-center p-4 card">
          <div className="text-2xl sm:text-3xl font-bold text-doge-600 mb-2">1000+</div>
          <div className="text-sm sm:text-base text-gray-600">活跃用户</div>
        </div>
        <div className="text-center p-4 card">
          <div className="text-2xl sm:text-3xl font-bold text-doge-600 mb-2">50+</div>
          <div className="text-sm sm:text-base text-gray-600">合作 DApp</div>
        </div>
        <div className="text-center p-4 card">
          <div className="text-2xl sm:text-3xl font-bold text-doge-600 mb-2">99.9%</div>
          <div className="text-sm sm:text-base text-gray-600">可靠性</div>
        </div>
        <div className="text-center p-4 card">
          <div className="text-2xl sm:text-3xl font-bold text-doge-600 mb-2">24/7</div>
          <div className="text-sm sm:text-base text-gray-600">全天候服务</div>
        </div>
      </div>
    </div>
  );
}

