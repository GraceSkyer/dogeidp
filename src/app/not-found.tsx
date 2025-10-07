import Link from "next/link";
import { Home, AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-md mx-auto text-center">
        <div className="mb-8 flex justify-center">
          <div className="bg-doge-100 p-6 rounded-full">
            <AlertCircle className="w-16 h-16 text-doge-500" />
          </div>
        </div>
        
        <h1 className="text-6xl font-bold text-doge-600 mb-4">404</h1>
        <h2 className="text-2xl font-bold mb-4">页面未找到</h2>
        <p className="text-gray-600 mb-8">
          抱歉，您访问的页面不存在或已被移除。
        </p>
        
        <Link 
          href="/" 
          className="btn-primary inline-flex items-center gap-2"
        >
          <Home className="w-5 h-5" />
          返回首页
        </Link>
      </div>
    </div>
  );
}

