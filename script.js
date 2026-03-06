// maintain a small state for current city
const state = {
    currentCity: ''
};

// helper to get integer between min and max inclusive
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function searchWeather() {
    const input = document.getElementById('cityInput');
    const city = input.value.trim();

    if (!city) {
        alert('Please enter a city name');
        input.focus();
        return;
    }

    state.currentCity = city;
    document.getElementById('city').innerText = city;

    // generate simulated weather values with realistic bounds
    const temp = getRandomInt(15, 35);
    const humidity = getRandomInt(30, 90);
    const wind = getRandomInt(0, 20);

    document.getElementById('temperature').innerText = `${temp}°C`;
    document.getElementById('humidity').innerText = `${humidity}%`;
    document.getElementById('wind').innerText = `${wind} km/h`;

    const conditions = [
        { text: 'Sunny', icon: '☀️' },
        { text: 'Cloudy', icon: '☁️' },
        { text: 'Rainy', icon: '🌧' },
        { text: 'Stormy', icon: '🌩' },
        { text: 'Snowy', icon: '❄️' }
    ];
    const chosen = conditions[getRandomInt(0, conditions.length - 1)];

    document.getElementById('condition').innerText = chosen.text;
    document.querySelector('.weather-card .icon').innerText = chosen.icon;

    // also build a simple 5‑day forecast
    generateForecast();
}

function refreshWeather() {
    if (state.currentCity) {
        // just re-run the search with the existing city instead of reloading the page
        searchWeather();
    } else {
        alert('Search for a city first before refreshing.');
    }
}

function generateForecast() {
    const forecastContainer = document.querySelector('.forecast');
    forecastContainer.innerHTML = '';
    const icons = ['🌤', '🌧', '☁️', '🌩', '☀️', '❄️'];
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const start = new Date().getDay();

    for (let i = 0; i < 5; i++) {
        const high = getRandomInt(20, 35);
        const low = getRandomInt(10, high - 1);
        const icon = icons[getRandomInt(0, icons.length - 1)];
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <p>${days[(start + i) % 7]}</p>
            <p>${icon}</p>
            <p>${high}° / ${low}°</p>
        `;
        forecastContainer.appendChild(card);
    }
}
