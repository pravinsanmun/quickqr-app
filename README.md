# QuickQR - URL to QR Code Generator

A simple full-stack web application that generates QR codes from URLs. Built with React.js and Node.js.

## Features

- Enter any URL and generate a QR code instantly
- Download QR code as PNG image
- Clean and minimal design
- Input validation
- Responsive layout

## Tech Stack

**Frontend:**
- React.js (Functional Components)
- Tailwind CSS

**Backend:**
- Node.js
- Express.js
- qrcode library

## Project Structure

```
quickqr/
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── QRGenerator.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
├── backend/
│   ├── server.js
│   └── package.json
├── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Local Development

1. **Clone or download the project**

2. **Install Backend Dependencies**
```bash
cd backend
npm install
```

3. **Install Frontend Dependencies**
```bash
cd frontend
npm install
```

4. **Run Backend Server**
```bash
cd backend
npm start
```
Backend will run on `http://localhost:5000`

5. **Run Frontend (in a new terminal)**
```bash
cd frontend
npm start
```
Frontend will run on `http://localhost:3000`

6. **Open your browser**
Navigate to `http://localhost:3000`

## How to Use

1. Enter a valid URL in the input field (e.g., https://google.com)
2. Click "Generate QR Code" button
3. QR code will appear on the screen
4. Click "Download QR Code" to save it as PNG

## Deployment

### Deploy Frontend on Vercel

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Deploy Frontend**
```bash
cd frontend
vercel
```

3. **Update API URL**
After deploying backend, update the API URL in `frontend/src/components/QRGenerator.js`:
```javascript
const response = await fetch('YOUR_BACKEND_URL/generate', {
```

### Deploy Backend on Render

1. Create a new account on [Render](https://render.com)

2. Click "New +" and select "Web Service"

3. Connect your GitHub repository or upload code

4. Configure:
   - **Build Command:** `cd backend && npm install`
   - **Start Command:** `cd backend && npm start`
   - **Environment:** Node

5. Click "Create Web Service"

6. Copy the deployed URL and update it in your frontend code

### Environment Variables

For production, create a `.env` file in frontend:

```
REACT_APP_API_URL=your_backend_url
```

Then update the fetch URL in QRGenerator.js:
```javascript
const response = await fetch(`${process.env.REACT_APP_API_URL}/generate`, {
```

## API Documentation

### POST /generate

Generate a QR code from URL

**Request Body:**
```json
{
  "url": "https://example.com"
}
```

**Response:**
```json
{
  "qrCode": "data:image/png;base64,..."
}
```

**Error Response:**
```json
{
  "error": "URL is required"
}
```

## Validation

- Empty input → "Please enter a valid URL"
- Invalid URL format → "Please enter a valid URL (e.g., https://example.com)"
- Server error → "Failed to connect to server"

## License

MIT

## Author

Student Project
