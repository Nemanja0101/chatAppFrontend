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
            <MainPage/>
        </>
    );
}

function Header() {

    const { user } = useAuth();
    const username = user?.username;


    return (
        <div className="w-screen p-5 bg-bgStandout relative top-0 left-0 text-white flex justify-center items-center">
            <div></div>
            <p className="flex justify-center align-middle text-4xl font-bold">Home Page</p>
        </div>
    )

}

function MainPage(){

    return (
        <div className="pt-5 bg-bgPrimary h-screen">
            <div className="flex gap-5 p-2 items-center justify-start flex-col">
                <h1 className="text-6xl px-3 mb-6">Welcome to the /chat app/</h1>
                <Link to="/login" className="bg-bgStandout text-textPrimary rounded-sm py-4 px-12 text-4xl font-bold
                        transition delay-150 duration-250 ease-in-out hover:-translate-y-1 hover:scale-105">Login</Link>
                <Link to="/register" className="bg-bgStandout text-textPrimary rounded-sm py-3 px-10 text-3xl font-bold
                        transition delay-150 duration-250 ease-in-out hover:-translate-y-1 hover:scale-105">Signup</Link>
            </div>
        </div>
    )
}