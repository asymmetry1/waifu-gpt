import React, { useEffect, useRef } from "react";
import Message from "./message";
import './chat-container.css';

function ChatContainer({ chatLog }) {

    const endRef = useRef(null);
    useEffect(() => (
        endRef.current.scrollIntoView({behaviour:"smooth"})
    ),[chatLog]);

    return (
        <div className="chatBox">
            <div className="chatLog">
                {chatLog.map((message, index) => (
                    <Message key={index} sender={message.sender} text={message.text} />
                ))}
            </div>
            <div ref={endRef}/>
        </div>
    );
}

export default ChatContainer;