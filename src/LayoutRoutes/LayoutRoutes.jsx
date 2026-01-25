import React from 'react';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Header from '../Components/Header/Header';
import Home from  "../Components/Pages/Home/Home";
import Footer from '../Components/Footer/Footer';
import Services from '../Components/Pages/Services/Services';
import Projects from '../Components/Pages/Projects/Projects';
import About from '../Components/Pages/About/About';
import Team from '../Components/Pages/Team/Team';
import Contact from '../Components/Pages/Contact/Contact';
function LayoutRoutes (){
    return(
        <>
            <Router>
            <Header/>
                <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/architect-react-web" element={<Home/>} />
                <Route path="/services" element={<Services/>}/>
                <Route path="/projects" element={<Projects/>}/>
                <Route path="/about" element={<About/>}/>
                <Route path="/contact" element={<Contact/>} />
                </Routes>
                <Footer/>
            </Router>

        </>
    )
}

export default LayoutRoutes;