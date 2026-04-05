import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
// Fix: Correct path to the pages folder and lowercase filename
import Login from "./pages/login"; 
// Note: Ensure you have a 'home.jsx' in your pages folder too
import Home from "./pages/home"; 


function  App(){
 return (
    <Login />
  );
}
 export default App;