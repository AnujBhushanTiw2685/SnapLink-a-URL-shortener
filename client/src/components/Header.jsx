import { Scissors } from 'lucide-react';

const Header = () => {
  return (
    <div className="bg-indigo-600 p-8 text-center relative overflow-hidden">
      {/* Decorative background gradient */}
      <div className="absolute top-0 left-0 w-full h-full bg-linear-to-br from-indigo-600 to-purple-700 opacity-90"></div>
      
      <div className="relative z-10">
        <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-inner">
          <Scissors className="text-white w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold text-white tracking-tight">SnapLink</h1>
        <p className="text-indigo-100 mt-2 text-sm font-medium">Shorten URLs efficiently</p>
      </div>
    </div>
  );
};

export default Header;