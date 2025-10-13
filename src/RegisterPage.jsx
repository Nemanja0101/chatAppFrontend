import { useState } from "react";
import { useNavigate } from "react-router-dom";

const baseUrl = import.meta.env.VITE_APP_URL;

export function RegisterWindow(){


    const [formData, setFormData] = useState({
        email: "",
        username: "",
        password:"",
        confirmPassword:"",
    })

    const navigate = useNavigate();

    async function handleSubmit(e){
        e.preventDefault();
        console.log("Form data logged: ");
        console.log(formData);

        let responseInfo =  await register();
    
        if(responseInfo.success){
            navigate("/login");  
        }


    }

    async function register(){

        const response = await fetch(`${baseUrl}/api/v1/auth/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(
                {
                email: formData.email,
                username: formData.username,
                password:formData.password,
                confirmPassword: formData.confirmPassword
            })
        })

        const data = await response.json();
        return data;

    }


    function updateUserData(e){
        
        const {name, value} = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

    }

   
    return (
    <div className="w-screen h-screen bg-sky-950">
       

        <form 
            className="loginWrapper flex flex-col gap-7 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                         p-15 pl-8 pr-8 w-md rounded-3xl bg-[#dbc5b7] text-sky-950" 
            onSubmit={handleSubmit}>

            <h1 className="text-3xl font-bold text-center">Register to chat</h1>

            <input 
                type="text" 
                onChange={updateUserData} 
                id="emailInput"
                name="email"
                value={formData.email}
                placeholder="Email" 
                className="shadow-md rounded-sm shadow-black-700 outline-1 outline-sky-950 p-3 focus:outline-sky-800 focus:outline-2"
            />
            <input 
                type="text" 
                onChange={updateUserData} 
                value={formData.username}
                id="nameInput" 
                name="username"
                placeholder="Username" 
                className="shadow-md rounded-sm shadow-black-700 outline-1 outline-sky-950 p-3 focus:outline-sky-800focus:outline-2"
            />
            <input 
                type="password" 
                onChange={updateUserData} 
                value={formData.password}
                id="passwordInput" 
                name="password"
                placeholder="Password" 
                className="shadow-md rounded-sm shadow-black-700 outline-1 outline-sky-950 p-3 focus:outline-sky-800 focus:outline-2"
            />
            <input 
                type="password" 
                onChange={updateUserData} 
                value={formData.confirmPassword}
                id="ConfirmPasswordInput" 
                name="confirmPassword"
                placeholder="Confirm password" 
                className="shadow-md rounded-sm shadow-black-700 outline-1 outline-sky-950 p-3 focus:outline-sky-800 focus:outline-2"
            />

            <button className="
            rounded-sm outline-1 outline-[#dbc5b7] p-3 hover:scale-105 hover:cursor-pointer 
            hover:font-bold bg-sky-950  text-[#dbc5b7] font-bold transition-all duration-100 ease-in-out"
            type="submit">
                
                Register
                
            </button>


        </form>
    </div>
    )



}