import React from 'react';

function ResultPage({ qrCode, qrName, onBack }) {
  // Function to download QR code as PNG
  const handleDownload = () => {
    // Create a temporary link element
    const link = document.createElement('a');
    link.href = qrCode;
    
    // Use the QR name for the filename
    const filename = qrName.replace(/[^a-z0-9]/gi, '_').toLowerCase() || 'qrcode';
    link.download = `${filename}.png`;
    
    // Trigger download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full">
        
        {/* Card Container */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
          
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              QR Code Generated!
            </h1>
            <p className="text-lg text-gray-600">
              {qrName}
            </p>
          </div>

          {/* QR Code Display */}
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-8 mb-8 flex justify-center items-center">
            <div className="bg-white rounded-lg p-6 shadow-lg">
              <img
                src={qrCode}
                alt="Generated QR Code"
                className="w-64 h-64"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            {/* Download Button */}
            <button
              onClick={handleDownload}
              className="w-full bg-green-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-green-700 transition duration-200 shadow-lg flex items-center justify-center gap-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download QR Code
            </button>

            {/* Back Button */}
            <button
              onClick={onBack}
              className="w-full bg-gray-100 text-gray-700 py-4 rounded-lg font-bold text-lg hover:bg-gray-200 transition duration-200 flex items-center justify-center gap-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Create New QR Code
            </button>
          </div>

          {/* Info Box */}
          <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex gap-3">
              <svg className="w-6 h-6 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="text-sm text-blue-900 font-semibold mb-1">
                  Your QR code is ready!
                </p>
                <p className="text-sm text-blue-700">
                  This QR code will never expire and can be scanned unlimited times. 
                  Download it and use it anywhere you need.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Text */}
        <p className="text-center text-gray-500 mt-6">
          Powered by QuickQR - Free QR Code Generator
        </p>
      </div>
    </div>
  );
}

export default ResultPage;
