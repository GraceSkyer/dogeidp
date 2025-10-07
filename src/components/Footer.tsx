"use client";

import { Heart, Github, Twitter, Globe } from "lucide-react";

export default function Footer() {
  const links = [
    { name: "Dogecoin 官网", url: "https://dogecoin.com", icon: <Globe className="w-4 h-4" /> },
    { name: "GitHub", url: "https://github.com/dogecoin/dogecoin", icon: <Github className="w-4 h-4" /> },
    { name: "Twitter", url: "https://twitter.com/dogecoin", icon: <Twitter className="w-4 h-4" /> },
    { name: "Reddit", url: "https://reddit.com/r/dogecoin", icon: <Globe className="w-4 h-4" /> },
  ];

  const resources = [
    { name: "区块链浏览器", url: "https://dogechain.info" },
    { name: "钱包下载", url: "https://dogecoin.com/#wallets" },
    { name: "开发文档", url: "https://dogecoin.com/developers" },
    { name: "社区论坛", url: "https://reddit.com/r/dogecoindev" },
  ];

  return (
    <footer className="bg-gradient-to-r from-doge-50 to-amber-50 border-t border-doge-200 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-doge-700">关于 DogeIDP</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              DogeIDP 是基于狗狗币区块链的去中心化身份认证平台，致力于为用户提供安全、便捷的数字身份解决方案。
            </p>
          </div>

          {/* Links Section */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-doge-700">友情链接</h3>
            <ul className="space-y-2">
              {links.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-doge-600 text-sm flex items-center gap-2 transition-colors"
                  >
                    {link.icon}
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Section */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-doge-700">资源导航</h3>
            <ul className="space-y-2">
              {resources.map((resource, index) => (
                <li key={index}>
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-doge-600 text-sm transition-colors"
                  >
                    {resource.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-doge-200 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-600">
              © 2025 DogeIDP. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              <span>for the Doge community</span>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="text-xs text-gray-600 text-center">
            ⚠️ 免责声明：本平台为演示项目，仅供学习和研究使用。请勿在生产环境中使用未经审计的代码。
          </p>
        </div>
      </div>
    </footer>
  );
}

