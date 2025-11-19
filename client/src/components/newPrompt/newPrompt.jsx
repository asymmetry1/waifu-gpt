import { useState } from 'react';
import Upload from '../upload/Upload';
import './newPrompt.css'
import TextareaAutosize from 'react-textarea-autosize'
import { IKImage } from 'imagekitio-react';

const NewPrompt = ({ chatLog, setChatLog }) => {

    const [img,setImg] = useState({
        isLoading:false,
        error:"",
        dbData:{}
    })
    const [inputValue, setInputValue] = useState(''); // Add state for text input

    const handleSend = () => {
        if (inputValue.trim() === '' && !img.dbData.filePath) return; // Prevent empty messages with no image
    
        const newMessage = {
          text: inputValue,
          sender: "user",
          image: img.dbData.filePath || null // Include image path if uploaded
        };
    
        setChatLog([...chatLog, newMessage]); // Add new message to chatLog
        setInputValue(''); // Clear text input
    };

    const handleKeyPress = (event) => {
        if (event.key === 'Enter' && !event.shiftKey) { // Allow Shift+Enter for new lines
          event.preventDefault();
          handleSend();
        }
      };

    return (
        <div className='newPrompt'>
            {img.dbData?.filePath && (
            <IKImage
            urlEndpoint={import.meta.env.VITE_IMAGE_KIT_ENDPOINT}
            path={img.dbData?.filePath}
            width="100"
            />
             )}
            <form className='newForm'>
                <Upload setImg={setImg}/>
                <input id="file" type="file" multiple={false} hidden/>
                <TextareaAutosize
                    className="textarea"
                    style={{ boxSizing: 'border-box' }}
                    rows={1}
                    placeholder="insert text here"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyPress}
                 />
                <button onClick={handleSend}>
                    <ion-icon name="arrow-up-circle-outline"></ion-icon>
                </button>
            </form>
        </div>
    )
}

export default NewPrompt;