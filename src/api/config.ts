export const API_CONFIG={
    baseUrl: "https://api.openweathermap.org/data/2.5",
    GeoUrl: "https://api.openweathermap.org/geo/1.0",
    API_KEY:import.meta.env.VITE_API_KEY,
    DEFAULT_PARAMS: {
        units: "metric",
        appid:import.meta.env.VITE_API_KEY
    }
}