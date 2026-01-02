import { useState, useEffect } from "react";

export default function FriendSearchWindow({ isToggled, toggleWindow }) {
  const [friendName, setFriendName] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [pageAndSize, setPageAndSize] = useState([0, 2]);
  const [moreAvaliable, setMoreAvaliable] = useState(false);

  function handleFriendNameChange(e) {
    setFriendName(e.target.value);
    setPageAndSize([0, 2]);
    setSearchResults([]);
  }

  function loadMorePages() {
    setPageAndSize((prev) => [prev[0] + 1, prev[1]]);
  }

  function addFriend(friendName) {
    fetch(`${baseUrl}/api/v1/friends/addFriend`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ friendName: friendName }),
    })
      .then((res) => {
        console.log("Raw data received: ");
        console.log(res);

        if (!res.ok) {
          throw new Error("Network response was not ok");
        }

        return res.json();
      })
      .then((data) => {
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

  useEffect(() => {
    if (friendName === null || friendName === "") {
      setSearchResults([]);
      return;
    }

    const timerId = setTimeout(() => {
      fetch(
        `${baseUrl}/api/v1/user/allUsersContaining?partialUsername=${friendName}&page=${pageAndSize[0]}&size=${pageAndSize[1]}`,
        {
          method: "GET",
          credentials: "include",
        }
      )
        .then((res) => {
          console.log("Raw data received: ");
          console.log(res);

          if (!res.ok) {
            throw new Error("Network response was not ok");
          }

          return res.json();
        })
        .then((data) => {
          console.log("The data that i received from the backend: ");
          console.log(data);

          if (Array.isArray(data.content)) {
            setSearchResults((prevResults) =>
              pageAndSize[0] === 0
                ? data.content
                : [...prevResults, ...data.content]
            );
          } else {
            setSearchResults([]);
            console.error("The received data from the backend isn't an array");
          }

          setMoreAvaliable(!data.last);
        })
        .catch(() => setSearchResults([]));
    }, 500);

    return () => {
      clearTimeout(timerId);
    };
  }, [friendName, pageAndSize]);

  return (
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
          ) : (
            searchResults.map((user) => {
              return (
                <div
                  key={user.username}
                  className="flex-1 w-[95%] flex justify-between align-middle group hover:bg-hoverLightBLue"
                >
                  <p className="text-2xl">{user.username}</p>
                  <button
                    className="font-bold text-3xl hover:cursor-pointer text-center"
                    onClick={() => addFriend(user.username)}
                  >
                    +
                  </button>
                </div>
              );
            })
          )}
        </div>

        {moreAvaliable && <button onClick={loadMorePages}>Load more..</button>}

        <button onClick={() => toggleWindow(!isToggled)}>Close</button>
      </div>
    </div>
  );
}
