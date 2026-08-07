import { useThemeContext } from "@/hooks";
import { useEffect } from "react";


const ThemeContextProvider = () => {

    const bdc = useThemeContext((c) => c.theme);

    useEffect(() => {
        document.body.className = bdc.replaceAll('system', 'dark');
    }, [bdc])
    
    return <></>;
}; 

export { ThemeContextProvider };