import { useAuth } from "@clerk/clerk-react";
import { Outlet, useNavigate } from "react-router";
import { useEffect } from "react";

const LoginLayout = () => {
    const  {userId, isLoaded} = useAuth()

    const navigate = useNavigate() 

    useEffect(() => {
        if(isLoaded && !userId){
            navigate("/sign-in");
        }
    },[isLoaded, userId, navigate]);

    //loading component

    return (
        <div className="loginLayout">
            <Outlet />
        </div>
    );
};

export default LoginLayout;