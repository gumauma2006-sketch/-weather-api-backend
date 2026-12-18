# Weather API Backend

A serverless backend for my Weather App, built using JavaScript, Cloudflare Workers, and the OpenWeather API.

This backend securely handles weather API requests, including current weather and 5-day forecasts, without exposing the OpenWeather API key in the frontend code.

It also uses CORS configuration and rate limiting to help manage API access and requests.

# Features

- Fetches current weather by city name.
- Fetches current weather using latitude and longitude.
- Provides a 5-day weather forecast.
- Uses metric units (Celsius).
- Configures CORS to allow requests from the GitHub Pages frontend.
- Stores the OpenWeather API key securely as a Cloudflare Worker secret.
- Uses rate limiting to help control excessive requests.
- Supports automatic deployment from GitHub using Cloudflare Workers Builds.

# API Endpoints

All endpoints use the HTTP GET method.

## 1. Current Weather by City

`GET /weather?city=Hyderabad`

Returns current weather information for the specified city.

## 2. Current Weather by Location

`GET /weather?lat=17.3850&lon=78.4867`

Returns current weather information using latitude and longitude.

## 3. 5-Day Weather Forecast

`GET /forecast?city=Hyderabad`

Returns a 5-day weather forecast for the specified city.

# Technologies Used

- **JavaScript** – Backend logic and API request handling.
- **Cloudflare Workers** – Serverless backend hosting and execution.
- **OpenWeather API** – Provides current weather and forecast data.
- **Wrangler** – Cloudflare Workers development and deployment tool.
- **GitHub** – Source code management and version control.

# Project Architecture

The following flow explains how the Weather App communicates with the backend and OpenWeather API.

```text
User
  ↓
Weather App (Frontend)
  ↓
Cloudflare Worker (Backend)
  ↓
OpenWeather API
  ↓
Cloudflare Worker
  ↓
Weather App
  ↓
Weather Results
```

# Project Screenshot

![Weather App Screenshot](screenshots/IMG_20261208_160816.jpg)


# Security

- The OpenWeather API key is stored in Cloudflare as a Worker secret named "OPENWEATHER_API_KEY".
- The API key is not stored in this GitHub repository or exposed in the frontend code.
- CORS is configured to allow requests from the frontend website.
- A rate limiter is configured for request control.

Note: CORS and rate limiting help reduce unwanted usage, but they do not make a publicly accessible API completely private.

# Automatic Deployment

- Backend hosted using Cloudflare Workers.
- GitHub repository connected to Cloudflare Workers Builds.
- Automatic deployment configured from the `main` branch.
- API credentials managed securely using Cloudflare Worker secrets.
  

# Related Projects

- **Frontend Repository:** [Weather App](https://github.com/gumauma2006-sketch/weather-app)
- **Live Application:** [Open Weather App](https://gumauma2006-sketch.github.io/weather-app/)
  

# Author

**G.Umadevi**  
B.Tech – Computer Science and Engineering

This project was developed to gain practical experience in backend development, API integration, serverless architecture, and secure API management.
