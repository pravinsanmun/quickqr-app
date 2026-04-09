import React, { useState } from 'react';

function HomePage({ onGenerate }) {
  // State to store user input
  const [url, setUrl] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Function to validate URL
  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (err) {
      return false;
    }
  };

  // Function to handle form submission
  const handleSubmit = async () => {
    // Clear previous errors
    setError('');

    // Validate URL input
    if (!url.trim()) {
      setError('Please enter a destination URL');
      return;
    }

    if (!isValidUrl(url)) {
      setError('Please enter a valid URL (e.g., https://example.com)');
      return;
    }

    // Show loading state
    setLoading(true);

    try {
      // Get API URL from environment variable or use localhost for development
      const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
      
      // Call backend API to generate QR code
      const response = await fetch(`${API_URL}/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      if (response.ok) {
        // Navigate to result page with QR code
        const qrName = name.trim() || 'Untitled QR code';
        onGenerate(data.qrCode, qrName);
      } else {
        setError(data.error || 'Failed to generate QR code');
      }
    } catch (err) {
      setError('Failed to connect to server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      
      {/* Top Section - Hero with Title and Decorative QR Codes */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="max-w-6xl w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            
            {/* Left Section - Hero Content */}
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Free Unlimited QR Code Generator
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                Create QR codes instantly for free. Simple, fast, and secure way to generate 
                QR codes for your URLs — perfect for marketing, menus, product packaging, and more.
              </p>
            </div>

            {/* Right Section - Decorative QR Codes */}
            <div className="hidden md:block relative">
              <div className="grid grid-cols-3 gap-4">
                {/* Decorative QR code boxes */}
                <div className="bg-purple-200 rounded-lg p-4 h-28 flex items-center justify-center transform rotate-3">
                  <div className="w-16 h-16 bg-purple-500 rounded"></div>
                </div>
                <div className="bg-blue-200 rounded-lg p-4 h-28 flex items-center justify-center transform -rotate-2">
                  <div className="w-16 h-16 bg-blue-500 rounded"></div>
                </div>
                <div className="bg-green-200 rounded-lg p-4 h-28 flex items-center justify-center transform rotate-6">
                  <div className="w-16 h-16 bg-green-500 rounded"></div>
                </div>
                <div className="bg-cyan-200 rounded-lg p-4 h-28 flex items-center justify-center transform -rotate-6">
                  <div className="w-16 h-16 bg-cyan-500 rounded"></div>
                </div>
                <div className="bg-indigo-200 rounded-lg p-4 h-28 flex items-center justify-center transform rotate-2">
                  <div className="w-16 h-16 bg-indigo-500 rounded"></div>
                </div>
                <div className="bg-pink-200 rounded-lg p-4 h-28 flex items-center justify-center transform -rotate-3">
                  <div className="w-16 h-16 bg-pink-500 rounded"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Input Form Section - Centered Below Hero */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              
              {/* Form Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-gray-900 rounded flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-gray-900">Add basic information</h2>
              </div>

              <div className="space-y-5">
                {/* Destination URL Input */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2 text-sm">
                    Destination URL
                  </label>
                  <input
                    id="url-input"
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 text-base"
                  />
                </div>

                {/* QR Code Name Input */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2 text-sm">
                    QR code name (optional)
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Untitled QR code"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 text-base"
                  />
                </div>

                {/* Error Message */}
                {error && (
                  <div className="p-3 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm">
                    {error}
                  </div>
                )}

                {/* Generate Button */}
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="w-full bg-purple-600 text-white py-3 rounded-lg font-bold text-base hover:bg-purple-700 transition duration-200 disabled:bg-gray-400 shadow-lg"
                >
                  {loading ? 'Generating QR Code...' : 'Generate QR Code'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
