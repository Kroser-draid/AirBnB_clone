const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve static files from frontend
app.use(express.static('../frontend'));

// Phone number lookup endpoint
app.post('/api/lookup', async (req, res) => {
    try {
        const { phoneNumber } = req.body;

        if (!phoneNumber) {
            return res.status(400).json({ error: 'Phone number is required' });
        }

        // Clean phone number (remove spaces, dashes, etc.)
        const cleanNumber = phoneNumber.replace(/[\s\-\(\)]/g, '');

        // Initialize result object
        let result = {
            phoneNumber: cleanNumber,
            valid: false,
            country: null,
            countryCode: null,
            carrier: null,
            lineType: null,
            location: null,
            isp: null,
            accuracy: 0
        };

        // Try multiple approaches to get phone data
        try {
            // Method 1: Use numverify API (free tier available)
            // Sign up at https://numverify.com/ for API key
            const numverifyKey = process.env.NUMVERIFY_API_KEY || 'demo';
            
            if (numverifyKey !== 'demo') {
                const numverifyResponse = await axios.get(`http://apilayer.net/api/validate`, {
                    params: {
                        access_key: numverifyKey,
                        number: cleanNumber,
                        format: 1
                    },
                    timeout: 5000
                });

                if (numverifyResponse.data && numverifyResponse.data.valid) {
                    result.valid = numverifyResponse.data.valid;
                    result.country = numverifyResponse.data.country_name;
                    result.countryCode = numverifyResponse.data.country_code;
                    result.carrier = numverifyResponse.data.carrier;
                    result.lineType = numverifyResponse.data.line_type;
                    result.location = numverifyResponse.data.location;
                }
            }
        } catch (error) {
            console.log('Numverify API error:', error.message);
        }

        // Parse phone number to extract basic info (fallback method)
        if (!result.valid) {
            result = parsePhoneNumber(cleanNumber);
        }

        // Calculate accuracy based on available data
        result.accuracy = calculateAccuracy(result);

        // Set ISP based on carrier or generate mock data for demo
        if (result.carrier) {
            result.isp = result.carrier;
        } else if (result.valid) {
            result.isp = generateMockISP(result.countryCode);
        }

        res.json(result);

    } catch (error) {
        console.error('Lookup error:', error);
        res.status(500).json({ error: 'Failed to lookup phone number' });
    }
});

// Helper function to parse phone number (basic implementation)
function parsePhoneNumber(phoneNumber) {
    const result = {
        phoneNumber: phoneNumber,
        valid: false,
        country: null,
        countryCode: null,
        carrier: null,
        lineType: 'Mobile',
        location: null,
        isp: null,
        accuracy: 0
    };

    // Basic validation
    if (phoneNumber.length >= 10 && phoneNumber.length <= 15 && /^\+?\d+$/.test(phoneNumber)) {
        result.valid = true;

        // Extract country code (basic detection)
        const countryCodeMap = {
            '1': { code: 'US', name: 'United States' },
            '44': { code: 'GB', name: 'United Kingdom' },
            '91': { code: 'IN', name: 'India' },
            '86': { code: 'CN', name: 'China' },
            '81': { code: 'JP', name: 'Japan' },
            '49': { code: 'DE', name: 'Germany' },
            '33': { code: 'FR', name: 'France' },
            '39': { code: 'IT', name: 'Italy' },
            '34': { code: 'ES', name: 'Spain' },
            '7': { code: 'RU', name: 'Russia' },
            '55': { code: 'BR', name: 'Brazil' },
            '52': { code: 'MX', name: 'Mexico' },
            '61': { code: 'AU', name: 'Australia' },
            '27': { code: 'ZA', name: 'South Africa' },
            '234': { code: 'NG', name: 'Nigeria' },
            '254': { code: 'KE', name: 'Kenya' },
            '20': { code: 'EG', name: 'Egypt' },
            '212': { code: 'MA', name: 'Morocco' },
            '213': { code: 'DZ', name: 'Algeria' }
        };

        // Try to match country code
        let matched = false;
        const cleanNum = phoneNumber.replace(/^\+/, '');
        
        for (let i = 3; i >= 1; i--) {
            const prefix = cleanNum.substring(0, i);
            if (countryCodeMap[prefix]) {
                result.countryCode = countryCodeMap[prefix].code;
                result.country = countryCodeMap[prefix].name;
                matched = true;
                break;
            }
        }

        if (!matched && phoneNumber.length === 10) {
            result.countryCode = 'US';
            result.country = 'United States';
        }
    }

    return result;
}

// Calculate accuracy percentage based on available data
function calculateAccuracy(data) {
    let score = 0;
    const maxScore = 7;

    if (data.valid) score += 1;
    if (data.country) score += 1;
    if (data.countryCode) score += 1;
    if (data.carrier || data.isp) score += 2;
    if (data.lineType) score += 1;
    if (data.location) score += 1;

    return Math.round((score / maxScore) * 100);
}

// Generate mock ISP data for demonstration
function generateMockISP(countryCode) {
    const ispMap = {
        'US': ['AT&T Mobility', 'Verizon Wireless', 'T-Mobile USA', 'Sprint Corporation'],
        'GB': ['EE', 'Vodafone UK', 'O2 UK', 'Three UK'],
        'IN': ['Bharti Airtel', 'Reliance Jio', 'Vodafone Idea', 'BSNL'],
        'CN': ['China Mobile', 'China Unicom', 'China Telecom'],
        'JP': ['NTT Docomo', 'KDDI', 'SoftBank Mobile'],
        'DE': ['Deutsche Telekom', 'Vodafone Germany', 'Telefónica Germany'],
        'FR': ['Orange France', 'SFR', 'Bouygues Telecom', 'Free Mobile'],
        'IT': ['TIM', 'Vodafone Italy', 'Wind Tre'],
        'ES': ['Movistar', 'Vodafone Spain', 'Orange Spain'],
        'RU': ['MTS', 'MegaFon', 'Beeline', 'Tele2 Russia'],
        'BR': ['Vivo', 'Claro Brasil', 'TIM Brasil', 'Oi'],
        'MX': ['Telcel', 'Movistar Mexico', 'AT&T Mexico'],
        'AU': ['Telstra', 'Optus', 'Vodafone Australia'],
        'ZA': ['Vodacom', 'MTN South Africa', 'Cell C'],
        'NG': ['MTN Nigeria', 'Airtel Nigeria', 'Glo Mobile', '9mobile'],
        'KE': ['Safaricom', 'Airtel Kenya', 'Telkom Kenya'],
        'EG': ['Vodafone Egypt', 'Orange Egypt', 'Etisalat Egypt'],
        'MA': ['Maroc Telecom', 'Orange Morocco', 'INWI'],
        'DZ': ['Mobilis', 'Djezzy', 'Ooredoo Algeria']
    };

    const isps = ispMap[countryCode] || ['Unknown Carrier'];
    return isps[Math.floor(Math.random() * isps.length)];
}

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Phone Tracker API is running' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`API endpoint: http://localhost:${PORT}/api/lookup`);
});
