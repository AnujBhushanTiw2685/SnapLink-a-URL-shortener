import { Copy, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

const UrlResult = ({ shortUrl }) => {
  if (!shortUrl) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(shortUrl);
    toast.success('Copied to clipboard!');
  };

  return (
    <div className="mt-8 pt-6 border-t border-gray-100 animate-[fadeIn_0.5s_ease-out]">
      <div className="bg-green-50 rounded-xl p-5 border border-green-100">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-green-700">Success</span>
        </div>
        
        <div className="flex items-center gap-2 bg-white border border-green-200 rounded-lg p-2 shadow-sm">
          <a 
            href={shortUrl} 
            target="_blank" 
            rel="noreferrer"
            className="flex-1 text-indigo-600 font-medium truncate hover:underline px-2 text-lg"
          >
            {shortUrl}
          </a>
          <button
            onClick={handleCopy}
            className="p-2.5 bg-gray-50 hover:bg-indigo-50 text-gray-600 hover:text-indigo-600 rounded-lg transition-colors border border-gray-200"
            title="Copy to clipboard"
          >
            <Copy className="w-5 h-5" />
          </button>
        </div>
      </div>
      
      <div className="mt-4 text-center">
         <a href={shortUrl} target="_blank" rel="noreferrer" className="text-sm text-gray-500 hover:text-indigo-600 flex items-center justify-center gap-1">
           Test Link <ArrowRight className="w-3 h-3" />
         </a>
      </div>
    </div>
  );
};

export default UrlResult;