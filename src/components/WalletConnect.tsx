"use client";

import { useState } from "react";
import { Wallet, Loader2 } from "lucide-react";

interface WalletConnectProps {
  onConnect: (address: string) => void;
}

export default function WalletConnect({ onConnect }: WalletConnectProps) {
  const [address, setAddress] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const validateDogeAddress = (addr: string): boolean => {
    // 狗狗币地址通常以 D 开头，长度为 34 个字符
    const dogeAddressRegex = /^D[5-9A-HJ-NP-U][1-9A-HJ-NP-Za-km-z]{32}$/;
    return dogeAddressRegex.test(addr);
  };

  const handleConnect = async () => {
    setError("");
    
    if (!address) {
      setError("请输入钱包地址");
      return;
    }

    if (!validateDogeAddress(address)) {
      setError("无效的狗狗币地址格式");
      return;
    }

    setIsLoading(true);
    
    // 模拟连接延迟
    setTimeout(() => {
      setIsLoading(false);
      onConnect(address);
    }, 1500);
  };

  const handleDemoConnect = () => {
    const demoAddress = "DH5yaieqoZN36fDVciNyRueRGvGLR3mr7L";
    setAddress(demoAddress);
    setError("");
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      onConnect(demoAddress);
    }, 1500);
  };

  return (
    <div className="card">
      <div className="flex items-center justify-center gap-3 mb-6">
        <Wallet className="w-8 h-8 text-doge-500" />
        <h2 className="text-2xl font-bold">连接钱包</h2>
      </div>
      
      <div className="space-y-4">
        <div>
          <label htmlFor="wallet-address" className="block text-sm font-medium text-gray-700 mb-2">
            狗狗币钱包地址
          </label>
          <input
            id="wallet-address"
            type="text"
            value={address}
            onChange={(e) => {
              setAddress(e.target.value);
              setError("");
            }}
            placeholder="输入您的 DOGE 地址 (以 D 开头)"
            className="input-field"
            disabled={isLoading}
          />
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        <button
          onClick={handleConnect}
          disabled={isLoading}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              连接中...
            </>
          ) : (
            <>
              <Wallet className="w-5 h-5" />
              连接钱包
            </>
          )}
        </button>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">或</span>
          </div>
        </div>

        <button
          onClick={handleDemoConnect}
          disabled={isLoading}
          className="btn-secondary w-full"
        >
          使用演示地址
        </button>

        <p className="text-xs text-gray-500 text-center mt-4">
          此为演示版本，实际生产环境将集成真实的钱包连接功能
        </p>
      </div>
    </div>
  );
}

