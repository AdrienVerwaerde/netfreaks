export default function Loader() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <div className="flex flex-col items-center gap-6">
        <div className="text-md font-bold text-cyan-500 animate-pulse">
          Loading the best movies
        </div>
        <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden">
          <div className="h-full bg-cyan-500 animate-loading-bar"></div>
        </div>
      </div>
    </div>
  );
}
