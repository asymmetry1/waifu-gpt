import React from "react";
import TextareaAutosize from 'react-textarea-autosize';
import './text-box.css';
import NewPrompt from "../newPrompt/newPrompt";

function Textbox() {
    return (
        <div className="textbox">
            <TextareaAutosize
                className="textarea"
                style={{ boxSizing: 'border-box' }}
                rows={1}
                placeholder="insert text here"
            />
            <NewPrompt/>
        </div>
    );
}


export default Textbox;