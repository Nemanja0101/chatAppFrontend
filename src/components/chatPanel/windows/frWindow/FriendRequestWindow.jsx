import { useState, useEffect, useRef } from "react";
import style from "./frWindow.module.css";
import { useInfo } from "../../../../context/InfoContext";

const baseUrl = import.meta.env.VITE_APP_URL;

export default function FriendRequestsWindow({ isToggled, toggleWindow }) {
  // TODO: come back here and fix pagination ?
  const [pageAndSize, setPageAndSize] = useState([0, 2]);
  const [receivedRequests, setReceivedRequests] = useState([]);
  const [sentRequests, setSentRequests] = useState([]);
  const [activeTab, setActiveTab] = useState("RECEIVED");

  const { showInfo } = useInfo();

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

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `Error: ${response.status}`);
      }

      showInfo({ type: "confirmation", message: data.message });
    } catch (error) {
      showInfo({ type: "error", message: error.message });
    } finally {
      getReceivedRequests();
    }
  }
  async function rejectReq(otherUser) {
    const url = `${baseUrl}/api/v1/friends/handleFriendReq`;

    try {
      const response = await fetch(url, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ otherUser, status: "REJECTED" }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || `Error: ${response.status}`);
      }

      showInfo({ type: "confirmation", message: data.message });
    } catch (err) {
      showInfo({ type: "error", message: err.message });
    } finally {
      getReceivedRequests();
    }
  }

  async function cancelReq(otherUser) {
    const url = `${baseUrl}/api/v1/friends/handleFriendReq`;

    try {
      const response = await fetch(url, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ otherUser, status: "CANCELLED" }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || `Error: ${response.status}`);
      }

      showInfo({ type: "confirmation", message: data.message });
    } catch (err) {
      showInfo({ type: "error", message: err.message });
    } finally {
      getSentRequests();
    }
  }

  async function getReceivedRequests() {
    const url = `${baseUrl}/api/v1/friends/fetchFriendRequests?page=${pageAndSize[0]}&size=${pageAndSize[1]}&mode=RECEIVED`;

    try {
      const response = await fetch(url, {
        method: "GET",
        credentials: "include",
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || `Error: ${response.status}`);
      }

      if (Array.isArray(data.content)) {
        setReceivedRequests((prev) =>
          pageAndSize[0] === 0 ? data.content : [...prev, ...data.content],
        );
      } else {
        setReceivedRequests([]);
        console.error("Wrong data format received from the server");
      }
    } catch (err) {
      console.error(err);
      setReceivedRequests([]);
    }
  }

  async function getSentRequests() {
    const url = `${baseUrl}/api/v1/friends/fetchFriendRequests?page=${pageAndSize[0]}&size=${pageAndSize[1]}&mode=SENT`;

    try {
      const response = await fetch(url, {
        method: "GET",
        credentials: "include",
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || `Error: ${response.status}`);
      }

      if (Array.isArray(data.content)) {
        setSentRequests((prev) =>
          pageAndSize[0] === 0 ? data.content : [...prev, ...data.content],
        );
      } else {
        setSentRequests([]);
        console.error("Wrong data format received from the server");
      }
    } catch (err) {
      console.error(err);
      setSentRequests([]);
    }
  }
  return (
    <div className={style.overlay}>
      <div className={style.requestsBox}>
        <div className={style.tabWrap}>
          <button
            className={`${style.tabBtn} ${activeTab === "RECEIVED" ? style.tabBtnActive : ""}`}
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
            className={`${style.tabBtn} ${activeTab === "SENT" ? style.tabBtnActive : ""}`}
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
                  <p>{req.requestSender}</p>
                  <div className={style.btnWrap}>
                    <button
                      className={style.acceptBtn}
                      onClick={() => acceptReq(req.requestSender)}
                    >
                      Accept
                    </button>
                    <button
                      className={style.rejectBtn}
                      onClick={() => rejectReq(req.requestSender)}
                    >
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
