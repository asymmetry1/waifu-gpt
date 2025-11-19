import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router";
import './index.css'
import Homepage from './routes/homepage/homepage'
import DashboardPage from './routes/dashboardPage/dashboardPage';
import ChatPage from './routes/chatPage/chatPage';
import Topnav from './components/top-nav/top-nav';
import SignInPage from './routes/signInPage/signInPage';
import SignUpPage from './routes/signUpPage/signUpPage';
import LoginLayout from './components/loginLayout/loginLayout';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route element={<Topnav />}>
      <Route path="/" element={<Homepage />} />
      <Route path="/sign-in" element={<SignInPage />} />
      <Route path="/sign-up" element={<SignUpPage />} />
        <Route element={<LoginLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/dashboard/chats/:id" element={<ChatPage />} />
        </Route>
      </Route>
    </Routes>
  </BrowserRouter>
);
