import React from 'react';
import {Box, Container, Typography} from '@mui/material';
import {styled} from '@mui/system';
import  {useTheme} from '@mui/material/styles';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import {FaDribbble} from 'react-icons/fa';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import teamImg1 from '../../../assets/review1.webp';
import teamImg2 from '../../../assets/review2.webp';
import teamImg3 from '../../../assets/review3.webp';
import teamImg4 from '../../../assets/review4.jpg';
const Team = ()=>{

    const theme = useTheme()

    const heading = [`we are \n the team`]
    
    const desc=[`Far far away, behind the word mountains, \n far from the countries Vokalia and \n Consonantia, there live the blind texts.`]
   

    const TeamBox = styled(Box)(({theme})=>({
        display:"flex",
        justifyContent:"center",
        flexWrap:"wrap",
        marginTop:theme.spacing(6),
        gap:theme.spacing(2),
        marginLeft:theme.spacing(4.5),
        [theme.breakpoints.down("sm")]:{
            display:"flex",
            flexDirection:"column",
            gap:theme.spacing(10),
            marginLeft:0,
            width:"90vw"
        
            
        }
        
    }))

    const TeamContentBox = styled(Box)(({theme})=>({
        margin:theme.spacing(0,2,0,1),
        [theme.breakpoints.down("sm")]:{
            margin:theme.spacing(0,0,0,-8)
        }
        
    }))

    const CustomImage = styled("img")(({theme})=>({
        borderRadius:"50%",
        height:"8rem",
        width:"8rem",
        marginBottom:theme.spacing(1),
        [theme.breakpoints.down("sm")]:{
            height:"12rem",
            width:"12rem"
        }
    }))

    const CustomFacebookIcon = styled(FacebookIcon)(({theme})=>({
        fontSize:"15px",
        padding:theme.spacing(1,1),
        borderRadius:"25px",
        transition:"all 0.3s ease-in-out",
        "&:hover":{
            fill:"#fff",
            backgroundColor:"#D01B1B"
        }
    }))

    const CustomTwitterIcon = styled(TwitterIcon)(({theme})=>({
        fontSize:"15px",
        padding:theme.spacing(1,1),
        borderRadius:"25px",
        transition:"all 0.3s ease-in-out",
        "&:hover":{
            fill:"#fff",
            backgroundColor:"#D01B1B"
        }
    }))

    const CustomInstagramIcon = styled(InstagramIcon)(({theme})=>({
        fontSize:"15px",
        padding:theme.spacing(1,1),
        borderRadius:"25px",
        transition:"all 0.3s ease-in-out",
        "&:hover":{
            fill:"#fff",
            backgroundColor:"#D01B1B"
        }
    }))

    const CustomDribbbleIcon = styled(FaDribbble)(({theme})=>({
        fontSize:"15px",
        padding:theme.spacing(1,1),
        borderRadius:"25px",
        transition:"all 0.3s ease-in-out",
        "&:hover":{
            fill:"#fff",
            backgroundColor:"#D01B1B"
        }
    }))

    const CustomLinkedInIcon = styled(LinkedInIcon)(({theme})=>({
        fontSize:"15px",
        padding:theme.spacing(1,1),
        borderRadius:"25px",
        transition:"all 0.3s ease-in-out",
        "&:hover":{
            fill:"#fff",
            backgroundColor:"#D01B1B"
        }
    }))
    const team_data = [
        {
            id:1,
            img:teamImg1,
            name:"jayson campbell",
            job:"CEO, Partner",
            desc:"Far far away, behind the word \n mountains, far from the countries \n Vokalia and Consonantia, there live the \n blind texts."
        },
        {
            id:2,
            img:teamImg2,
            name:"jayson campbell",
            job:"CEO, Partner",
            desc:"Far far away, behind the word \n mountains, far from the countries \n Vokalia and Consonantia, there live the \n blind texts."
        },
        {
            id:3,
            img:teamImg3,
            name:"jayson campbell",
            job:"CEO, Partner",
            desc:"Far far away, behind the word \n mountains, far from the countries \n Vokalia and Consonantia, there live the \n blind texts."
        },
        {
            id:4,
            img:teamImg4,
            name:"jayson campbell",
            job:"CEO, Partner",
            desc:"Far far away, behind the word \n mountains, far from the countries \n Vokalia and Consonantia, there live the \n blind texts."
        }
    ]
    
    return(
        <Box sx={{
                   backgroundColor:"",
                   padding:"40px",
                   [theme.breakpoints.down("sm")]:{
                    width:"100%",
               
                   }
                   
                    }}>
            <Box sx={{margin:theme.spacing(14,4,2,6.5 ),
                        [theme.breakpoints.down("sm")]:{
                            display:"flex",
                            margin:theme.spacing(8,2,4,-8)
                        }
                    }}>
                <Typography sx={{fontSize:"14px", color:"#D01B1B", textTransform:"capitalize", fontFamily:"sans-serif", letterSpacing:"1.5px", fontWeight:600,
                                [theme.breakpoints.down("sm")]:{
                                    mr:-3
                                }
                                }}>team</Typography>
                <Box sx={{display:"flex", gap:theme.spacing(10),
                            [theme.breakpoints.down("sm")]:{
                                display:"flex",
                                flexDirection:"column",
                                position:"relative",
                                right:"20px",
                                gap:theme.spacing(0)
                                
                            }
                            }}>
                <Typography sx={{whiteSpace:"pre-line", fontSize:"42px", fontWeight:600, fontFamily:"sans-serif", textTransform:"uppercase", my:1, color:"#313030", lineHeight:1.2,
                                [theme.breakpoints.down("sm")]:{
                                    mt:5,
                                    whiteSpace:"normal"
                                    
                                }
                                }}>{heading}</Typography>
                <Typography sx={{whiteSpace:"pre-line", mt:4.6, fontSize:"14px", color:"#808080",
                                  [theme.breakpoints.down("sm")]:{
                                    whiteSpace:"normal",
                                    width:"93vw",
                                    mt:0
                                  }  }}>{desc}</Typography></Box>
            </Box>

            <TeamBox>
            {team_data.map((item,id)=>(
                <TeamContentBox key={id}>
                    <Box>
                        <CustomImage src={item.img} alt={item.name}/>
                    </Box>
                    <Typography sx={{fontSize:"18px", textTransform:"capitalize", fontFamily:"sans-serif", fontWeight:600, color:"#313030", mt:1}}>{item.name}</Typography>
                    <Typography sx={{fontSize:"14px",mb:2, color:"#808080"}}>{item.job}</Typography>
                    <Typography sx={{whiteSpace:"pre-line", fontSize:"14px",my:2, color:"#808080",
                                        [theme.breakpoints.down("sm")]:{
                                            whiteSpace:"normal",
                                            width:"93vw"
                                        }
                                    }}>{item.desc}</Typography>
                    <Box sx={{display:"flex", gap:theme.spacing()}}>
                    <CustomFacebookIcon/>
                    <CustomTwitterIcon/>
                    <CustomInstagramIcon/>
                    <CustomDribbbleIcon/>
                    <CustomLinkedInIcon/>
                    </Box>
                </TeamContentBox>
            ))}
                
            </TeamBox>
        </Box>
    )
}



export default Team;