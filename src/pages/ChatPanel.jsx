
    //TODO:
    //this is for testing purposes only
    //some placeholder will probably be in place to get a better visual picture
    //of how the chat display should be like

import { useAuth } from "../context/AuthContext";
import { useStomp } from "../context/StompContext";

export default function ChatPanel(){

    const { connected, sendMessage } = useStomp();
    const { user } = useAuth();

    const handleSend = () => {
        sendMessage("/app/chat", {
            from: user.username, 
            text: "Hello there from the front end!"
        });
    }

    return (
        <div>
            <button onClick={handleSend}>Send a test message!</button>
        </div>
    )

    





}