import { Link2, Sparkles, Loader2 } from 'lucide-react';

const UrlForm = ({ longUrl, setLongUrl, customCode, setCustomCode, handleSubmit, isLoading }) => {
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Long URL Input */}
      <div className="space-y-2">
        <label className="text-sm font-semibold text-gray-700 ml-1">Original URL</label>
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Link2 className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
          </div>
          <input
            type="url"
            required
            placeholder="https://example.com/long-link"
            className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
            value={longUrl}
            onChange={(e) => setLongUrl(e.target.value)}
          />
        </div>
      </div>

      {/* Custom Alias Input */}
      <div className="space-y-2">
        <label className="text-sm font-semibold text-gray-700 ml-1">
          Custom Alias <span className="text-gray-400 font-normal text-xs">(Optional)</span>
        </label>
        <div className="flex rounded-xl shadow-sm">
          <span className="inline-flex items-center px-4 rounded-l-xl border border-r-0 border-gray-200 bg-gray-100 text-gray-500 text-sm">
            /
          </span>
          <input
            type="text"
            maxLength={15}
            placeholder="my-custom-name"
            className="flex-1 min-w-0 block w-full px-4 py-3.5 border border-gray-200 rounded-r-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
            value={customCode}
            onChange={(e) => setCustomCode(e.target.value)}
          />
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transform transition-all active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" /> Processing...
          </>
        ) : (
          <>
            Shorten Now <Sparkles className="w-5 h-5" />
          </>
        )}
      </button>
    </form>
  );
};

export default UrlForm;