import { useState, useEffect, useRef } from "react";
import style from "./frWindow.module.css";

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

      let data = await response.json();

      console.log(data);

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
    <div className={style.overlay}>
      <div className={style.requestsBox}>
        <div className={style.tabWrap}>
          <button
            className={style.tabBtn}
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
            className={style.tabBtn}
            onClick={() => {
              setActiveTab("SENT");
              getSentRequests();
            }}
          >
            Sent requests
          </button>
        </div>

        <div className={style.requestsWrap}>
          {activeTab === "RECEIVED" ? (
            receivedRequests.length === 0 ? (
              <p className={style.subheading}>You have no friend requests</p>
            ) : (
              receivedRequests.map((req) => (
                <div key={req.requestSender} className={style.singleRequest}>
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
            <p className={style.subheading}>
              You have not sent any friend requests
            </p>
          ) : (
            sentRequests.map((req) => (
              <div key={req.requestReceiver} className={style.singleRequest}>
                <p className={style.name}>{req.requestReceiver}</p>
                <button
                  className={style.cancelBtn}
                  onClick={() => cancelReq(req.requestReceiver)}
                >
                  Cancel
                </button>
              </div>
            ))
          )}
        </div>

        <button
          onClick={() => toggleWindow(!isToggled)}
          className={style.closeBtn}
        >
          Close
        </button>
      </div>
    </div>
  );
}
