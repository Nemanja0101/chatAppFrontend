import { createContext, useEffect, useState, useContext } from "react";

const AuthContext = createContext();
const baseUrl = import.meta.env.VITE_APP_URL;


export const AuthProvider = ({children}) => {

    const [user, setUser] = useState(null);

    useEffect(()=>{
        fetch(`${baseUrl}/api/v1/user/me`,{method: "GET",credentials: "include"})
                .then(res => res.json())
                .then(data=> setUser(data))
                .catch(()=> setUser(null));
    }, []);


    return(
        <AuthContext.Provider value={{user,setUser}}>
            {children}
        </AuthContext.Provider>
    )

}


//not necessary
export const useAuth = () => useContext(AuthContext);