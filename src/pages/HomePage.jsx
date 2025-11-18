import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";

const baseUrl = import.meta.env.VITE_APP_URL;

export default function HomePageComp(){
    
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(()=>{

        if (user !== undefined && user?.username) {

            navigate("/chatPanel", { replace: true });

        }


    }, [user,navigate])

    return ( 
    <>
        <Header/>
        {user ? ( 
                <p> Hello user! </p>
            ) : user === undefined ? (
                <p>Loading...</p>
            ) : (
                <div className="flex flex-row gap-5 mt-3 p-2">
                    <Link to="/register" className="bg-sky-950 text-[#dbc5b7] rounded-sm pt-2 pl-4 pr-4 pb-2 text-2xl font-bold
                    transition delay-150 duration-250 ease-in-out hover:-translate-y-1 hover:scale-105">A link to register page</Link>
                    <Link to="/login" className="bg-sky-950 text-[#dbc5b7] rounded-sm pt-2 pl-4 pr-4 pb-2 text-2xl font-bold
                    transition delay-100 duration-150 ease-in hover:-translate-y-1 hover:scale-105">A link to login page</Link>
                </div>
            )}
        </>
    );
}

function Header() {

    const { user } = useAuth();
    const username = user?.username;


    return (
        <div className="w-screen p-5 bg-sky-950 relative top-0 left-0 text-[#dbc5b7] flex justify-around items-center">
            <div></div>
            <p className="flex justify-center align-middle text-4xl font-bold">Home Page</p>
            <div className="text-2xl font flex justify-center items-center">
                {username || "Loading..."}
            </div>
        </div>
    )

}