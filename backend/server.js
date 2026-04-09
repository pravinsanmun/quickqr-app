// Import required packages
const express = require('express');
const cors = require('cors');
const QRCode = require('qrcode');

// Create Express app
const app = express();

// Middleware to parse JSON requests
app.use(express.json());

// Enable CORS so frontend can communicate with backend
app.use(cors());

// API endpoint to generate QR code
app.post('/generate', async (req, res) => {
  try {
    // Get URL from request body
    const { url } = req.body;

    // Check if URL is provided
    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    // Generate QR code as base64 image
    // This converts the URL into a QR code image format
    const qrCodeImage = await QRCode.toDataURL(url, {
      width: 300,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      }
    });

    // Send the QR code image back to frontend
    res.json({ qrCode: qrCodeImage });

  } catch (error) {
    // If something goes wrong, send error message
    console.error('Error generating QR code:', error);
    res.status(500).json({ error: 'Failed to generate QR code' });
  }
});

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ message: 'QuickQR API is running' });
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
