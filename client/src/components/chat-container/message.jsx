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