import React, { useState, useEffect } from 'react';
import { Key, Eye, EyeOff, AlertCircle, Check } from 'lucide-react';

interface ApiKeySetupProps {
  onApiKeySet: (apiKey: string) => void;
}

export const ApiKeySetup: React.FC<ApiKeySetupProps> = ({ onApiKeySet }) => {
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const savedKey = localStorage.getItem('weatherApiKey');
    if (savedKey) {
      setApiKey(savedKey);
      setIsSaved(true);
    }
  }, []);

  const handleSave = () => {
    if (apiKey.trim()) {
      localStorage.setItem('weatherApiKey', apiKey.trim());
      onApiKeySet(apiKey.trim());
      setIsSaved(true);
    }
  };

  const handleClear = () => {
    localStorage.removeItem('weatherApiKey');
    setApiKey('');
    setIsSaved(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <div className="bg-white bg-opacity-20 rounded-full p-4 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
              <Key className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Weather App Setup</h1>
            <p className="text-white text-opacity-80">
              Enter your OpenWeatherMap API key to get started
            </p>
          </div>

          <div className="space-y-6">
            {/* API Key Input */}
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                OpenWeatherMap API Key
              </label>
              <div className="relative">
                <input
                  type={showKey ? 'text' : 'password'}
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="Enter your API key..."
                  className="w-full px-4 py-3 bg-white bg-opacity-20 border border-white border-opacity-30 rounded-lg text-white placeholder-white placeholder-opacity-60 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
                />
                <button
                  onClick={() => setShowKey(!showKey)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white text-opacity-80 hover:text-opacity-100"
                >
                  {showKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <div className="flex items-start space-x-2">
                <AlertCircle className="w-5 h-5 text-yellow-300 flex-shrink-0 mt-0.5" />
                <div className="text-white text-sm">
                  <p className="font-semibold mb-1">How to get your API key:</p>
                  <ol className="list-decimal list-inside space-y-1 text-white text-opacity-80">
                    <li>Visit <a href="https://openweathermap.org/api" target="_blank" rel="noopener noreferrer" className="underline">OpenWeatherMap</a></li>
                    <li>Sign up for a free account</li>
                    <li>Navigate to API keys section</li>
                    <li>Copy your default API key or create a new one</li>
                  </ol>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <button
                onClick={handleSave}
                disabled={!apiKey.trim()}
                className="flex-1 bg-white bg-opacity-20 text-white py-3 rounded-lg hover:bg-opacity-30 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium"
              >
                {isSaved ? 'Update Key' : 'Save Key'}
              </button>
              
              {isSaved && (
                <button
                  onClick={handleClear}
                  className="px-4 py-3 bg-red-500 bg-opacity-20 text-red-200 rounded-lg hover:bg-opacity-30 transition-all duration-200"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Success Message */}
            {isSaved && (
              <div className="flex items-center justify-center space-x-2 text-green-300">
                <Check className="w-5 h-5" />
                <span className="text-sm">API key saved successfully!</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
