import React, { useState } from "react";
import './sidebar.css';
import { Link, Outlet } from "react-router";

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
                <span className="title">Dashboard</span>
                <hr />
                <div className="options">
                    <Link to="/dashboard">Create a New Chat</Link>
                    <Link to="/">Explore</Link>
                    <Link to="/">Contact</Link>
                </div>
            </div>
            <hr />
            <span className="title1">Recent Chats</span>
            <div className="list">
                <Link to="/">Chat 1</Link>
                <Link to="/">Chat 1</Link>
                <Link to="/">Chat 1</Link>
                <Link to="/">Chat 1</Link>
                <Link to="/">Chat 1</Link>
                <Link to="/">Chat 1</Link>
                <Link to="/">Chat 1</Link>
                <Link to="/">Chat 1</Link>
                <Link to="/">Chat 1</Link>
                <Link to="/">Chat 1</Link>
                <Link to="/">Chat 1</Link>
                <Link to="/">Chat 1</Link>
            </div>
            <div className="kontol"><hr/></div>
        </div>
    );
}

export default Sidebar;
