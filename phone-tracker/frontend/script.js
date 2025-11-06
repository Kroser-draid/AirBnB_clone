// API Configuration
// Use relative URL to work in any environment (localhost, production, sandbox)
const API_URL = '/api';

// DOM Elements
const phoneInput = document.getElementById('phoneInput');
const trackBtn = document.getElementById('trackBtn');
const btnText = document.querySelector('.btn-text');
const btnLoader = document.querySelector('.btn-loader');
const errorMessage = document.getElementById('errorMessage');
const resultsSection = document.getElementById('resultsSection');

// Result elements
const resultPhone = document.getElementById('resultPhone');
const resultStatus = document.getElementById('resultStatus');
const resultCountry = document.getElementById('resultCountry');
const resultCountryCode = document.getElementById('resultCountryCode');
const resultISP = document.getElementById('resultISP');
const resultLineType = document.getElementById('resultLineType');
const resultLocation = document.getElementById('resultLocation');
const locationCard = document.getElementById('locationCard');
const accuracyValue = document.getElementById('accuracyValue');
const accuracyPercentage = document.getElementById('accuracyPercentage');
const accuracyBarFill = document.getElementById('accuracyBarFill');

// Event Listeners
trackBtn.addEventListener('click', handleTrack);
phoneInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleTrack();
    }
});

// Clear error on input
phoneInput.addEventListener('input', () => {
    hideError();
});

// Main tracking function
async function handleTrack() {
    const phoneNumber = phoneInput.value.trim();

    // Validation
    if (!phoneNumber) {
        showError('Please enter a phone number');
        return;
    }

    if (phoneNumber.length < 10) {
        showError('Phone number is too short');
        return;
    }

    // Show loading state
    setLoading(true);
    hideError();
    hideResults();

    try {
        // Make API request
        const response = await fetch(`${API_URL}/lookup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ phoneNumber }),
        });

        if (!response.ok) {
            throw new Error('Failed to lookup phone number');
        }

        const data = await response.json();

        // Display results
        displayResults(data);

    } catch (error) {
        console.error('Error:', error);
        showError('Failed to track phone number. Please try again.');
    } finally {
        setLoading(false);
    }
}

// Display results
function displayResults(data) {
    // Phone number
    resultPhone.textContent = data.phoneNumber || 'Unknown';

    // Status
    if (data.valid) {
        resultStatus.textContent = 'Valid ✓';
        resultStatus.style.color = '#10b981';
    } else {
        resultStatus.textContent = 'Invalid ✗';
        resultStatus.style.color = '#ef4444';
    }

    // Country
    resultCountry.textContent = data.country || 'Unknown';

    // Country Code
    resultCountryCode.textContent = data.countryCode || 'N/A';

    // ISP / Carrier
    resultISP.textContent = data.isp || data.carrier || 'Unknown';

    // Line Type
    resultLineType.textContent = data.lineType || 'Unknown';

    // Location (optional)
    if (data.location) {
        resultLocation.textContent = data.location;
        locationCard.style.display = 'block';
    } else {
        locationCard.style.display = 'none';
    }

    // Accuracy
    const accuracy = data.accuracy || 0;
    accuracyValue.textContent = `${accuracy}%`;
    accuracyPercentage.textContent = `${accuracy}%`;
    
    // Animate accuracy bar
    setTimeout(() => {
        accuracyBarFill.style.width = `${accuracy}%`;
    }, 100);

    // Set accuracy color based on value
    let accuracyColor;
    if (accuracy >= 80) {
        accuracyColor = '#10b981'; // Green
    } else if (accuracy >= 50) {
        accuracyColor = '#f59e0b'; // Orange
    } else {
        accuracyColor = '#ef4444'; // Red
    }

    accuracyBarFill.style.background = `linear-gradient(90deg, ${accuracyColor}, ${adjustColor(accuracyColor, 20)})`;

    // Show results with animation
    showResults();
}

// Helper function to adjust color brightness
function adjustColor(color, amount) {
    const clamp = (num) => Math.min(Math.max(num, 0), 255);
    const num = parseInt(color.replace('#', ''), 16);
    const r = clamp((num >> 16) + amount);
    const g = clamp(((num >> 8) & 0x00FF) + amount);
    const b = clamp((num & 0x0000FF) + amount);
    return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

// UI Helper Functions
function setLoading(loading) {
    trackBtn.disabled = loading;
    if (loading) {
        btnText.style.display = 'none';
        btnLoader.style.display = 'block';
    } else {
        btnText.style.display = 'block';
        btnLoader.style.display = 'none';
    }
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        hideError();
    }, 5000);
}

function hideError() {
    errorMessage.style.display = 'none';
}

function showResults() {
    resultsSection.style.display = 'block';
    
    // Smooth scroll to results
    setTimeout(() => {
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
}

function hideResults() {
    resultsSection.style.display = 'none';
}

// Format phone number as user types (optional enhancement)
phoneInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    
    // Add + prefix if not present and number starts
    if (value && !e.target.value.startsWith('+')) {
        e.target.value = '+' + value;
    }
});

// Check API health on page load
async function checkAPIHealth() {
    try {
        const response = await fetch(`${API_URL}/health`);
        if (response.ok) {
            console.log('✓ API is running');
        }
    } catch (error) {
        console.warn('⚠ API is not responding. Make sure the backend server is running.');
        showError('Backend server is not running. Please start the server first.');
    }
}

// Initialize
checkAPIHealth();
