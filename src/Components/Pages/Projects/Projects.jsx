import React from 'react';
import {Box, Container, Typography} from '@mui/material';
import {styled} from '@mui/system';
import projectImg from '../../../assets/projectwel1.png';
import Work from '../Work/Work';
import {useTheme} from '@mui/material/styles';
import Testimonial from '../Testimonial/Testimonial';
const Projects = ()=>{

    const theme = useTheme()
    const sub_content =[
        `Our Projects \n since 1995`
    ]
    const data = [
        `Far far away, behind the word mountains, far from the countries \n Vokalia and Consonantia, there live the blind texts. Separated they live \n in Bookmarksgrove right at the coast of the Semantics, a large \n language ocean.`
    ]

    const ProjectBox = styled(Box)(({theme})=>({
        display:"flex",
        justifyContent:"space-between",
        alignItems:"center",
        borderTop:"1.5px solid transparent",
        borderColor:"#D7D6D6",
        [theme.breakpoints.down("sm")]:{
            display:"flex",
            flexDirection:"column",
            
        }
    }))

    const ProjectImage = styled("img")(({theme})=>({
        [theme.breakpoints.down("sm")]:{
            height:"50vh"
        }
    }))

    

    return(
        <>
        <Box sx={{position:"relative", top:"35px",
                   }}>
            <ProjectBox>
                <Box sx={{
                    // flex:1, mb:"", ml:14,
                        margin:theme.spacing(0,4,2,16.4),
                        [theme.breakpoints.down("sm")]:{
                            ml:1,
                            mt:4,
                            order:2
                            
                        }}}>
                    <Typography sx={{color:"#D01B1B", textTransform:"uppercase", my:2,fontSize:"16px", fontFamily:"sans-serif", letterSpacing:"1.5px", ml:0.4,fontWeight:600}}>projects</Typography>
                    <Typography sx={{whiteSpace:"pre-line", textTransform:"uppercase", fontSize:"42px", fontWeight:600, fontFamily:"sans-serif", color:"#313030", mb:"", lineHeight:"1.2",
                                        [theme.breakpoints.down("sm")]:{
                                            fontSize:"40px"   
                                        }
                                        }}>{sub_content}</Typography>
                    <Typography sx={{whiteSpace:"pre-line", fontSize:"14px",mt:2, color:"#808080", mb:22,
                                    [theme.breakpoints.down("sm")]:{
                                        whiteSpace:"normal", lineHeight:"1.6",
                                        mb:8
                                    }}}>{data}</Typography>
                </Box>
                <Box sx={{
                    [theme.breakpoints.down("sm")]:{
                        order:1
                    }
                }}>
                    <ProjectImage src={projectImg} alt="projectImage" />
                </Box>
            </ProjectBox>
        </Box>

        <Work/>
                <Box sx={{mt:15}}>
        <Testimonial/></Box>
        </>
    )
}




export default Projects