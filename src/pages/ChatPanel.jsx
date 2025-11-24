
    //TODO:
    //this is for testing purposes only
    //some placeholder will probably be in place to get a better visual picture
    //of how the chat display should be like

import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useStomp } from "../context/StompContext";

const baseUrl = import.meta.env.VITE_APP_URL;

export default function ChatPanel(){

    const { connected, sendMessage } = useStomp();

    return (
        <div className="h-screen w-screen flex p-4 bg-gradient-to-br from-bgPrimary from-45% via-bgVia via-80% to-bgTo to-90%">
            <UserStripe />
            <LeftPanel />
            <RightPanel />
        </div>
    )

}

function LeftPanel() {

    return (

        <div className="leftPanel flex flex-col gap-6">
            <AvatarBox />
            <AvatarBox />
            <AvatarBox />
            <AvatarBox />
            <AvatarBox />
        </div>
    )

}

function AvatarBox(){

    return (

        <div className="avatarBox flex gap-4">
            <div className="avatarPhoto flex items-center justify-center flex-1">
                <img src="" alt="Photo" className="bg-black rounded-[50%] size-12"/>
            </div>
            <div className="avatarDesc flex flex-col flex-4 align-start justify-center">
                <p>Person name</p>
                <p>Last text from them...</p>    
            </div>    
        </div>
    )


}

function RightPanel(){

    const { connected, sendMessage } = useStomp();
    const { user } = useAuth();

    const [message, setMessage] = useState("");

    const handleSend = () => {

        if(connected){
                message.trim() != "" &&
                    sendMessage("/app/chat", {
                        from: user.username, 
                        text: message,
                    })
        } else {
            alert("You are not connected to the chat, try logging in again");
        }
    }

    const handleKeyDown = (e) => {

        if(e.key === 'Enter'){
            
            e.preventDefault();
            handleSend();

        }
    }

    function handleMessageChange(e){
        
        setMessage(e.target.value);

    }

    return (
    <div className="flex-1 h-full flex flex-col justify-end pb-6 px-4">
    
        <div className="w-full max-w-4xl mx-auto relative">
      
        <input 
            type="text" 
            placeholder="Type a message..."
            className="
            w-full h-13 pl-6 pr-24 
            bg-white/5 text-white placeholder-white/40
            border border-white/10 rounded-2xl
            outline-none
            focus:border-white/30 focus:bg-white/10
            transition-all duration-200 ease-in-out
            shadow-lg" 
            onChange={handleMessageChange}
            onKeyDown={handleKeyDown}

        />

        <button 
            className="
            absolute right-2 top-1/2 -translate-y-1/2
            bg-transparent hover:bg-bgVia
            text-textPrimary font-medium text-sm
            px-6 py-2.5 rounded-xl
            transition-all hover:scale-105 active:scale-95
            "
            onClick={handleSend}
        > 
            SEND 
        </button>

        </div>
    </div>
)

}



function UserStripe(){

    const [searchOpen, setSearchOpen] = useState(false);

    return (
        <>
            <div className="ps-2 pe-6 flex flex-col align-middle justify-start">
                
                <button className="outline-white outline-1 p-2 pt-1 text-2xl rounded-4xl text-center font-bold
                                hover:bg-white hover:text-bgPrimary hover:cursor-pointer"
                        onClick={()=> setSearchOpen(!searchOpen)}
                                >
                    +
                </button>

            </div>

            {searchOpen && 

                <FriendSearchWindow isToggled={searchOpen}
                                    toggleWindow={setSearchOpen}/>

            }

        </> 
    )
}

function FriendSearchWindow({isToggled,toggleWindow}){

    const [friendName, setFriendName] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [pageAndSize, setPageAndSize] = useState([0,2]);
    const [moreAvaliable, setMoreAvaliable] = useState(false);

    function handleFriendNameChange(e){
        
        setFriendName(e.target.value);
        setPageAndSize([0, 2]);
        setSearchResults([]);

    }

    function loadMorePages(){

        setPageAndSize(prev=> [prev[0]+1, prev[1]]);

    }

    function addFriend(friendName){

        fetch(`${baseUrl}/api/v1/friends/addFriend`, 
            {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({friendName: friendName})
            }
        )
        .then(res=> {
             console.log("Raw data received: ");
                console.log(res);

                if(!res.ok){
                    throw new Error('Network response was not ok');
                }

                return res.json();
        })
        .then(data=>{
             console.log("FRIEND REQUEST DATA: ");
             console.log(data);
        });


    }

    //data form:
//     content: (2) [{…}, {…}]
//     first : true
//     last : true
//     pageNumber : 0
//     pageSize : 10
//     totalElements : 2
//     totalPages : 1

    useEffect(()=> {

        if (friendName === null || friendName === "") {
            setSearchResults([]);
            return;
        }

        const timerId = setTimeout(()=>{
            fetch(`${baseUrl}/api/v1/user/allUsersContaining?partialUsername=${friendName}&page=${pageAndSize[0]}&size=${pageAndSize[1]}`,
                {
                    method: "GET",
                    credentials: "include"
                }
            )
            .then(res=> {
                
                console.log("Raw data received: ");
                console.log(res);

                if(!res.ok){
                    throw new Error('Network response was not ok');
                }

                return res.json();
            })
            .then(data =>{

                console.log("The data that i received from the backend: ");
                console.log(data);
                
                if (Array.isArray(data.content)) {
                    setSearchResults(prevResults => 
                        pageAndSize[0] === 0
                        ? data.content
                        : [...prevResults, ...data.content]);
                }else {
                    setSearchResults([]);
                    console.error("The received data from the backend isn't an array");
                }

                setMoreAvaliable(!data.last);

            })
            .catch(()=> setSearchResults([]));
        }, 500);
        
        return () => {
            clearTimeout(timerId);
        }

    }, [friendName, pageAndSize])

    return(

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <div className="bg-bgTo flex flex-col items-center justify-center p-4 h-[50%] w-[50%] gap-4 rounded-md">

                   <h1 className="text-2xl">Add a friend</h1>
                   <input 
                        type="text" 
                        placeholder="Search for a friend"
                        className="
                        w-[90%] h-13 pl-6 pr-24 
                        bg-white/5 text-white placeholder-white/40
                        border border-white/10 rounded-2xl
                        outline-none
                        focus:border-white/30 focus:bg-white/10
                        transition-all duration-200 ease-in-out
                        shadow-lg"
                        onChange={handleFriendNameChange}

                    />

            <div className="flex flex-col gap-1 items-center justify-center w-[90%]">

                {searchResults.length === 0 && friendName ? (
                        <p>Searching...</p>
                    ) :
                    (
                        searchResults.map(user=> {
                            return  (<div key={user.username} className="flex-1 w-[95%] flex justify-between align-middle group hover:bg-hoverLightBLue">
                                        <p className="text-2xl">{user.username}</p>
                                        <button className="font-bold text-3xl hover:cursor-pointer text-center"
                                                onClick={()=>addFriend(user.username)}>+</button>
                                    </div>)
                        })
                    )
                }
            </div>
                    
            {
                moreAvaliable && <button onClick={loadMorePages}>Load more..</button>
            }

            <button onClick={()=>toggleWindow(!isToggled)}>
                Close
            </button>
            </div>

        </div>

    )


}