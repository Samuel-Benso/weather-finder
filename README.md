# Weather Finder

Simple client-side Weather Finder that fetches current weather data for a city using the GoWeather API.

## Files

- `index.html` — basic UI with an input and `Get Weather` button.
- `script.js` — fetches weather data and updates the DOM.

## Run

1. Open `index.html` in your browser (double-click or use a local dev server / VS Code Live Server).
2. Enter a city name and click **Get Weather**.

## Notes & Troubleshooting

- The app calls the public API at `https://goweather.herokuapp.com/weather/<city>`.
- If you see `Failed to fetch` or a CORS error in the browser console, run a local dev server (e.g. VS Code Live Server) or use a server-side proxy, since some browsers block requests from `file://` pages or due to CORS restrictions.
- If the app shows `City not found`, check the spelling or try a different city.
- Open Developer Tools (F12) → Console to view detailed error messages.

## Contact

If you want me to add a build step, tests, or a server proxy to avoid CORS, tell me and I will implement it.
