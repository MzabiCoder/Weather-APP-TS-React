//  import { WeatherResponseSchema } from "./schemas/weatherSchema";
 
// export async function getWeather({lat, lon}:{lat: number, lon: number}) {
//    // const res = await fetch(`https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&appid=${import.meta.env.VITE_API_KEY}&units=metric`);
//     const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${import.meta.env.VITE_API_KEY}`);
//     const data = await res.json();
   
// // or by city name: ?q=${city}&appid=${API_KEY}&units=metric
//     return WeatherResponseSchema.parse(data);
// }