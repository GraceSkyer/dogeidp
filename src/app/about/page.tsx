"use client";

import { Shield, Zap, Lock, Globe, Users, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function About() {
  const features = [
    {
      icon: <Shield className="w-12 h-12" />,
      title: "去中心化认证",
      description: "基于区块链技术，无需中心化服务器存储用户数据，真正实现去中心化身份认证。"
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: "快速便捷",
      description: "一键连接钱包即可完成认证，无需繁琐的注册流程，极大提升用户体验。"
    },
    {
      icon: <Lock className="w-12 h-12" />,
      title: "隐私保护",
      description: "您的身份信息完全由您掌控，不会被第三方获取或滥用，保护您的隐私安全。"
    },
    {
      icon: <Globe className="w-12 h-12" />,
      title: "跨平台使用",
      description: "一个身份，多处使用。可以在各种支持 DogeIDP 的 DApp 中使用同一身份。"
    }
  ];

  const roadmap = [
    {
      phase: "Phase 1 - 当前",
      title: "基础功能",
      items: ["钱包地址认证", "用户仪表板", "活动日志", "基础安全保障"]
    },
    {
      phase: "Phase 2 - 开发中",
      title: "增强功能",
      items: ["多钱包支持", "签名验证", "DApp 集成", "社交恢复"]
    },
    {
      phase: "Phase 3 - 计划中",
      title: "高级功能",
      items: ["跨链支持", "DID 标准", "信誉系统", "API 服务"]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Back Button */}
      <Link href="/" className="inline-flex items-center gap-2 text-doge-600 hover:text-doge-700 mb-8 transition-colors">
        <ArrowLeft className="w-5 h-5" />
        返回首页
      </Link>

      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-doge-600 to-doge-400 bg-clip-text text-transparent">
          关于 DogeIDP
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          DogeIDP 是基于狗狗币区块链的去中心化身份认证平台，致力于为用户提供安全、便捷、隐私的数字身份解决方案。
        </p>
      </div>

      {/* Features */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">核心特性</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card hover:shadow-2xl transition-all duration-300">
              <div className="text-doge-500 mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Why Dogecoin */}
      <div className="card mb-16 bg-gradient-to-r from-doge-50 to-amber-50 border-2 border-doge-200">
        <div className="flex items-start gap-6">
          <div className="bg-doge-400 p-4 rounded-full flex-shrink-0">
            <Users className="w-10 h-10 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-4">为什么选择狗狗币？</h2>
            <div className="space-y-3 text-gray-700">
              <p>
                <strong>社区驱动：</strong>狗狗币拥有全球最活跃的加密货币社区之一，友好、包容、充满活力。
              </p>
              <p>
                <strong>低成本：</strong>狗狗币的交易费用极低，非常适合用于身份认证等高频场景。
              </p>
              <p>
                <strong>快速确认：</strong>区块确认时间短，用户可以快速完成身份验证。
              </p>
              <p>
                <strong>广泛支持：</strong>狗狗币被众多交易所和钱包支持，用户易于获取和使用。
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Roadmap */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">发展路线图</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {roadmap.map((phase, index) => (
            <div key={index} className="card">
              <div className="text-sm text-doge-600 font-semibold mb-2">{phase.phase}</div>
              <h3 className="text-xl font-bold mb-4">{phase.title}</h3>
              <ul className="space-y-2">
                {phase.items.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-700">
                    <div className="w-1.5 h-1.5 bg-doge-400 rounded-full"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="card">
        <h2 className="text-3xl font-bold mb-6">技术栈</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-lg mb-3 text-doge-700">前端技术</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Next.js 15 - React 框架</li>
              <li>• TypeScript - 类型安全</li>
              <li>• Tailwind CSS - 样式方案</li>
              <li>• Lucide Icons - 图标库</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-3 text-doge-700">区块链集成</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Dogecoin - 主链支持</li>
              <li>• 钱包连接协议</li>
              <li>• 签名验证机制</li>
              <li>• DID 标准（计划中）</li>
            </ul>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="mt-16 text-center card bg-gradient-to-r from-doge-400 to-doge-500 text-white">
        <h2 className="text-3xl font-bold mb-4">准备好开始了吗？</h2>
        <p className="text-lg mb-6 opacity-90">
          立即连接您的狗狗币钱包，体验去中心化身份认证
        </p>
        <Link href="/" className="inline-block bg-white text-doge-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors">
          立即开始
        </Link>
      </div>
    </div>
  );
}

