import { useState } from 'react';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';
import Header from './components/Header';
import UrlForm from './components/UrlForm';
import UrlResult from './components/UrlResult';

function App() {
  const [longUrl, setLongUrl] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [shortUrl, setShortUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const BASE_URL = import.meta.env.VITE_BACKEND_URL;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setShortUrl(null);

    try {
      const response = await axios.post(`${BASE_URL}/api/url/shorten`, {
        longUrl,
        urlCode: customCode || undefined 
      });

      const { urlCode } = response.data;
      const fullLink = `${BASE_URL}/${urlCode}`;
      
      setShortUrl(fullLink);
      toast.success('Link shortened successfully!');
      
      setLongUrl('');
      setCustomCode('');
      
    } catch (error) {
      console.error("Backend Error:", error);
      const errorMsg = error.response?.data?.error || 'Failed to shorten URL';
      toast.error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Toaster position="bottom-center" />

      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        
        {/* 1. Header Component */}
        <Header />

        <div className="p-8 pt-10">
          
          {/* 2. Form Component */}
          <UrlForm 
            longUrl={longUrl}
            setLongUrl={setLongUrl}
            customCode={customCode}
            setCustomCode={setCustomCode}
            handleSubmit={handleSubmit}
            isLoading={isLoading}
          />

          {/* 3. Result Component */}
          <UrlResult shortUrl={shortUrl} />

        </div>
      </div>
      
      <div className="absolute bottom-4 text-gray-400 text-xs text-center w-full">
        MERN Stack URL Shortener
      </div>
    </div>
  );
}

export default App;