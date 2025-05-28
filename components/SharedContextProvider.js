import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useRef, useState } from "react";

// const SharedStateContext = createContext();
let SharedStateContext = global.SharedStateContext;
if (!SharedStateContext) {
  SharedStateContext = createContext();
  global.SharedStateContext = SharedStateContext;
}

export function SharedContextProvider({ children }) {
    const [favouritePrefernces, setFavouritePrefernces] = useState([]);
    const [cart, setCart] = useState(null);
    const isMounted = useRef(false);

    useEffect(() => {
        async function restoreFavouritePreferences() {
            const data = await AsyncStorage.getItem('favourite');
            const parsedData = data ? JSON.parse(data) : [];
            return parsedData;
        }
        console.log("Preferences Restored")
        restoreFavouritePreferences().then(d => setFavouritePrefernces(d));
    }, [])
    
    useEffect(() => {
        if (!isMounted.current) {
            isMounted.current = true;
            return;
        }

        AsyncStorage.setItem('favourite', JSON.stringify(favouritePrefernces));
    },[favouritePrefernces])

    return (
        <SharedStateContext.Provider value={[ favouritePrefernces, setFavouritePrefernces, cart, setCart ]}>
            {children}
        </SharedStateContext.Provider>
    )

}


export function useSharedState() {
    return useContext(SharedStateContext);
}