//import { useQuery } from "@tanstack/react-query"
import { BrowserRouter, Route } from "react-router-dom"
 import Layout from "./components/Layout"
import   { ThemeProvider } from "./context/themeProvider"
import { Routes } from "react-router-dom"
import WeatherDashboard from "./pages/weather-dashbaord"
import CityPage from "./pages/city-page"
import {ReactQueryDevtools} from "@tanstack/react-query-devtools";
 import {QueryClientProvider, QueryClient} from "@tanstack/react-query"

function App() {
 
  return (
  
    <QueryClientProvider client={new QueryClient()}>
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
  <ReactQueryDevtools initialIsOpen={false} />
   </QueryClientProvider>
  )
}

export default App
