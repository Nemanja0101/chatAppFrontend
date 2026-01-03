import { useState, useEffect, useRef } from "react";

const baseUrl = import.meta.env.VITE_APP_URL;

export default function FriendRequestsWindow({ isToggled, toggleWindow }) {
  const [pageAndSize, setPageAndSize] = useState([0, 2]);
  const [receivedRequests, setReceivedRequests] = useState([]);
  const [sentRequests, setSentRequests] = useState([]);
  const [activeTab, setActiveTab] = useState("RECEIVED");

  const firstBtnRef = useRef(null);

  useEffect(() => {
    firstBtnRef.current?.focus();
  }, []);

  async function acceptReq(otherUser) {
    const url = `${baseUrl}/api/v1/friends/handleFriendReq`;

    try {
      let response = await fetch(url, {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          otherUser: otherUser,
          status: "ACCEPTED",
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => {});
        throw new Error(errData.message || `Error: ${response.status}`);
      }

      const data = await response.json();
      alert(data.message);
    } catch (error) {
      console.error(error);
    } finally {
      getReceivedRequests();
    }
  }

  async function rejectReq(otherUser) {
    const url = `${baseUrl}/api/v1/friends/handleFriendReq`;

    try {
      let response = await fetch(url, {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          otherUser: otherUser,
          status: "REJECTED",
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => {});
        throw new Error(errData.message || `Error: ${response.status}`);
      }

      let data = await response.json();
      alert(data);
    } catch (error) {
      console.error(error);
    } finally {
      getReceivedRequests();
    }
  }

  async function cancelReq(otherUser) {
    const url = `${baseUrl}/api/v1/friends/handleFriendReq`;

    try {
      let response = await fetch(url, {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          otherUser: otherUser,
          status: "CANCELLED",
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => {});
        throw new Error(errData.message || `Error: ${response.status}`);
      }

      let data = await response.json();
      alert(data);
    } catch (error) {
      console.error(error);
    } finally {
      getReceivedRequests();
    }
  }

  async function getReceivedRequests() {
    const url = `${baseUrl}/api/v1/friends/fetchFriendRequests?page=${pageAndSize[0]}&size=${pageAndSize[1]}&mode=RECEIVED`;

    try {
      let response = await fetch(
        `${baseUrl}/api/v1/friends/fetchFriendRequests?page=${pageAndSize[0]}&size=${pageAndSize[1]}&mode=RECEIVED`,
        {
          method: "GET",
          credentials: "include",
        }
      );
      if (!response.ok) {
        const errData = await response.json().catch(() => {});
        throw new Error(errData.message || `Error: ${response.status}`);
      }

      let data = await response.json();

      if (Array.isArray(data.content)) {
        setReceivedRequests((prev) =>
          pageAndSize[0] === 0 ? data.content : [...prev, ...data.content]
        );
      } else {
        setReceivedRequests([]);
        console.error("Wrong data format received from the server");
      }
    } catch (error) {
      console.error(error);
      setReceivedRequests([]);
    }
  }

  async function getSentRequests() {
    const url = `${baseUrl}/api/v1/friends/fetchFriendRequests?page=${pageAndSize[0]}&size=${pageAndSize[1]}&mode=SENT`;

    try {
      let response = await fetch(url, {
        method: "GET",
        credentials: "include",
      });
      if (!response.ok) {
        const errData = await response.json().catch(() => {});
        throw new Error(errData.message || `Error: ${response.status}`);
      }

      let data = response.json();

      if (Array.isArray(data.content)) {
        setSentRequests((prev) =>
          pageAndSize[0] === 0 ? data.content : [...prev, ...data.content]
        );
      } else {
        setSentRequests([]);
        console.error("Wrong data format received from the server");
      }
    } catch (error) {
      console.error(error);
      setSentRequests([]);
    }
  }
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-bgTo flex flex-col items-center justify-center p-4 h-[50%] md:h-[70%] sm:h-[85%] sm:p-7 w-[50%] gap-4 rounded-md">
        <div className="flex gap-2 w-[90%] justify-center px-20">
          <button
            className="outline-white outline-1 p-2 pt-1 text-xl rounded-4xl text-center font-bold
                                hover:bg-white hover:text-bgPrimary hover:cursor-pointer flex-1
                                focus:outline-2 focus:outline-black focus:bg-white focus:text-bgPrimary"
            onFocus={getReceivedRequests}
            onClick={() => {
              setActiveTab("RECEIVED");
              getSentRequests();
            }}
            ref={firstBtnRef}
          >
            Received requests
          </button>
          <button
            className="outline-white outline-1 p-2 pt-1 text-xl rounded-4xl text-center font-bold
                                hover:bg-white hover:text-bgPrimary hover:cursor-pointer flex-1
                                focus:outline-2 focus:outline-black focus:bg-white focus:text-bgPrimary"
            onClick={() => {
              setActiveTab("SENT");
              getSentRequests();
            }}
          >
            Sent requests
          </button>
        </div>

        <div className="w-[80%] h-[70%] outline-white outline-1 overflow-scroll rounded-md p-3">
          {activeTab === "RECEIVED" ? (
            receivedRequests.length === 0 ? (
              <p>You have no friend requests</p>
            ) : (
              receivedRequests.map((req) => (
                <div
                  key={req.requestSender}
                  className="flex justify-between p-2 hover:bg-hoverLightBLue"
                >
                  <p className="text-2xl">{req.requestSender}</p>
                  <div className="flex gap-5">
                    <button onClick={() => acceptReq(req.requestSender)}>
                      Accept
                    </button>
                    <button onClick={() => rejectReq(req.requestSender)}>
                      Reject
                    </button>
                  </div>
                </div>
              ))
            )
          ) : sentRequests.length === 0 ? (
            <p>You have not sent any friend requests</p>
          ) : (
            sentRequests.map((req) => (
              <div
                key={req.requestReceiver}
                className="flex justify-between p-2 hover:bg-hoverLightBLue"
              >
                <p className="text-2xl">{req.requestReceiver}</p>
                <button onClick={() => cancelReq(req.requestReceiver)}>
                  Cancel
                </button>
              </div>
            ))
          )}
        </div>

        <button
          onClick={() => toggleWindow(!isToggled)}
          className="outline-white outline-1 p-2 pt-1 text-xl rounded-xl text-center font-bold
                                hover:bg-white hover:text-bgPrimary hover:cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
}
