A beautiful and responsive weather application built with React.js and Material UI. Get real-time weather information for any city worldwide!

 # Features
 Search any city - Get real-time weather data

 # Temperature details - Current, min, and max temperature

# Humidity information - Check humidity levels

 Dynamic icons - Weather-based icons (Sunny, Rainy, Cold)

 Material UI design - Clean and modern interface

 Fully responsive - Works on all devices

Fast & efficient - Built with Vite for optimal performance

# Technologies Used
React.js - Frontend library

Material UI (MUI) - UI component library

Vite - Build tool and development server

OpenWeatherMap API - Weather data source

CSS3 - Custom styling

# Prerequisites
Before you begin, ensure you have installed:

Node.js (v14 or higher)

npm or yarn package manager

# Installation & Setup
Clone the repository

bash
git clone https://github.com/Sangita-Sen-24/weather-app-material-ui.git
Navigate to project directory

bash
cd weather-app-material-ui/mini-project-react
Install dependencies

bash
npm install
Run the development server

bash
npm run dev
Open your browser

The app will be running at http://localhost:5173

# Usage
Enter a city name in the search box

Click "Search" or press Enter

View weather details including:

Current temperature

Minimum and maximum temperature

Humidity level

# Features in Detail
Weather Information Display
Temperature: Shows current temperature in Celsius

Min/Max Temperature: Displays temperature range

Humidity: Shows humidity percentage

Dynamic Images: Background images change based on weather:

☀️ Hot weather: Sunny background

🌧️ Rainy weather: Rain background

❄️ Cold weather: Snow/Ice background

# Interactive Elements
Search functionality with validation

Error handling for invalid city names

Responsive design for all screen sizes

Material UI components for modern look

# Project Structure
text
mini-project-react/
├── public/
│   └── vite.svg
├── src/
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   ├── InfoBox.css
│   ├── InfoBox.jsx
│   ├── Searchbox.css
│   ├── Searchbox.jsx
│   ├── WeatherApp.jsx
│   └── assets/
├── index.html
├── package.json
├── vite.config.js
└── README.md
# API Key Setup
This project uses OpenWeatherMap API. The current API key is included for demonstration. For production:

Sign up at OpenWeatherMap

Get your free API key

Replace the API key in Searchbox.jsx:

javascript
const API_KEY = "your-api-key-here";

# Contact
Sangita Sen

GitHub: @Sangita-Sen-24

Project Link: https://github.com/Sangita-Sen-24/weather-app-material-ui

# Acknowledgments
Material UI for amazing components

OpenWeatherMap for weather data

Unsplash for weather images

Vite for fast development
