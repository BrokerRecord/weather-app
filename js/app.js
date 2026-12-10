(() => {
    // App state
    let currentCity = CONFIG.DEFAULT_CITY;
    let currentUnit = CONFIG.UNITS.CELSIUS;

    /**
     * Main search flow:
     * 1. Validate input
     * 2. Get coordinates
     * 3. Fetch weather
     * 4. Render result
     */
    async function searchWeather(cityOverride) {
        const city = cityOverride || UI.getCityInput();
        if (!city) {
            UI.showError('Please enter a city name.');
            return;
        }

        currentCity = city;
        UI.showLoading();

        try {
            const location = await getCoordinates(city);
            const weather  = await getWeather(location.latitude, location.longitude, currentUnit);
            UI.renderWeather({ location, weather, unit: currentUnit });
        } catch (err) {
            console.error('[WeatherApp]', err);
            UI.showError(err.message || 'Something went wrong. Please try again.');
        }
    }

    /**
     * Toggle between °C and °F and re-fetch
     */
    function toggleUnit() {
        currentUnit = currentUnit === CONFIG.UNITS.CELSIUS
            ? CONFIG.UNITS.FAHRENHEIT
            : CONFIG.UNITS.CELSIUS;
        searchWeather(currentCity);
    }

    // Wire up events
    UI.onSearch(() => searchWeather());
    UI.onUnitToggle(toggleUnit);

    // Initial load
    window.addEventListener('load', () => searchWeather(CONFIG.DEFAULT_CITY));
})();