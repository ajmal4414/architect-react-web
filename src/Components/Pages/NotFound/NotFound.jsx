import React from 'react';
import {Box, Container, Typography} from '@mui/material';
import {styled} from '@mui/system';


const NotFound = ()=>{

    const AboutContentBox = styled(Box)(({theme})=>({
        width:"100%",
        [theme.breakpoints.down("sm")]:{
         
        }
    }))

    return(
        <Box sx={{backgroundColor:"#fff",
                    padding:"100px"}}>
            <Box>
                <Box>
                    <Typography  variant="h1" sx={{color:"#313030", fontSize:"42px", textAlign:"center", fontWeight:600, fontFamily:"sans-serif", my:2}}>404 Page Not Found</Typography>
                    
                   
                </Box>
                <AboutContentBox><Typography variant="body2" sx={{color:"#313030", fontSize:"18px", textAlign:"center", my:4, fontFamily:"sans-serif"}}>This is not the web page you are looking for.</Typography></AboutContentBox>
            </Box>
        </Box>
    )
}


export default NotFound