
import { Link } from "react-router-dom"
import { useTheme } from "@/context/themeProvider";
 
const Header = () => {
    const {theme,setTheme}=useTheme();
    const isDark = theme ==='dark'
  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur py-2 supports-backdrop-filter:bg-background/60">
      <div className="container mx-auto flex items-center h-16 justify-between px-4">
        <Link to={"/"}>
          <img 
          src={isDark? "logo1.png" : "logo2.png"}
          alt="Weather App Logo" />
        </Link>
        <div>
            <div className={`cursor-pointer flex items-center transition-transform duration-500 ${isDark ? 'rotate-180':'rotate-0'}`} onClick={() => setTheme(isDark ? "light" : "dark" )}>
                {
                    isDark ? "🌙" : "☀️"
                }
            </div>
        </div>
      </div>
    </header>
  )
}

export default Header