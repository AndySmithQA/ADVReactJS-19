import { createContext, useContext, useState } from "react"
import { RenderHeader } from "../structure/Header";
import { RenderMenu, RenderRoutes } from "../structure/RenderNavigation";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();
export const AuthData = () => useContext(AuthContext);

export const AuthWrapper = () => { 

    const navigate = useNavigate();
    const [ user, setUser ] = useState({ name: "", isAuthenticated: false })

    const login = (userName, password) => {

        //This is where we would call the API to authenticate the user

        return new Promise((resolve, reject) => {
            if (password === "password") {
                setUser({ name: userName, isAuthenticated: true })
                resolve("Success")
            } else {
                reject("Incorrect password")
            }
        })
    }

    const logout = () => {
        setUser({ ...user, isAuthenticated: false })
        navigate("/")
    }

    return (
          
        <AuthContext.Provider value={{user, login, logout}}>
             <>
                  <RenderHeader />
                  <RenderMenu />
                  <RenderRoutes />
             </>
             
        </AuthContext.Provider>
   
)

}
