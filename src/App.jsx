import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
// Fix: Correct path to the pages folder and lowercase filename
import Login from "./pages/login"; 
// Note: Ensure you have a 'home.jsx' in your pages folder too
import Home from "./pages/home"; 

function App() {
  return (

<div className='W=full h- bg-fuchsia-200'>
<div></div>



</div>

    



























  
   /* <BrowserRouter>
      <div className="w-full min-h-screen bg-amber-600"> 
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </BrowserRouter> */
  );
}

export default App;