// src/App.jsx

import './App.css'
import Topnav from './components/top-nav/top-nav';
import Sidebar from './components/sidebar/sidebar';
import Textbox from './components/text-box/text-box';
import ChatContainer from './components/chat-container/chat-container';
import { Waifuimg, Bgimg } from './components/image-container/image-container';
import { assets } from './assets/assets';

function App() {

  const chatLog = [
    { text: "Hello!", sender: "user" },
    { text: "Hi there! How can I help you?", sender: "bot" },
    { text: "I need assistance with my account.", sender: "user" },
    { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.", sender: "bot" },
  ];

  return (
    <div>
      <Topnav />
      <Sidebar />
      <Waifuimg imageSrc={assets.waifu} altText="waifu" />
      <Bgimg imageSrc={assets.bg} altText="background" />
      <ChatContainer chatLog={chatLog} />
      <Textbox />
    </div>
  );
}

export default App

// ./components/chat-container/chat-container.jsx

import React from "react";
import Message from "./message";
import './chat-container.css';

function ChatContainer({ chatLog }) {
    return (
        <div className="chatBox">
            <div className="chatLog">
                {chatLog.map((message, index) => (
                    <Message key={index} sender={message.sender} text={message.text} />
                ))}
            </div>
        </div>
    );
}

export default ChatContainer;

// ./components/chat-container/message.jsx

import './chat-container.css';

function Message({ sender, text }) {
    return (
        <div className={`${sender}-message`}>
            <div className="chat-message">
                <div className={`${sender}-avatar`}/>
                <div className="message">{text}</div>
            </div>
        </div>
    );
}

export default Message;

// ./components/image-container/image-container.jsx
import React from "react";
import './image-container.css';

//Waifu Image
export function Waifuimg({ imageSrc, altText }) {
    return (
    <div className="imwaifu">
        <img id="waifu" src={imageSrc} alt={altText} />
    </div>
    );
}

//Background Image
export function Bgimg({ imageSrc, altText }) {
    return (
    <div>
        <img id="bg" src={imageSrc} alt={altText} />
    </div>
    );
}

// ./components/sidebar/sidebar.jsx
import React, { useState } from "react";
import './sidebar.css';

function Sidebar() {
    const [isOpen, setIsOPen] = useState(false);

    const toggleSlider = () => {
        setIsOPen(!isOpen);
    };

    return (
        <div className={`sidebar ${isOpen ? 'open' : ''}`}>
            <div className="sidebar-header">
                <button className="toggle-icon" onClick={toggleSlider} aria-label="Toggle sidebar">
                    <ion-icon name={isOpen ? "chevron-back-outline" : "chevron-forward-outline"}></ion-icon>
                </button>
                <h3>chat history</h3>
            </div>
            <ul>
                <li>haha</li>
                <li>haha</li>
                <li>haha</li>
            </ul>
        </div>
    );
}

export default Sidebar;

// ./components/text-box/text-box.jsx
import React from "react";
import TextareaAutosize from 'react-textarea-autosize';
import './text-box.css';

function Textbox() {
    return (
        <div className="textbox">
            <TextareaAutosize
                className="textarea"
                style={{ boxSizing: 'border-box' }}
                rows={1}
                placeholder="insert text here"
            />
        </div>
    );
}


export default Textbox;

// ./components/top-nav/top-nav.jsx
import React from "react";
import './top-nav.css'

function Topnav() {
    return (
        <nav className="Topnav">
            <div className="profile">
                <span className="profile-icon">
                <ion-icon name="person-circle"></ion-icon>
                </span>
            </div>
        </nav>
    );
}

export default Topnav;

// ./context/context.jsx (empty)
