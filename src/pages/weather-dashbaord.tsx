 
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react"
 

const WeatherDashboard = () => {
  
  return (
    <div className="space-p-4">

      <div className="flex items-center justify-between">
      <h1 className="text-xl font-bold tracking-tight">My Location</h1>
      <Button 
      variant={'outline'}
       size={'icon'}
       //onClick=={hadlerefresh}
       //disabled={}
       >
        <RefreshCw className="w-4 h-4" />
      </Button>
      </div>

    </div>
  )
}

export default WeatherDashboard