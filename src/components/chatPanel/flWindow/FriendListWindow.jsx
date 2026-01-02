import { useState } from "react";

export default function FriendListWindow({ isToggled, toggleWindow }) {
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
  return (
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

        <div className="flex flex-col gap-1 items-center justify-center w-[90%]"></div>

        <button onClick={() => toggleWindow(!isToggled)}>Close</button>
      </div>
    </div>
  );
}
