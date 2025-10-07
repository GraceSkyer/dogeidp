"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { 
  User, 
  Shield, 
  Key, 
  Activity, 
  Clock, 
  CheckCircle, 
  LogOut,
  Copy,
  ExternalLink 
} from "lucide-react";

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [address, setAddress] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const addr = searchParams.get("address");
    if (!addr) {
      router.push("/");
    } else {
      setAddress(addr);
    }
  }, [searchParams, router]);

  const handleCopy = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLogout = () => {
    router.push("/");
  };

  const activities = [
    { action: "身份认证成功", time: "刚刚", status: "success" },
    { action: "钱包连接", time: "1 分钟前", status: "success" },
    { action: "会话创建", time: "1 分钟前", status: "success" },
  ];

  const stats = [
    { label: "认证次数", value: "1", icon: <Shield className="w-5 h-5" /> },
    { label: "活跃天数", value: "1", icon: <Activity className="w-5 h-5" /> },
    { label: "连接的 DApp", value: "0", icon: <Key className="w-5 h-5" /> },
  ];

  if (!address) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="card mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">用户仪表板</h1>
            <p className="text-gray-600">欢迎回来，Doge 用户！</p>
          </div>
          <button
            onClick={handleLogout}
            className="btn-secondary flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            退出登录
          </button>
        </div>
      </div>

      {/* Profile Card */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="md:col-span-2 card">
          <div className="flex items-start gap-4">
            <div className="bg-gradient-to-br from-doge-400 to-doge-500 p-4 rounded-full">
              <User className="w-8 h-8 text-white" />
            </div>
            <div className="flex-grow">
              <h2 className="text-xl font-bold mb-2">钱包信息</h2>
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-gray-600 block mb-1">钱包地址</label>
                  <div className="flex items-center gap-2">
                    <code className="bg-gray-100 px-3 py-2 rounded text-sm flex-grow overflow-x-auto">
                      {address}
                    </code>
                    <button
                      onClick={handleCopy}
                      className="p-2 hover:bg-gray-100 rounded transition-colors"
                      title="复制地址"
                    >
                      {copied ? (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      ) : (
                        <Copy className="w-5 h-5 text-gray-600" />
                      )}
                    </button>
                    <a
                      href={`https://dogechain.info/address/${address}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 hover:bg-gray-100 rounded transition-colors"
                      title="在区块链浏览器中查看"
                    >
                      <ExternalLink className="w-5 h-5 text-gray-600" />
                    </a>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-600 block mb-1">认证状态</label>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-green-700 font-semibold">已认证</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 block mb-1">会话有效期</label>
                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-blue-500" />
                      <span className="text-blue-700 font-semibold">24 小时</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="card">
          <h3 className="font-bold text-lg mb-4">身份统计</h3>
          <div className="space-y-4">
            {stats.map((stat, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gradient-to-r from-doge-50 to-amber-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="text-doge-600">{stat.icon}</div>
                  <span className="text-sm text-gray-700">{stat.label}</span>
                </div>
                <span className="font-bold text-doge-700">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activity Log */}
      <div className="card">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Activity className="w-6 h-6 text-doge-500" />
          最近活动
        </h2>
        <div className="space-y-3">
          {activities.map((activity, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <div>
                  <p className="font-medium">{activity.action}</p>
                  <p className="text-sm text-gray-600">{activity.time}</p>
                </div>
              </div>
              <span className="text-xs px-3 py-1 bg-green-100 text-green-700 rounded-full font-semibold">
                成功
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* DApp Integration Section */}
      <div className="card mt-8">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Key className="w-6 h-6 text-doge-500" />
          DApp 集成
        </h2>
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg text-center">
          <p className="text-gray-700 mb-4">
            使用您的 DogeIDP 身份登录各种去中心化应用
          </p>
          <button className="btn-primary">
            浏览可用的 DApp
          </button>
        </div>
      </div>

      {/* Security Tips */}
      <div className="card mt-8 bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-doge-200">
        <div className="flex items-start gap-4">
          <Shield className="w-8 h-8 text-doge-600 flex-shrink-0" />
          <div>
            <h3 className="font-bold text-lg mb-2 text-doge-800">安全提示</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• 请妥善保管您的钱包私钥，DogeIDP 永远不会要求您提供私钥</li>
              <li>• 定期检查您的活动日志，发现异常立即退出登录</li>
              <li>• 只在信任的设备上使用 DogeIDP 进行身份认证</li>
              <li>• 使用强密码保护您的钱包，启用双因素认证</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <Suspense fallback={
      <div className="container mx-auto px-4 py-8">
        <div className="card">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        </div>
      </div>
    }>
      <DashboardContent />
    </Suspense>
  );
}

