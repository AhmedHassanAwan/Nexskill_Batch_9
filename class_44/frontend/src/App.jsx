


import React from 'react'
import Register from './pages/Register.jsx'
import {Routes, Route } from "react-router";
import { Toaster } from 'react-hot-toast';
import Login from './pages/Login.jsx';
import Profile from './pages/Profile.jsx';


function App() {
  return (
    <>

<Toaster />

      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />


      </Routes>

    </>
  )
}

export default App
