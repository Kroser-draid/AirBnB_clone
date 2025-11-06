# Phone Number Tracker

A modern web application for tracking phone numbers and discovering ISP/carrier information with accuracy percentage.

## Features

- 🔍 **Phone Number Lookup** - Track any phone number with international format
- 🌍 **Country Detection** - Automatically detect country and country code
- 📡 **ISP/Carrier Information** - Display Internet Service Provider or mobile carrier
- 📊 **Accuracy Percentage** - Shows data completeness and reliability
- 📱 **Line Type Detection** - Identifies if it's mobile, landline, or VoIP
- 🎨 **Modern UI** - Beautiful, responsive design with dark theme
- ⚡ **Real-time Results** - Fast lookup with loading states

## Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Axios** - HTTP client for API requests
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with modern gradients and animations
- **Vanilla JavaScript** - Interactive functionality
- **Google Fonts (Inter)** - Typography

### APIs (Optional Integration)
- **NumVerify API** - Phone number validation (free tier available)
- **Abstract API** - Phone validation service (free tier available)
- **Fallback Parser** - Built-in phone number parsing for demo purposes

## Installation

### Prerequisites
- Node.js 14+ installed
- npm or yarn package manager

### Setup Steps

1. **Navigate to the backend directory:**
   ```bash
   cd phone-tracker/backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables (Optional):**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your API keys:
   ```
   PORT=3000
   NUMVERIFY_API_KEY=your_api_key_here
   ```

   **Note:** The app works without API keys using the built-in fallback parser.

4. **Start the server:**
   ```bash
   npm start
   ```

   The server will run on `http://localhost:3000`

5. **Open the application:**
   - Open your browser and navigate to `http://localhost:3000`
   - The frontend is automatically served by the Express server

## Usage

1. **Enter a phone number** in international format (e.g., +1234567890)
2. **Click "Track Number"** button
3. **View results** including:
   - Phone number validation status
   - Country and country code
   - ISP/Carrier name
   - Line type (Mobile/Landline)
   - Location (if available)
   - Accuracy percentage

### Example Phone Numbers to Test

- **US:** +14155552671
- **UK:** +447911123456
- **India:** +919876543210
- **Germany:** +4915123456789
- **France:** +33612345678

## API Endpoints

### Health Check
```
GET /api/health
```
Returns API status

### Phone Lookup
```
POST /api/lookup
Content-Type: application/json

{
  "phoneNumber": "+1234567890"
}
```

**Response:**
```json
{
  "phoneNumber": "+1234567890",
  "valid": true,
  "country": "United States",
  "countryCode": "US",
  "carrier": "AT&T Mobility",
  "lineType": "Mobile",
  "location": "California",
  "isp": "AT&T Mobility",
  "accuracy": 85
}
```

## Getting API Keys (Optional)

### NumVerify API
1. Visit [https://numverify.com/](https://numverify.com/)
2. Sign up for a free account
3. Get your API key from the dashboard
4. Add to `.env` file

### Abstract API
1. Visit [https://www.abstractapi.com/](https://www.abstractapi.com/)
2. Sign up for phone validation API
3. Get your API key
4. Add to `.env` file

**Note:** Free tiers have rate limits. The app includes a fallback parser that works without API keys.

## Project Structure

```
phone-tracker/
├── backend/
│   ├── server.js           # Express server with API logic
│   ├── package.json        # Backend dependencies
│   └── .env.example        # Environment variables template
├── frontend/
│   ├── index.html          # Main HTML page
│   ├── styles.css          # Styling and animations
│   └── script.js           # Frontend JavaScript logic
└── README.md               # This file
```

## Accuracy Calculation

The accuracy percentage is calculated based on data completeness:

- **Valid number:** +14% (1 point)
- **Country detected:** +14% (1 point)
- **Country code detected:** +14% (1 point)
- **Carrier/ISP found:** +29% (2 points)
- **Line type identified:** +14% (1 point)
- **Location available:** +14% (1 point)

**Total:** 100% (7 points maximum)

## Features Explained

### ISP Detection
The app identifies the Internet Service Provider or mobile carrier associated with the phone number. This information is sourced from:
1. External APIs (if configured)
2. Built-in carrier database for major countries
3. Mock data for demonstration purposes

### Accuracy Indicator
- **80-100%:** High accuracy (green) - Most data fields available
- **50-79%:** Medium accuracy (orange) - Some data fields available
- **0-49%:** Low accuracy (red) - Limited data available

## Troubleshooting

### Server won't start
- Make sure port 3000 is not in use
- Check if Node.js is installed: `node --version`
- Verify dependencies are installed: `npm install`

### API not responding
- Ensure the backend server is running
- Check console for error messages
- Verify the API URL in `frontend/script.js` matches your server

### No results showing
- Check browser console for errors (F12)
- Verify phone number format (must include country code)
- Try with example phone numbers provided above

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT License - Feel free to use for educational purposes

## Contributing

This is an educational project. Feel free to fork and enhance!

## Disclaimer

This tool is for educational purposes only. Accuracy depends on available data and API limitations. Always respect privacy laws and regulations when handling phone number data.

## Support

For issues or questions, please check:
1. This README file
2. Browser console for error messages
3. Server logs in the terminal

---

**Built with ❤️ for educational purposes**
