//import logo from './logo.svg';
import './App.css';
import './style.css';
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

 import { Routes,Route} from 'react-router-dom';

import Home  from './home.js';
import Product from './product.js';
import About from './about.js';
import Contact from './contact.js';
import FAQ from './faq.js';
import V60 from './v60.js';
import Y400 from './y400';

import img1 from '././image/logo1.png';


function App() {
  return (
    <>
   <nav class="bg-alert navbar navbar-expand-lg">
        <div class="container-fluid">
            <img src={img1} class="rounded-circle" height="80px" width="120px" alt=" "/>&nbsp;<div class="text-primary fw-bolder font-serif">Android Mobiles</div>
            <button type="button" class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nav">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div id="nav" class="collapse navbar-collapse">
            <ul class="navbar-nav ms-auto">
                <li className="nav-item">
                  <a href="/home" className="nav-link text-primary fs-5 fw-bolder">Home</a>
                </li>

                <li className="nav-item">
                  <a href="/product" className="nav-link text-primary fs-5 fw-bolder">Product</a>
                </li>

                <li className="nav-item">
                  <a href="/about" className="nav-link text-primary fs-5 fw-bolder">About</a>
                </li>

                <li className="nav-item">
                  <a href="/contact" className="nav-link text-primary fs-5 fw-bolder">Contact</a>
                </li>

                <li className="nav-item">
                  <a href="/faq" className="nav-link text-primary fs-5 fw-bolder">FAQ</a>
                </li>
            </ul>
            
            </div>
        </div>
    </nav>


    <Routes>
      <Route path='/home' element={<Home/>}></Route>
      <Route path='/product' element={<Product/>}></Route>
      <Route path='/about' element={<About/>}></Route>
      <Route path='/contact' element={<Contact/>}></Route>
      <Route path='/v60' element={<V60/>}></Route>
      <Route path='/y400' element={<Y400/>}></Route>
      <Route path='/faq' element={<FAQ/>}></Route>
    </Routes>


    <div class="mt-5">
        <div class=" bg-dark text-white text-center fw-bold py-3">© 2026 vivo Mobile India Pvt Ltd. All rights reserved.</div>
        <div class="bg-dark ">..</div>
    </div>



   
    </>
  );
}

export default App;
