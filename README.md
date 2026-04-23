# Advanced Weather App

A modern, real-time weather application built with React and TypeScript, featuring advanced weather visualization, location-based services, and responsive design.

## Features

### 🌤️ Core Weather Features
- **Real-time Weather Data**: Current weather conditions with temperature, humidity, pressure, wind speed, and visibility
- **5-Day Forecast**: Detailed weather predictions with hourly breakdowns
- **Location Services**: Automatic geolocation detection and manual city search
- **Dynamic Backgrounds**: Background gradients that change based on weather conditions

### 📊 Advanced Visualizations
- **Interactive Charts**: Temperature trends, humidity levels, precipitation chances, and atmospheric pressure
- **Weather Analytics**: Comprehensive data visualization using Recharts
- **Responsive Design**: Mobile-first design that works seamlessly on all devices

### 🎨 Modern UI/UX
- **Glassmorphism Design**: Modern frosted glass effect with backdrop blur
- **Smooth Animations**: Floating weather icons and smooth transitions
- **Dark Theme**: Beautiful gradient backgrounds that adapt to weather conditions
- **Intuitive Navigation**: Tab-based navigation between Dashboard, Forecast, and Charts

### 🔧 Technical Features
- **TypeScript**: Full type safety with comprehensive interfaces
- **Custom Hooks**: Reusable weather data management with `useWeather` hook
- **API Integration**: OpenWeatherMap API integration with error handling
- **Local Storage**: API key persistence for seamless user experience
- **Component Architecture**: Modular, reusable React components

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn
- OpenWeatherMap API key (free signup required)

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Get your OpenWeatherMap API key**
   - Visit [OpenWeatherMap](https://openweathermap.org/api)
   - Sign up for a free account
   - Navigate to the API keys section and copy your key

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### First Time Setup
When you first open the app, you'll be prompted to enter your OpenWeatherMap API key. The app will guide you through the setup process and save your key locally for future use.

## Project Structure

```
src/
├── components/           # React components
│   ├── ApiKeySetup.tsx  # API key configuration
│   ├── ForecastCard.tsx # Weather forecast display
│   ├── LocationSearch.tsx # Location search functionality
│   ├── WeatherCharts.tsx # Data visualization charts
│   └── WeatherDashboard.tsx # Main weather dashboard
├── hooks/               # Custom React hooks
│   └── useWeather.ts    # Weather data management
├── services/            # API services
│   └── weatherApi.ts    # OpenWeatherMap API integration
├── App.tsx              # Main application component
├── index.css            # Global styles with Tailwind
└── index.tsx            # Application entry point
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## API Integration

The app uses the OpenWeatherMap API for all weather data:

### Current Weather
- Temperature, feels-like temperature
- Weather conditions and descriptions
- Humidity, pressure, wind speed
- Sunrise and sunset times
- Visibility and cloud coverage

### Forecast Data
- 5-day weather forecast
- Hourly predictions (24-hour view)
- Precipitation probability
- Temperature trends

### Location Services
- Geocoding (city name to coordinates)
- Reverse geocoding (coordinates to city name)
- Location search with autocomplete

## Technologies Used

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Chart library for data visualization
- **Lucide React** - Beautiful icon library
- **Axios** - HTTP client for API requests
- **OpenWeatherMap API** - Weather data provider

## Features in Detail

### Weather Dashboard
- Real-time weather display with animated icons
- Comprehensive weather metrics in card layout
- Dynamic background based on weather conditions
- Refresh functionality for updated data

### Location Search
- Smart city search with autocomplete
- Current location detection using browser geolocation
- Search result dropdown with location details
- Quick location switching

### Weather Forecast
- 5-day forecast with daily summaries
- Hourly weather predictions
- Precipitation probability indicators
- Temperature ranges and weather conditions

### Weather Charts
- Temperature trend visualization
- Humidity level tracking
- Precipitation probability charts
- Wind speed patterns
- Atmospheric pressure monitoring

## Responsive Design

The app features a fully responsive design that adapts to:
- **Mobile devices** (< 768px): Stacked layout with touch-friendly controls
- **Tablets** (768px - 1024px): Optimized card layouts and chart sizing
- **Desktop** (> 1024px): Full-featured layout with maximum data visibility

## Performance Optimizations

- **Lazy Loading**: Components load as needed
- **API Caching**: Weather data cached to reduce API calls
- **Optimized Re-renders**: Efficient React component updates
- **Responsive Images**: Weather icons optimized for different screen sizes

## Error Handling

- **API Error Handling**: Graceful handling of API failures
- **Network Error Recovery**: Automatic retry mechanisms
- **User-Friendly Messages**: Clear error notifications
- **Fallback Data**: Default city loading on geolocation failure

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is licensed under the MIT License.

---

**Note**: This application requires a valid OpenWeatherMap API key to function. The API key is stored locally in your browser and is not shared with any third parties.
