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