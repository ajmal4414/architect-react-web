import React from 'react';
import {Box, Container, Typography} from '@mui/material';
import {styled} from '@mui/system';
import img1 from '../../../assets/welcome.png';
import Button from '@mui/material/Button';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import {useTheme} from '@mui/material/styles';
const Welcome = ()=>{

    const theme = useTheme()

    const WelcomeBox = styled(Box)(({theme})=>({
        display:"flex",
        justifyContent:"space-around",
        margin:theme.spacing(8,0,0,0),
        border:"2.3px solid transparent",
        borderColor:"#D7D6D6",
        [theme.breakpoints.down("sm")]:{
            display:"flex",
            alignItems:"center",
            flexDirection:"column",
            
        }

    }))

    const WelcomeImage = styled("img")(({theme})=>({
        width:"51vw",   
        margin:theme.spacing(0,0,0,-9),
        [theme.breakpoints.down("sm")]:{
            width:"100%",
            margin:theme.spacing(0,0,0,-0.1)
        }
    }))

    const WelcomeContentBox = styled(Box)(({theme})=>({
        marginLeft:theme.spacing(0,0,0,-9),
        [theme.breakpoints.down("sm")]:{
            margin:theme.spacing(4,0)
        }
    }))

    const WelcomeButton = styled(Button)(({theme})=>({
        backgroundColor:"#D01B1B",
        color:"#fff",
        borderColor:"1px solid transparent",
        borderRadius:"1px",
        padding:theme.spacing(1.5,2),
        textTransform:"capitalize",
        fontSize:"14px",
        "&:hover":{
            backgroundColor:"#fff",
            color:"#D01B1B",
            transition:"all 0.3s linear"
        },
        [theme.breakpoints.down("sm")]:{
            margin:theme.spacing(0,2,0,1),
            // margin:theme.spacing(0,1,0,-2),
            // padding:theme.spacing(1.8,2.8),
            fontSize:"15px"
            
        }
    }))

    const CustomPlayArrowIcon = styled(PlayArrowIcon)(({theme})=>({
        color:"#D01B1B",
        backgoundColor:"none",
        position:"relative",
        top:"5px",
        fontSize:"22px",
        [theme.breakpoints.down("sm")]:{
            position:"relative",
            top:"8px"
        }
    }))

    const CustomWatchWelcomeButton = styled(Button)(({theme})=>({
        color:"#D01B1B",
        backgroundColor:"none",
        textTransform:"capitalize",
        fontSize:"14px"
    }))
    const sub_content = [`we are \n constructed`]

    const data =[`Far far away, behind the word mountains, far from the countries \n Vokalia and Consonantia, there live the blind texts. Separated they live \n in Bookmarksgrove right at the coast of the Semantics, a large\n language ocean.`]

    return(
        <Box sx={{width:"100%", backgroundColor:"#FCFCFC",
                [theme.breakpoints.down("sm")]:{
     
                }}}>
            <WelcomeBox>
                <WelcomeImage src={img1} alt="welcomeimg" />
                <WelcomeContentBox sx={{}}>
                    <Typography sx={{color:"#D01B1B", fontWeight:600, fontFamily:"sans-serif", fontSize:"16px", mt:2, textTransform:"uppercase", mr:theme.spacing(-2),
                                    letterSpacing:"1.5px",
                                    [theme.breakpoints.down("sm")]:{
                                        margin:theme.spacing(1.5,2,0,1),
                                        // margin:theme.spacing(0,1,0,-2),
                                        fontSize:"14px"

                                    }}}>
                        Welcome
                    </Typography>
                    {
                        sub_content.map((item)=>(
                        <Typography sx={{fontSize:"42px", fontFamily:"sans-serif", textTransform:"uppercase", fontWeight:600, color:"#313030" ,whiteSpace:"pre-line",
                                        [theme.breakpoints.down("sm")]:{
                                            margin:theme.spacing(1.5,2,0,1),
                                            letterSpacing:1.4,
                                            // margin:theme.spacing(1,1,0,-2),
                                            fontSize:"36px",
                                            lineHeight:"1.3",
                                        }}}>
                       {item}
                       </Typography>
                        ))
                    }

                    
                    {data.map((item)=>(
                        <Typography sx={{whiteSpace:"pre-line", color:"#808080", mt:2, fontSize:"14px",
                                        [theme.breakpoints.down("sm")]:{
                                            margin:theme.spacing(1.5,2,0,1),
                                            // margin:theme.spacing(1,1,0,-2),
                                            width:"auto",
                                            whiteSpace:"normal",
                                            lineHeight:1.7
                                        }}}>
                        {item}
                    </Typography>
                    ))}

                    <Box sx={{display:"flex", mt:theme.spacing(6), gap:theme.spacing(4),
                              [theme.breakpoints.down("sm")]:{
                                gap:theme.spacing(1)
                              }  }}>
                        <WelcomeButton>see our projects</WelcomeButton>
                        <Box sx={{mt:1}}><CustomPlayArrowIcon/>
                        <CustomWatchWelcomeButton>watch our video</CustomWatchWelcomeButton></Box>
                    </Box>
                    
                </WelcomeContentBox>
            </WelcomeBox>
        </Box>
    )
}



export default Welcome