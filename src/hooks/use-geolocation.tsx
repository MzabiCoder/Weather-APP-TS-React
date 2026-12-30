import type { Coordinates } from "@/api/types"
import { useState, useEffect } from "react";

interface GeolocationState {
    coordinates:Coordinates | null,
    error:string | null ,
    isLaoding:boolean
}
export function useGelocation() {
const [location,setLoaction]=useState<GeolocationState>({
    coordinates:null,
    error:null,
    isLaoding:true
});

const getLoaction=()=>{
setLoaction(prev=>({
    ...prev,
    isLaoding: true,
    error: null
}))


}

useEffect(()=>{
    getLoaction();
},[])

return { ...location, getLoaction }
}

