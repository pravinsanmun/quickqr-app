import React, { useState } from 'react';
import HomePage from './components/HomePage';
import ResultPage from './components/ResultPage';

function App() {
  // State to track which page to show
  const [currentPage, setCurrentPage] = useState('home'); // 'home' or 'result'
  
  // State to store generated QR code
  const [qrCode, setQrCode] = useState('');
  
  // State to store QR code name
  const [qrName, setQrName] = useState('');

  // Function to handle navigation to result page
  const goToResult = (qrCodeImage, name) => {
    setQrCode(qrCodeImage);
    setQrName(name);
    setCurrentPage('result');
  };

  // Function to go back to home page
  const goToHome = () => {
    setCurrentPage('home');
    setQrCode('');
    setQrName('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      {/* Show HomePage or ResultPage based on currentPage state */}
      {currentPage === 'home' ? (
        <HomePage onGenerate={goToResult} />
      ) : (
        <ResultPage qrCode={qrCode} qrName={qrName} onBack={goToHome} />
      )}
    </div>
  );
}

export default App;
