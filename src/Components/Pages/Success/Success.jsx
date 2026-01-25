import React from 'react';
import {Box, Container, Typography, IconButton} from '@mui/material';
import {styled} from '@mui/system';
import {useTheme} from '@mui/material/styles';
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import videoBg from '../../../assets/videobg.jpg';
import {useRef, useState} from 'react';
import Button from '@mui/material/Button';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import img1 from '../../../assets/service1.svg';
import img2 from '../../../assets/service2.svg';
import img3 from '../../../assets/service3.svg';
const Success = ()=>{

    const [showControl, setShowControl]= useState(false);

   
        const videoRef = useRef(null);

        const handlePlay = ()=>{
            // videoRef.current.play()
            window.open("http://youtube.cm", "_blank")
            
    }


    

    const theme = useTheme()

    const  contentData = [
        {
            id:1,
            img:img1,
            title:"We provide best services",
            desc:"Far far away, behind the word mountains, \n far from the countries Vokalia and \n Consonantia, there live the blind texts."
        },
        {
            id:2,
            img:img2,
            title:"We provide best services",
            desc:"Far far away, behind the word mountains, \n far from the countries Vokalia and \n Consonantia, there live the blind texts.",

        },
        {
            id:3,
            img:img3,
            title:"We provide best services",
            desc:"Far far away, behind the word mountains, \n far from the countries Vokalia and \n Consonantia, there live the blind texts."
        }
    ]


    const data = [`The road of \n success is \n always under \n construction`]
    
    const desc = [`A small river named Duden flows by their place and \n supplies it with the necessary regelialia. It is a \n paradisematic country, in which roasted parts of \n sentences fly into your mouth.`]
   
    const ServiceContentBox = styled(Box)(({theme})=>({
        display:"flex",
        flex:1,
        alignItems:"center",
        marginTop:theme.spacing(10),
        marginBottom:theme.spacing(4),
        [theme.breakpoints.down("sm")]:{
            display:"flex",
            flexDirection:"column",
            alignItems:"center",
            textAlign:"left",
            margin:theme.spacing(0,0,0,-13.4)
        }
        
        }))




    const CustomVideo = styled("video")(({theme})=>({
        width:"640",
        height:"480",
        filter:"brightness(0.4)",
        objectFit:"cover",
        [theme.breakpoints.down("sm")]:{
            width:"100",
            height:"120"
        }

    }))
   
    const ContentBox = styled(Box)(({theme})=>({
        display:"flex",
        flexWrap:"wrap",
        justfiyContent:"center",
        gap:theme.spacing(-2),
        margin:theme.spacing(0,6,0,15),
        [theme.breakpoints.down("sm")]:{
            margin:theme.spacing(0,6,0,8)
        }
    }))

    const ContentDataBox = styled(Box)(({theme})=>({
        margin:"0 auto",    
    }))

    const ContentImage = styled("img")(({theme})=>({
        width:"50px",
        position:"relative",
        right:"74px",
        top:"50px",
        [theme.breakpoints.down("sm")]:{
            right:"94px"
        }
    }))

    const LearnMoreButton = styled(Button)(({theme})=>({
        color:"#D01B1B",
        textTransform:"none",
        margin:theme.spacing(1,0,3,-1),
        "& .arrowIcon":{
            fill:"#D01B1B",
            fontSize:"14px",
            transition:"all 0.3s ease-in-out",
            padding:theme.spacing(0.3,0.3)
        },
        "&:hover .arrowIcon":{
            fill:"#fff",
            backgroundColor:"#D01B1B"
        }

    }))

    const CustomArrowForwardIcon = styled(ArrowForwardIcon)(({theme})=>({
        fill:"#D01B1B",
        fontSize:"14px",
        transition:"0.3s ease-in-out",
        padding:theme.spacing(0.3,0.3),
        position:"relative",
        left:"10px",
        bottom:"1px",
        "&:hover":{
            fill:"#fff",
            backgroundColor: "#D01B1B"
    

        }
    }))


    return(
        <Box sx={{padding:"40px", backgroundColor:"#fff"}}>
            <ServiceContentBox>
            <Box sx={{flex:1, mb:4,ml:12,
                       [theme.breakpoints.down("sm")]:{
                        margin:theme.spacing(0,4,0,18)
                       } }}>
                <Typography sx={{color:"#D01B1B", textTransform:"uppercase", fontSize:"15px", letterSpacing:2.5,fontWeight:600}}>we are committed</Typography>
            {
                data.map((item)=>(
                    <Typography sx={{fontSize:"40px", fontFamily:"sans-serif", whiteSpace:"pre-line", my:2, fontWeight:"700", color:"#313030", lineHeight:"1.2",letterSpacing:0.2,textTransform:"uppercase"}}>{item}</Typography>
                ))
            }
                        
                 
                
                <Typography sx={{whiteSpace:"pre-line", fontSize:"14px", color:"#313030", mt:3,mb:9,
                                    [theme.breakpoints.down("sm")]:{
                                        whiteSpace:"normal",
                                        width:"95vw"
                                    }

                                }}>{desc}</Typography>
                </Box>
                <Box sx={{mr:4}}>
                    <CustomVideo ref ={videoRef} style={{}} width="640" height="480" 
                    poster={videoBg}
                    controls={showControl}>
                        <source src="" type="video/mp4"/>
                       
                    </CustomVideo>
                    <IconButton onClick={handlePlay}
                    sx={{
                        position:"relative",
                        bottom:"245px",
                        right:"342px",
                        backgroundColor:"#fff",
                        padding:theme.spacing(1.5,1.5),
                        borderRadius:"24px",
                        color:"#D01B1B",
                        "&:hover":{
                            backgroundColor:"#fff"
                        },
                        
                        }}
                    >
                        <PlayArrowIcon/>
                    </IconButton>
                </Box>
            </ServiceContentBox>
                        <div style={{border:"0.1px solid #EDE9E8", width:"82vw", marginTop:"28px",margin:"0 auto"}}/>
            <ContentBox>
            {
                contentData.map((item,id)=>(
                   
                    <ContentDataBox key={id}>
                    <ContentImage src={item.img} alt={item.title} />
                    <Box>
                    <Typography sx={{color:"#313030", fontWeight:"600", fontFamily:"sans-serif", mb:1}}>{item.title}</Typography>
                    <Typography sx={{whiteSpace:"pre-line", color:"#666", fontSize:"14px",
                                    [theme.breakpoints.down("sm")]:{
                                        whiteSpace:"normal",
                                        width:"70vw",
                                        lineHeight:"1.6"
                                    }}}>{item.desc}</Typography>
                    <Box sx={{gap:theme.spacing(2)}}>
                    <LearnMoreButton>Learn more <CustomArrowForwardIcon className="arrowIcon"/></LearnMoreButton> 
                    </Box>
                    </Box>
                   
                    
                </ContentDataBox>
          
                ))
            }
            
            </ContentBox>
        </Box>
    )
    
}

export default Success;