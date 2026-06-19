import {useState} from "react";
import ThemeContext from "./themeContext";


export default function ThemeProvider({children}){


    const [dark,setDark] = useState(false);


    return (

        <ThemeContext.Provider value={{
            dark,
            setDark
        }}>

            {children}

        </ThemeContext.Provider>

    )

}