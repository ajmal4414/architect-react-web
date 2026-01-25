import React from 'react';
import {Box, Container, Typography} from '@mui/material';
import {styled} from '@mui/system';
import img1 from '../../../assets/project1.jpg';
import img2 from '../../../assets/project2.jpg';
import img3 from '../../../assets/project3.jpg';
import img4 from '../../../assets/project4.jpg';
import img5 from '../../../assets/project5.jpg';
import img6 from '../../../assets/project6.jpg';
import Grid from '@mui/material/Grid';
import {useTheme} from '@mui/material/styles';
import Button from '@mui/material/Button';
const Project = ()=>{

    const theme = useTheme()

    const ProjectCardBox = styled(Box)(({theme})=>({
        display:"flex",
        justifyContent:"center",
        flexWrap:"wrap",
        // columnGap:theme.spacing(1),
        // rowGap:theme.spacing(-1),
        gap:theme.spacing(-1),
        margin:theme.spacing(0,0,0,11),
        // margin:theme.spacing(6,0,0,0),
        [theme.breakpoints.down("sm")]:{
            display:"flex",
            alignItems:"center",
            flexDirection:"column",
            width:"100%",
            // margin:theme.spacing(0,2,0,-4)
            margin:theme.spacing(2,0,2,-3.5)
        }
        
        
        
      
  
        
    }))

    const ProjectImage = styled("img")(({theme})=>({
        width:"22rem",
        height:"auto",
        borderRadius:"7px",
        transition:"filter 0.3s ease, transform 0.4s ease",
        '&:hover':{
            // transform:"scale (1.06)",
            // transition:"0.3s ease",
            // boxShadow:"0px 0px 2px 2px rgba(0,0,0,0.2)"
        },
        [theme.breakpoints.down("sm")]:{
            width:"90vw"
        }
    }))
    
    const ProjectContentBox = styled(Box)(({theme})=>({
        position:"relative",
        cursor:"pointer",
        overflow:"hidden",
        marginLeft:theme.spacing(),
       
        "&:hover":{
            transform:"scale(1.05)",
            // boxShadow:"2px 2px 2px 2px rgba(0,0,0,0.2)"
        },
        "&:hover img":{
            filter:"brightness(38%)",
        },
        "&:hover .project-title":{
            opacity:1
        }
    }))

    const ServiceButton = styled(Button)(({theme})=>({
        backgroundColor:"#D01B1B",
        color:"#fff",
        border:"1px solid transparent",
        borderRadius:"1px",
        marginTop:theme.spacing(6),
        padding:theme.spacing(1.5,3),
        textTransform:"none",
        fontSize:"16px",
        transition:"0.3s ease",
        "&:hover":{
            backgroundColor:"#fff",
            color:"#D01B1B"
        }
    }))

    const data = [
        {
            id:1,
            img:img1,
            title:"project one",
            desc:"Construction"
        },
        {
            id:2,
            img:img2,
            title:"project two",
            desc:"Construction"
        },
        {
            id:3,
            img:img3,
            title:"project one",
            desc:"Construction"
        },
        {
            id:4,
            img:img4,
            title:"project two",
            desc:"Construction"
        },
        {
            id:5,
            img:img5,
            title:"project one",
            desc:"Construction"
        },
        {
            id:6,
            img:img6,
            title:"project two",
            desc:"Construction"
        }
    ]


    return(
        <Box sx={{backgroundColor:"#fff", padding:"40px"}}>
        <Box sx={{pt:8}}>
        <Typography sx={{color:"#D01B1B", fontWeight:600, fontFamily:"sans-serif", fontSize:"16px",  textTransform:"uppercase", textAlign:"center", mt:2, letterSpacing:"1.5px"}}>projects</Typography>
        <Typography sx={{color:"#313030", fontSize:"42px", fontWeight:600, textAlign:"center", textTransform:"uppercase",mt:1,
                        [theme.breakpoints.down("sm")]:{
                            lineHeight:"1.2",
                            mt:3
                        }}}>recent projects</Typography>
        </Box>
       
       
             <ProjectCardBox>
             <Grid container spacing={-0.1}  justfyContent="center" mt={6}>
        {data.map((item,id)=>(
            <Grid key={id}>
            <ProjectContentBox >
                <Box>
                    <ProjectImage src={item.img} alt={item.title}/>
                </Box>
                <Typography className="project-title" sx={{display:"",color:"#fff",textTransform:"capitalize",fontSize:"18px", fontWeight:"600",position:"absolute",top:"",bottom:"50%",left:"50%",
                                        transform:"translate(-50%, -50%)",
                                        opacity:0,
                                        transition:"opacity 0.3s ease",

                                }}>{item.title}</Typography>
                <Typography className="project-title" sx={{color:"#808080", textTransform:"capitalize", fontSize:"14px", position:"absolute", bottom:"42%", left:"50%",
                                transform:"translate(-50% , -50%)",
                                opacity:0,
                                transition:"opacity 0.3s ease"}}>{item.desc}</Typography>
            </ProjectContentBox>
            </Grid>
                ))}

              </Grid>
              <ServiceButton>See all portfolio</ServiceButton>
            </ProjectCardBox>
         
        
        </Box>
    )
}

export default Project;