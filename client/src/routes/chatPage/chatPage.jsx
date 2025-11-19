import './chatPage.css'
import Sidebar from '../../components/sidebar/sidebar';
import ChatContainer from '../../components/chat-container/chat-container';
import { Waifuimg, Bgimg } from '../../components/image-container/image-container';
import { assets } from '../../assets/assets';
import { useState } from 'react';
import NewPrompt from '../../components/newPrompt/newPrompt';

const ChatPage = () => {
  
  const [chatLog, setChatLog] = useState ([
    { text: "Hello!", sender: "user" },
    { text: "Hi there! How can I help you?", sender: "bot" },
    { text: "I need assistance with my account.", sender: "user" },
    { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.", sender: "bot" },
    { text: "I need assistance with my account.", sender: "user" },
    { text: "Test.", sender: "bot" },
  ]);

  return (
    <div>
      <Sidebar />
      <Waifuimg imageSrc={assets.waifu} altText="waifu" />
      <Bgimg imageSrc={assets.bg} altText="background" />
      <ChatContainer chatLog={chatLog} />
      <NewPrompt chatLog={chatLog} setChatLog={setChatLog}/>
  </div>
  );
}

export default ChatPage;