# Productivity Dashboard

A beautiful productivity dashboard with glassmorphism design featuring notes, calendar, settings, and more.

## Features

- **Homepage**: Centered clock with welcome message showing user name, weather, and time
- **To-Do List**: Add and manage your daily tasks
- **Notes App**: Take and save notes
- **Calendar App**: View and navigate through months
- **Settings App**: Customize your experience with name, timezone, location, background, and theme color
- **macOS-style Dock**: Easy navigation between all apps
- **Glassmorphism Design**: Modern frosted glass effect throughout the interface

## How to Use

1. Clone or download this repository
2. Open `index.html` in your browser to view the dashboard
3. To host on GitHub Pages:
   - Fork this repository
   - Go to repository settings
   - Under "Pages" section, select source as "Deploy from a branch"
   - Choose the main branch and root folder
   - Click save

## Customization

### Weather API
To enable real weather data:
1. Sign up for a free API key at [OpenWeatherMap](https://openweathermap.org/api)
2. In `script.js`, uncomment the fetch request section
3. Replace `'YOUR_API_KEY'` with your actual API key

### Settings
- **User Name**: Set your name in the settings app
- **Timezone**: Select your timezone from the dropdown
- **Location**: Enter your city for weather information
- **Background**: Choose from different background options
- **Theme Color**: Customize the accent color

## Technologies Used

- HTML5
- CSS3 (with backdrop-filter for glassmorphism effect)
- JavaScript (ES6+)

## Browser Support

The glassmorphism effect uses `backdrop-filter` which is supported in:
- Chrome 76+
- Firefox 74+
- Safari 9+
- Edge 79+

For browsers that don't support backdrop-filter, a regular transparency effect will be shown instead.

## Responsive Design

The dashboard is designed to work on various screen sizes. The dock at the bottom becomes more compact on smaller screens.