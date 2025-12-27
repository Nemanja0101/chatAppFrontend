
    //TODO:
    //this is for testing purposes only
    //some placeholder will probably be in place to get a better visual picture
    //of how the chat display should be like

import { useEffect, useState, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import { useStomp } from "../context/StompContext";

const baseUrl = import.meta.env.VITE_APP_URL;

export default function ChatPanel(){

    const { connected, sendMessage } = useStomp();

    const [friends, setFriends] = useState([]);

    useEffect(()=>{

         fetch(`${baseUrl}/api/v1/friends/myFriends`,
            {
                method: "GET",
                credentials: "include"
            }
         )
         .then(res=> res.json())
         .then(data=> {
            if(Array.isArray(data.content)){
                setFriends(prev => {
                   [...prev, ...data.content]
                })
            }   
            console.log("friends: ");
            console.log(data[0]);
         })

    }, []);


    const { user } = useAuth();

    return (
        <div className="relative h-screen w-screen flex p-4 bg-bgPrimary">

            <UserStripe />
            <LeftPanel />
            <RightPanel />

            <p className="absolute bottom-3 left-3 text-xl">{user?.username}</p>
        </div>
    )

}

function LeftPanel() {

    // implement fetching of friends from the database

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

        <div className="avatarBox flex gap-4 bg-bgStandout rounded-md py-2 px-4">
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

        //HARDCODED FOR TESTING::
        if(connected){
                message.trim() != "" &&
                    sendMessage("/app/chat", {
                        from: user.username,
                        to: "User One",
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
    const [friendRequestTabOpen, setFriendRequestTabOpen] = useState(false);
    const [friendsList, setFriendsListOpen] = useState(false);

    return (
        <>
            <div className="ps-2 pe-6 flex flex-col gap-3 align-middle justify-start">
                
                <button className="outline-white outline-1 p-2 pt-1 text-2xl rounded-4xl text-center font-bold
                                hover:bg-white hover:text-bgPrimary hover:cursor-pointer"
                        onClick={()=> setSearchOpen(!searchOpen)}
                                >
                    +
                </button>

                <button className="outline-white outline-1 p-2 pt-1 text-sm text-wrap rounded-4xl text-center font-bold
                                hover:bg-white hover:text-bgPrimary hover:cursor-pointer"
                        onClick={()=> setFriendRequestTabOpen(!friendRequestTabOpen)}
                                >
                    Friend <br /> requests
                </button>

                <button className="outline-white outline-1 p-2 pt-1 text-sm text-wrap rounded-4xl text-center font-bold
                                hover:bg-white hover:text-bgPrimary hover:cursor-pointer"
                        onClick={()=> setFriendsListOpen(!friendsList)}>
                    
                    Friends

                </button>

            </div>

            {searchOpen && 

                <FriendSearchWindow isToggled={searchOpen}
                                    toggleWindow={setSearchOpen}/>

            }
            {
                friendRequestTabOpen &&
                <FriendRequestsWindow isToggled={friendRequestTabOpen}
                                      toggleWindow= {setFriendRequestTabOpen}/>
            }
            {
                friendsList &&
                <FriendListWindow isToggled={friendsList}
                                      toggleWindow= {setFriendsListOpen}/>

            }

        </> 
    )
}


function FriendListWindow({isToggled, toggleWindow}){

    const [friendsList, setFriendsList] = useState([]);
    // const [pageAndSize, setPageAndSize] = useState([0,2]);


    // useEffect(()=>{

    //      fetch(`${baseUrl}/api/v1/friends/myFriends?page=${pageAndSize[0]}&size=${pageAndSize[1]}`,
    //         {
    //             method: "GET",
    //             credentials: "include"
    //         }
    //      )
    //      .then(res=> res.json())
    //      .then(data=> {
    //         if(Array.isArray(data.content)){
    //             setFriendsList(prev => {
    //                 return pageAndSize[0] === 0 
    //                 ? data.content
    //                 : [...prev, ...data.content]

    //             })
    //         }   

    //      })


    // }, [pageAndSize]);


    // console.log("Friends list b4 render: ", friendsList)
  return(

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <div className="bg-bgTo flex flex-col items-center justify-center p-4 h-[50%] w-[50%] gap-4 rounded-md">

                   <h1 className="text-2xl">Friends list</h1>
                    
{/* 
                   <ul>
                    {   
                        friendsList?.length == 0 ? 
                        <li>No friends found</li>
                        : friendsList.map(friend=>{
                            return <li key={friend.username}>
                                {friend.username}
                            </li>
                        })
                    }
                   </ul> */}
            
            <div className="flex flex-col gap-1 items-center justify-center w-[90%]">

               
            </div>
                    

            <button onClick={()=>toggleWindow(!isToggled)}>
                Close
            </button>
            </div>

        </div>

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

function FriendRequestsWindow({isToggled, toggleWindow}){

    const [pageAndSize, setPageAndSize] = useState([0,2]);
    const [receivedRequests, setReceivedRequests] = useState([]);
    const [sentRequests, setSentRequests] = useState([]);
    const [activeTab, setActiveTab] = useState("RECEIVED");

    const firstBtnRef = useRef(null);

    useEffect(() => {
        firstBtnRef.current?.focus(); 
    }, []);


    function acceptReq(otherUser){

         fetch(`${baseUrl}/api/v1/friends/handleFriendReq`,
            {
                method: "PATCH",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(
                    {
                        otherUser: otherUser,
                        status: "ACCEPTED"
                    }
                )
            }
         )
         .then(res => {
            if(!res.ok){
                throw new Error('Network response error')
            }

            return res.json();
         })
         .then(data =>{
            
            alert(data.message);

         })
         .finally(()=> {

            getReceivedRequests();            

         }) 
         .catch((err)=> console.error(err));


    }

    function rejectReq(otherUser){
        
         fetch(`${baseUrl}/api/v1/friends/handleFriendReq`,
            {
                method: "PATCH",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(
                    {
                        otherUser: otherUser,
                        status: "REJECTED"
                    }
                )
            }
         )
         .then(res => {
            if(!res.ok){
                throw new Error('Network response error')
            }

            return res.json();
         })
         .then(data =>{
            
            getReceivedRequests();            

         })
         .catch((err)=> console.error(err));

    }

    function cancelReq(otherUser){
        
         fetch(`${baseUrl}/api/v1/friends/handleFriendReq`,
            {
                method: "PATCH",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(
                    {
                        otherUser: otherUser,
                        status: "CANCELLED"
                    }
                )
            }
         )
         .then(res => {
            if(!res.ok){
                throw new Error('Network response error')
            }

            return res.json();
         })
         .then(data =>{
            
            getReceivedRequests();            

         })
         .catch((err)=> console.error(err));

    }

    function getReceivedRequests(){

        fetch(`${baseUrl}/api/v1/friends/fetchFriendRequests?page=${pageAndSize[0]}&size=${pageAndSize[1]}&mode=RECEIVED`,
                {
                    method: "GET",
                    credentials: "include"
                }
        )
        .then(res=> {
            console.log("Raw data received: ", res);
            if(!res.ok){
                throw new Error('Network response error')
            }

            return res.json();
        })
        .then(data => {
            
            console.log("Freinds that you have waiting:")
            console.log(data);
            if(Array.isArray(data.content)){

                setReceivedRequests(prev=> 
                    pageAndSize[0] === 0
                    ? data.content
                    : [...prev, ...data.content]
                )

            }else{
                setReceivedRequests([]);
                console.error("Wrong data format received from the server");
            }

        })
        .catch(()=> setReceivedRequests([]));

    }

    function getSentRequests(){


         fetch(`${baseUrl}/api/v1/friends/fetchFriendRequests?page=${pageAndSize[0]}&size=${pageAndSize[1]}&mode=SENT`,
                {
                    method: "GET",
                    credentials: "include"
                }
        )
        .then(res=> {
            console.log("Raw data received: ", res);
            if(!res.ok){
                throw new Error('Network response error')
            }

            return res.json();
        })
        .then(data => {
            
            console.log("Requests you've sent:")
            console.log(data);
            if(Array.isArray(data.content)){

                setSentRequests(prev=> 
                    pageAndSize[0] === 0
                    ? data.content
                    : [...prev, ...data.content]
                )
            
            

            }else{
                setSentRequests([]);
                console.error("Wrong data format received from the server");
            }

        })
        .catch(()=> setSentRequests([]));

    }

    return(

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <div className="bg-bgTo flex flex-col items-center justify-center p-4 h-[50%] md:h-[70%] sm:h-[85%] sm:p-7 w-[50%] gap-4 rounded-md">

                <div className="flex gap-2 w-[90%] justify-center px-20">
                    <button className="outline-white outline-1 p-2 pt-1 text-xl rounded-4xl text-center font-bold
                                hover:bg-white hover:text-bgPrimary hover:cursor-pointer flex-1
                                focus:outline-2 focus:outline-black focus:bg-white focus:text-bgPrimary"
                                onFocus={getReceivedRequests}
                                 onClick={() =>{
                                    setActiveTab("RECEIVED"); 
                                    getSentRequests();
                                    }
                                }
                                ref={firstBtnRef}>
                            Received requests
                    </button>
                    <button className="outline-white outline-1 p-2 pt-1 text-xl rounded-4xl text-center font-bold
                                hover:bg-white hover:text-bgPrimary hover:cursor-pointer flex-1
                                focus:outline-2 focus:outline-black focus:bg-white focus:text-bgPrimary"
                                onClick={() =>{
                                    setActiveTab("SENT"); 
                                    getSentRequests();
                                    }
                                }>
                            Sent requests
                    </button>
                </div>

                <div className="w-[80%] h-[70%] outline-white outline-1 overflow-scroll rounded-md p-3">
                    {activeTab === "RECEIVED" ? (
                        receivedRequests.length === 0 ? (
                            <p>You have no friend requests</p>
                        ) : (
                            receivedRequests.map(req => (
                                <div key={req.requestSender} className="flex justify-between p-2 hover:bg-hoverLightBLue">
                                    <p className="text-2xl">{req.requestSender}</p>
                                    <div className="flex gap-5">
                                        <button onClick={() => acceptReq(req.requestSender)}>Accept</button>
                                        <button onClick={() => rejectReq(req.requestSender)}>Reject</button>
                                    </div>
                                </div>
                            ))
                        )
                    ) : (
                        sentRequests.length === 0 ? (
                            <p>You have not sent any friend requests</p>
                        ) : (
                            sentRequests.map(req => (
                                <div key={req.requestReceiver} className="flex justify-between p-2 hover:bg-hoverLightBLue">
                                    <p className="text-2xl">{req.requestReceiver}</p>
                                    <button onClick={()=> cancelReq(req.requestReceiver)}>Cancel</button>
                                </div>
                            ))
                        )
                    )}
            </div>
          

            <button onClick={()=>toggleWindow(!isToggled)}
                className="outline-white outline-1 p-2 pt-1 text-xl rounded-xl text-center font-bold
                                hover:bg-white hover:text-bgPrimary hover:cursor-pointer">
                Close
            </button>
            </div>

        </div>

    )




}
