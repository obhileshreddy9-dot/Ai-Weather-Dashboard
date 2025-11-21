let hourBlocks = [];
const weatherIcons = { "clear": "☀️", "cloud": "☁️", "rain": "🌧️", "snow": "❄️" };

function generateTimeline() {
    const cityInput = document.getElementById('city').value.trim();
    const city = cityInput || "Sample City";
    const timeline = document.getElementById('timeline');
    timeline.innerHTML = '';
    hourBlocks = [];

    const weatherTypes = ["clear", "cloud", "rain", "snow"];

    for (let hour = 0; hour < 24; hour++) {
        const desc = weatherTypes[Math.floor(Math.random() * weatherTypes.length)];
        const temp = Math.floor(Math.random() * 35);
        const humidity = Math.floor(Math.random() * 100);
        const icon = weatherIcons[desc];

        const hourBlock = document.createElement('li');
        hourBlock.className = 'hour-block';
        hourBlock.innerHTML = `<span>${hour}:00 ${icon} ${desc} ${temp}°C Hum:${humidity}%</span>`;

        const animDiv = document.createElement('div');
        animDiv.className = 'hour-animation';
        hourBlock.appendChild(animDiv);

        const tempBar = document.createElement('div');
        tempBar.className = 'temperature-bar';
        tempBar.style.width = `${temp * 2}px`; // bar length
        hourBlock.appendChild(tempBar);

        animateHourlyWeather(desc, animDiv);
        timeline.appendChild(hourBlock);
        hourBlocks.push({block: hourBlock, desc});
    }

    updateCurrentHour();
    setInterval(updateCurrentHour, 60000);
}

function animateHourlyWeather(desc, animDiv) {
    const w = animDiv.clientWidth;
    if (desc === "rain") {
        for (let i = 0; i < 3; i++) {
            const drop = document.createElement('div');
            drop.className = 'raindrop';
            drop.style.left = Math.random() * w + 'px';
            drop.style.animationDuration = (0.5 + Math.random()) + 's';
            animDiv.appendChild(drop);
        }
    } else if (desc === "cloud") {
        for (let i = 0; i < 2; i++) {
            const cloud = document.createElement('div');
            cloud.className = 'cloud';
            cloud.style.top = Math.random() * 20 + 'px';
            cloud.style.left = Math.random() * w + 'px';
            cloud.style.animationDuration = (3 + Math.random() * 3) + 's';
            animDiv.appendChild(cloud);
        }
    } else if (desc === "clear") {
        const sun = document.createElement('div');
        sun.className = 'sun';
        animDiv.appendChild(sun);
    } else if (desc === "snow") {
        for (let i = 0; i < 3; i++) {
            const snow = document.createElement('div');
            snow.className = 'snowflake';
            snow.style.left = Math.random() * w + 'px';
            snow.style.animationDuration = (1 + Math.random() * 2) + 's';
            animDiv.appendChild(snow);
        }
    }
}

function updateCurrentHour() {
    const currentHour = new Date().getHours();
    hourBlocks.forEach(({block}, i) => {
        if (i === currentHour) {
            block.classList.add('current-hour');
            block.scrollIntoView({behavior: 'smooth', block: 'center'});
        } else {
            block.classList.remove('current-hour');
        }
    });
}

// Initialize timeline on page load
window.onload = generateTimeline;
   