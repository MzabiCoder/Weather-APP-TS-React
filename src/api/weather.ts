import { API_CONFIG } from "./config";
import  type { Coordinates, WeatherData,ForcastData,GeocodinResponse } from "./types";
class WeatherAPI {
  private createUrl(endpoint:string,params:Record<string, string|number>){
const searchParams = new URLSearchParams({
    appid:API_CONFIG.API_KEY,
...params,
});
    return `${endpoint}?${searchParams.toString()}`
  
}

  private async fetchDate<T>(url:string): Promise<T> {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch data from ${url}`);
    }
    return response.json();
  }

  async getCurrentWeather({lat,lon}:Coordinates):Promise<WeatherData> {
const url = this.createUrl(`${API_CONFIG.baseUrl}/weather`, { lat:lat.toString(), lon: lon.toString(), units: API_CONFIG.DEFAULT_PARAMS.units });
return this.fetchDate<WeatherData>(url);
  }

  async getForcase({lat,lon}:Coordinates):Promise<ForcastData> {
const url = this.createUrl(`${API_CONFIG.baseUrl}/forcast`, { lat:lat.toString(), lon: lon.toString(), units: API_CONFIG.DEFAULT_PARAMS.units });
return this.fetchDate<ForcastData>(url);
  }

  async revereGeoCode({lat,lon}:Coordinates):Promise<GeocodinResponse[]> {
const url = this.createUrl(`${API_CONFIG.GeoUrl}/reverse`, { lat:lat.toString(), lon: lon.toString(),  limit: 1 });
return this.fetchDate<GeocodinResponse[]>(url);
  }
}

export const weatherAPI = new WeatherAPI();