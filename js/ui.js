const UI = (() => {
    // Cache DOM elements
    const els = {
        cityInput:    document.getElementById('cityInput'),
        searchBtn:    document.getElementById('searchBtn'),
        loading:      document.getElementById('loading'),
        errorMsg:     document.getElementById('errorMsg'),
        weatherResult:document.getElementById('weatherResult'),
        cityName:     document.getElementById('cityName'),
        localTime:    document.getElementById('localTime'),
        temperature:  document.getElementById('temperature'),
        weatherDesc:  document.getElementById('weatherDesc'),
        weatherIcon:  document.getElementById('weatherIcon'),
        humidity:     document.getElementById('humidity'),
        windSpeed:    document.getElementById('windSpeed'),
        feelsLike:    document.getElementById('feelsLike'),
        unitToggle:   document.getElementById('unitToggle')
    };

    const show = el => el.classList.remove('hidden');
    const hide = el => el.classList.add('hidden');

    return {
        /** Get current value from the city input */
        getCityInput() {
            return els.cityInput.value.trim();
        },

        /** Register search handlers */
        onSearch(callback) {
            els.searchBtn.addEventListener('click', callback);
            els.cityInput.addEventListener('keypress', e => {
                if (e.key === 'Enter') callback();
            });
        },

        /** Register unit toggle handler */
        onUnitToggle(callback) {
            els.unitToggle.addEventListener('click', callback);
        },

        /** Show loading state and hide previous result/error */
        showLoading() {
            show(els.loading);
            hide(els.errorMsg);
            hide(els.weatherResult);
        },

        hideLoading() {
            hide(els.loading);
        },

        /** Display an error message */
        showError(message) {
            els.errorMsg.textContent = message;
            show(els.errorMsg);
            hide(els.loading);
        },

        /** Render the full weather block */
        renderWeather({ location, weather, unit }) {
            const code = weather.weather_code;
            const meta = WEATHER_CODES[code] || { label: 'Unknown', icon: '🌡️' };
            const unitSymbol = unit === CONFIG.UNITS.FAHRENHEIT ? '°F' : '°C';

            els.cityName.textContent    = `${location.name}, ${location.country || ''}`;
            els.temperature.textContent = Math.round(weather.temperature_2m);
            els.weatherDesc.textContent = meta.label;
            els.weatherIcon.textContent = meta.icon;
            els.humidity.textContent    = `${weather.relative_humidity_2m}%`;
            els.windSpeed.textContent   = `${weather.wind_speed_10m} km/h`;
            els.feelsLike.textContent   = `${Math.round(weather.apparent_temperature)}${unitSymbol}`;

            // Show local time from API
            if (weather.time) {
                const dt = new Date(weather.time);
                els.localTime.textContent = `🕒 Local time: ${dt.toLocaleString()}`;
            }

            // Update button label
            els.unitToggle.textContent =
                unit === CONFIG.UNITS.CELSIUS ? 'Switch to °F' : 'Switch to °C';

            show(els.weatherResult);
            hide(els.loading);
        }
    };
})();