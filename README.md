# 🌤️ My Weather App

A modern, real-time weather app built with **vanilla JavaScript**, **HTML**, and **CSS** — no frameworks, no build tools, no API key required.

![Weather App Screenshot](assets/screenshot.png)

## ✨ Features

- 🔍 **Search any city worldwide** (English names or pinyin)
- 🌡️ **Real-time weather** — temperature, humidity, wind speed, feels-like
- 🌈 **Weather icons** — emoji-coded for every WMO weather code
- 🔄 **°C ↔ °F toggle** with live re-fetch
- 🕒 **Local time** of the searched city
- 📱 **Fully responsive** — works on mobile, tablet, and desktop
- ♿ **Accessible** — ARIA roles, live regions, keyboard support
- 🆓 **Zero API key required** — powered by [Open-Meteo](https://open-meteo.com/)

## 🚀 Demo

> Live demo: [your-username.github.io/weather-app](https://your-username.github.io/weather-app) _(after you deploy)_

## 🛠️ Tech Stack

| Layer      | Tech                                      |
| ---------- | ----------------------------------------- |
| Structure  | HTML5                                     |
| Styling    | CSS3 (custom properties, flexbox)         |
| Logic      | Vanilla JavaScript (ES6+)                 |
| Weather    | [Open-Meteo API](https://open-meteo.com/) |
| Deployment | GitHub Pages (optional)                   |

## 📦 Getting Started

### Option 1 — Just open it

```bash
git clone https://github.com/your-username/weather-app.git
cd weather-app
# Open index.html in your browser
```

### Option 2 — Local dev server (recommended)

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .

# Then visit http://localhost:8000
```

## 📁 Project Structure

```
weather-app/
│
├── 📄 index.html
├── 📄 README.md
├── 📄 LICENSE
├── 📄 .gitignore
├── 📄 CONTRIBUTING.md
├── 📄 CHANGELOG.md
│
├── 📁 css/
│ ├── style.css
│ └── responsive.css
│
├── 📁 js/
│ ├── config.js
│ ├── api.js
│ ├── ui.js
│ └── app.js
│
├── 📁 assets/
│ └── favicon.svg
│
└── 📁 .github/
   ├── 📁 workflows/
   │     └── deploy.yml
   └── 📁 ISSUE_TEMPLATE/
   ├── bug_report.md
   └── feature_request.md

```

## 🧠 How It Works

1. **User enters a city** → app calls the [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) to get latitude/longitude.
2. **Coordinates are sent** to the [Weather Forecast API](https://open-meteo.com/en/docs) to fetch current conditions.
3. **WMO weather code** is mapped to a friendly label + emoji.
4. **UI updates** with temperature, humidity, wind, feels-like, and local time.

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) first.

1. Fork the repo
2. Create a branch: `git checkout -b feature/amazing-feature`
3. Commit: `git commit -m "feat: add amazing feature"`
4. Push: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 License

This project is licensed under the **MIT License** — see [LICENSE](LICENSE).

## 🙏 Acknowledgements

- [Open-Meteo](https://open-meteo.com/) — free, no-key weather API
- [WMO Weather Codes](https://open-meteo.com/en/docs) — official weather interpretation
- Emojis for life 🌈

## 📧 Contact

**Awa Mbaye** — [@your-handle](https://github.com/BrokerRecord)

Project Link: [https://github.com/BrokerRecord/weather-app](https://github.com/BrokerRecord/weather-app)
