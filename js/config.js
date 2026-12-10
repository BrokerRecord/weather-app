const CONFIG = {
    // API endpoints
    GEOCODING_URL: 'https://geocoding-api.open-meteo.com/v1/search',
    FORECAST_URL: 'https://api.open-meteo.com/v1/forecast',

    // Default city on first load
    DEFAULT_CITY: 'London',

    // Units
    UNITS: {
        CELSIUS: 'celsius',
        FAHRENHEIT: 'fahrenheit'
    }
};

/**
 * WMO Weather interpretation codes
 * @see https://open-meteo.com/en/docs
 */
const WEATHER_CODES = {
    0:  { label: 'Clear sky',            icon: '☀️' },
    1:  { label: 'Mainly clear',         icon: '🌤️' },
    2:  { label: 'Partly cloudy',        icon: '⛅' },
    3:  { label: 'Overcast',             icon: '☁️' },
    45: { label: 'Fog',                  icon: '🌫️' },
    48: { label: 'Rime fog',             icon: '🌫️' },
    51: { label: 'Light drizzle',        icon: '🌦️' },
    53: { label: 'Moderate drizzle',     icon: '🌦️' },
    55: { label: 'Dense drizzle',        icon: '🌧️' },
    56: { label: 'Freezing drizzle',     icon: '🌧️' },
    57: { label: 'Freezing drizzle',     icon: '🌧️' },
    61: { label: 'Slight rain',          icon: '🌦️' },
    63: { label: 'Moderate rain',        icon: '🌧️' },
    65: { label: 'Heavy rain',           icon: '🌧️' },
    66: { label: 'Freezing rain',        icon: '🌧️' },
    67: { label: 'Heavy freezing rain',  icon: '🌧️' },
    71: { label: 'Slight snow',          icon: '🌨️' },
    73: { label: 'Moderate snow',        icon: '🌨️' },
    75: { label: 'Heavy snow',           icon: '❄️' },
    77: { label: 'Snow grains',          icon: '❄️' },
    80: { label: 'Rain showers',         icon: '🌦️' },
    81: { label: 'Rain showers',         icon: '🌧️' },
    82: { label: 'Violent rain showers', icon: '⛈️' },
    85: { label: 'Snow showers',         icon: '🌨️' },
    86: { label: 'Heavy snow showers',   icon: '❄️' },
    95: { label: 'Thunderstorm',         icon: '⛈️' },
    96: { label: 'Thunderstorm + hail',  icon: '⛈️' },
    99: { label: 'Thunderstorm + hail',  icon: '⛈️' }
};