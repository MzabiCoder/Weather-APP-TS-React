//import { useQuery } from "@tanstack/react-query"
import { BrowserRouter, Route } from "react-router-dom"
 import Layout from "./components/Layout"
import   { ThemeProvider } from "./context/themeProvider"
import { Routes } from "react-router-dom"
import WeatherDashboard from "./pages/weather-dashbaord"
import CityPage from "./pages/city-page"

 

function App() {
//  const {data}=useQuery({
//   queryKey: ["weather"],
//   queryFn: () => getWeather({lat:50,lon: 50})
//  })
 
  return (
    <> 
<BrowserRouter>
<ThemeProvider defaultTheme="dark">
<Layout>
<Routes>
  <Route path="/" element={<WeatherDashboard />} />
  <Route path="/city/:cityName" element={<CityPage />} />
</Routes>
</Layout>
</ThemeProvider>
  </BrowserRouter>
     </>
  
  )
}

export default App
