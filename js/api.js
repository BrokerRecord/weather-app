/**
 * Fetch latitude/longitude for a given city name.
 * @param {string} city
 * @returns {Promise<{name:string, country:string, latitude:number, longitude:number}>}
 */
async function getCoordinates(city) {
    const url = `${CONFIG.GEOCODING_URL}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error('Network error while searching for the city.');
    }

    const data = await response.json();
    if (!data.results || data.results.length === 0) {
        throw new Error(`City "${city}" not found. Try another name.`);
    }

    return data.results[0];
}

/**
 * Fetch current weather for a coordinate pair.
 * @param {number} lat
 * @param {number} lon
 * @param {string} [unit='celsius'] 'celsius' | 'fahrenheit'
 * @returns {Promise<Object>}
 */
async function getWeather(lat, lon, unit = 'celsius') {
    const params = new URLSearchParams({
        latitude: lat,
        longitude: lon,
        current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m',
        timezone: 'auto',
        temperature_unit: unit,
        wind_speed_unit: 'kmh'
    });

    const response = await fetch(`${CONFIG.FORECAST_URL}?${params.toString()}`);
    if (!response.ok) {
        throw new Error('Failed to fetch weather data.');
    }

    const data = await response.json();
    return data.current;
}