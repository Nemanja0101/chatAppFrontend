import { useAuth } from "../context/AuthContext";


export default function ProtectedRoute({children}) {

    const { user }  = useAuth();

    if(user === null){
        return <p>Loading...</p>
    }

    if(user?.username)
    {
        return children;
    }


    return <Navigate to="/" replace/>

}