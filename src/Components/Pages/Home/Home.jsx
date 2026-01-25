import React from 'react';
import Welcome from '../Welcome/Welcome';
import Service from '../Service/Service';
import Project from '../Project/Project';
import Testimonial from '../Testimonial/Testimonial';
import Success from '../Success/Success';
function Home(){
    return(

        <>
        <Welcome/>
        <Service/>
        <Project/>
        <Testimonial/>
        <Success/>
        </>
    )
}


export default Home