import { Link } from "react-router-dom"

export default function NotFoundPage(){

    return (
        <>
            <div>You tried accessing a non-exisiting part of the website, please turn back</div>
            <Link to="/">Home</Link>
        
        </>
    )


}