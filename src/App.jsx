import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import { Tooltip } from 'react-tooltip'

import './App.css'
import Home from './pages/Home';
import About from './pages/About';
import Page404 from './pages/Page404';
import Header from './components/Header';
import Shop from './pages/Shop';
import Form1 from './pages/Form1';
import Form2 from './pages/Form2';
import Icons from './pages/Icons';
import VOD from './pages/VOD' 
import MovieInfo from './pages/MovieInfo' 
import 'react-tooltip/dist/react-tooltip.css';


function App() {
  return (
    <BrowserRouter>
      {/* בשביל להציג TOOLTIP */}
      <Tooltip id="my-tooltip" />
      {/* דואג להצגת הודעות פופ אפ טוסט */}
      <ToastContainer theme="colored" />
      {/* header */}
      <Header />
      <Routes>
        <Route path="/vod" element={<VOD />} /> 
        <Route path="/movieinfo/:id" element={<MovieInfo />} /> 
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/form1" element={<Form1 />} />
        <Route path="/form2" element={<Form2 />} />
        <Route path="/icons" element={<Icons />} />
        <Route path="*" element={<Page404 />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App