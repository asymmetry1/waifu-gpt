import React, { useEffect } from "react";
import './top-nav.css'
import { Outlet } from "react-router";
import { ClerkProvider, useAuth } from "@clerk/clerk-react";
import { SignedIn, UserButton } from '@clerk/clerk-react'
import { useNavigate } from "react-router";

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if (!PUBLISHABLE_KEY) {
  throw new Error('Add your Clerk Publishable Key to the .env.local file')
}

function Topnav() {

    return (
        <ClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOutUrl="/">
            <nav className="Topnav">
                <div className="outlet-container">
                    <Outlet />
                </div>
                <div className="profile">
                    <span className="profile-icon">
                    <SignedIn>
                        <UserButton />
                    </SignedIn>
                    </span>
                </div>
            </nav>
        </ClerkProvider>
    );
}

export default Topnav;
