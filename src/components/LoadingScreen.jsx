
export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center z-50">
      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-extrabold mb-8 animate-pulse text-gray-900 text-center">
        Investment & Finance USA
      </h1>

      {/* Animated Dots Loader */}
      <div className="flex space-x-3 mb-6">
        <span className="w-4 h-4 bg-blue-500 rounded-full animate-bounce"></span>
        <span className="w-4 h-4 bg-green-500 rounded-full animate-bounce delay-150"></span>
        <span className="w-4 h-4 bg-yellow-500 rounded-full animate-bounce delay-300"></span>
      </div>


      {/* Subtitle */}
      <p className="mt-6 text-gray-600 text-center text-lg animate-pulse max-w-sm">
        Preparing your financial insights...
      </p>
    </div>
  );
}
