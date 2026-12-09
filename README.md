🌤️ WeatherAqiApp

A cross-platform weather and air-quality mobile application built with React Native and Expo. WeatherAqiApp helps users check current weather conditions, hourly and 7-day forecasts, and air quality information for cities around the world.

The app also includes account authentication, saved cities, customizable temperature units, and a configurable smog-alert threshold.

✨ Features

- User Authentication** — Create an account and log in with Supabase Authentication.
- Current Weather** — View temperature, feels-like temperature, weather conditions, humidity, and wind speed.
- Hourly Forecast** — Check the upcoming 12 hours of weather.
- 7-Day Forecast** — View daily high/low temperatures and precipitation probability.
- Air Quality Monitoring** — View US AQI, PM2.5, and PM10 readings with category-based guidance.
- Smog Alerts** — Display alerts when AQI exceeds the user's selected threshold.
- Worldwide City Search** — Search for cities using Open-Meteo Geocoding.
- Saved Cities** — Add cities to favourites and view their latest weather and AQI.
- Personalized Settings** — Choose Celsius or Fahrenheit and set an AQI alert threshold.
- Persistent Preferences** — Save user preferences and synchronize saved cities through Supabase.
- Adaptive Appearance** — Theme-aware interface with weather-responsive gradient headers.

📱 App Screenshots

### Login & Sign Up

<img src="screenshots/Login.jpeg" width="220"/> | <img src="screenshots/Sign Up.jpeg" width="220"/>

Weather Screens

<img src="screenshots/Weather 1.jpeg" width="220"/> | <img src="screenshots/Weather 2.jpeg" width="220"/>

 Search City Screens

<img src="screenshots/Search City.jpeg" width="220"/> | <img src="screenshots/Search City 2.jpeg" width="220"/>

Saved City & Logout

<img src="screenshots/Saved City.jpeg" width="220"/> | <img src="screenshots/Logout.jpeg" width="220"/>

 🛠️ Tech Stack

- React Native
- Expo SDK 58
- Expo Router
- React 19
- Supabase Authentication and Database
- AsyncStorage
- Open-Meteo Weather API
- Open-Meteo Air Quality API
- Open-Meteo Geocoding API
- Expo Linear Gradient
- Expo Vector Icons

📂 Project Structure

```text
WeatherAqiApp/
├── app/
│   ├── (tabs)/
│   │   ├── index.jsx
│   │   ├── search.jsx
│   │   ├── saved.jsx
│   │   └── settings.jsx
│   ├── _layout.jsx
│   ├── login.jsx
│   └── signup.jsx
├── assets/
├── components/
├── constants/
├── context/
├── hooks/
├── lib/
│   ├── helpers.js
│   ├── supabase.js
│   └── weather.js
├── screenshots/
├── .env.example
├── app.json
├── package.json
└── README.md
```

🚀 Installation & Setup

 Prerequisites

- Node.js
- npm
- Expo Go
- A Supabase account

1. Clone the Repository

```bash
git clone https://github.com/Iqra-Developer778/WeatherAqiApp.git
```

2. Navigate to Project Folder

```bash
cd WeatherAqiApp
```
 3. Install Dependencies

```bash
npm install
```

 4. Configure Supabase

Create a `.env` file in the root directory and add your Supabase credentials:

```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_project_url
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_or_anon_key
```

Make sure to configure your Supabase database tables and Row Level Security (RLS) policies for authenticated users.

5. Run the Application

```bash
npx expo start
```

Scan the QR code using Expo Go to run the application on your mobile device.

If LAN connection does not work, try:

```bash
npx expo start --tunnel
```

🌐 APIs Used

WeatherAqiApp uses Open-Meteo services:

- [Weather Forecast API](https://open-meteo.com/en/docs)
- [Air Quality API](https://open-meteo.com/en/docs/air-quality-api)
- [Geocoding API](https://open-meteo.com/en/docs/geocoding-api)

 🔐 Security

- Supabase is used for authentication and database management.
- Environment variables are used to configure Supabase.
- Never upload your actual `.env` file or private credentials to GitHub.
- Enable Row Level Security (RLS) to protect user data.

🔮 Future Improvements

- Weather notifications and alerts.
- Detailed air-quality history and trends.
- Location-based weather detection.
- Improved offline support.
- Additional weather information and visualizations.

👩‍💻 Author

Iqra

GitHub: [Iqra-Developer778](https://github.com/Iqra-Developer778)
