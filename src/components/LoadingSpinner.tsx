export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-doge-200 border-t-doge-500 rounded-full animate-spin"></div>
        <div className="mt-4 text-center text-gray-600">加载中...</div>
      </div>
    </div>
  );
}

