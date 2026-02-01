import { useState, useEffect } from "react";
import style from "./fsWindow.module.css";
import { useInfo } from "../../../../context/InfoContext";

const baseUrl = import.meta.env.VITE_APP_URL;

export default function FriendSearchWindow({ isToggled, toggleWindow }) {
  const [friendName, setFriendName] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [pageAndSize, setPageAndSize] = useState([0, 2]);
  const [moreAvaliable, setMoreAvaliable] = useState(false);

  const [isLoading, setIsLoading] = useState(false);

  const { showInfo } = useInfo();

  function handleFriendNameChange(e) {
    setFriendName(e.target.value);
    setPageAndSize([0, 2]);
  }

  function loadMorePages() {
    setPageAndSize((prev) => [prev[0] + 1, prev[1]]);
  }

  async function addFriend(friendName) {
    try {
      const response = await fetch(`${baseUrl}/api/v1/friends/addFriend`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ friendName }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || `Error: ${response.status}`);
      }

      // success
      showInfo({ type: "confirmation", message: data.message });
    } catch (err) {
      showInfo({ type: "error", message: err.message });
    }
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
    if (!friendName.trim()) {
      setSearchResults([]);
      setMoreAvaliable(false);
      return;
    }

    const controller = new AbortController();

    const fetchData = async () => {
      setIsLoading(true);
      try {
        const url = `${baseUrl}/api/v1/user/allUsersContaining?partialUsername=${friendName}&page=${pageAndSize[0]}&size=${pageAndSize[1]}`;
        const response = await fetch(url, {
          method: "GET",
          credentials: "include",
          signal: controller.signal,
        });

        if (!response.ok) {
          const errData = await response.json().catch(() => {});
          throw new Error(errData.message || `Error: ${response.status}`);
        }

        const data = await response.json();

        if (Array.isArray(data.content)) {
          setSearchResults((prevResults) =>
            pageAndSize[0] === 0
              ? data.content
              : [...prevResults, ...data.content],
          );
          setMoreAvaliable(!data.last);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Fetch error: ", error);
        }
      } finally {
        setIsLoading(false);
      }
    };

    const timerId = setTimeout(() => {
      fetchData();
    }, 500);

    return () => {
      clearTimeout(timerId);
      controller.abort();
    };
  }, [friendName, pageAndSize]);

  return (
    <div className={style.overlay}>
      <section
        aria-label="Panel for adding friends"
        className={style.friendBox}
      >
        <h1 className={style.heading}>Add a friend</h1>
        <input
          type="text"
          placeholder="Search for a friend"
          className={style.input}
          onChange={handleFriendNameChange}
        />

        <section
          aria-label="Search results for a friend search"
          className={`${style.searchResults} ${isLoading ? style.loading : ""}`}
        >
          {/* if we have no results but ARE loading them */}
          {searchResults.length === 0 && isLoading && <p>Searching...</p>}

          {/* if we have NO results but ARE DONE loading them */}
          {searchResults.length === 0 && !isLoading && friendName && (
            <p>No users found.</p>
          )}

          {searchResults.map((user) => {
            return (
              <div
                aria-label="Single result of a search"
                key={user.username}
                className={style.singleResult}
              >
                <p className={style.name}>{user.username}</p>
                <button
                  className={style.addBtn}
                  onClick={() => addFriend(user.username)}
                >
                  +
                </button>
              </div>
            );
          })}
        </section>

        {moreAvaliable && <button onClick={loadMorePages}>Load more..</button>}

        <button
          className={style.closeBtn}
          onClick={() => toggleWindow(!isToggled)}
        >
          Close
        </button>
      </section>
    </div>
  );
}
