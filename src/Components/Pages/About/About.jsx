import {Box, Container, Typography} from '@mui/material';
import {styled} from '@mui/system';
import aboutImg1 from '../../../assets/aboutwelc.png';
import {useTheme} from '@mui/material/styles';
import aboutImg2 from '../../../assets/project1.jpg';
import CountUp from 'react-countup';
import Button from '@mui/material/Button';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Team from '../Team/Team';
import BestServices from '../BestServices/BestServices';
import Testimonial from '../Testimonial/Testimonial';

const About = ()=>{


    const theme = useTheme()

    const data = [
        `Far far away, behind the word mountains, far from the countries \n Vokalia and Consonantia, there live the blind texts. Separated they live \n in Bookmarksgrove right at the coast of the Semantics, a large \n language ocean.`
    ]

    const data2 =[
        `Far far away, behind the word mountains, far from the \n countries Vokalia and Consonantia, there live the blind \n texts. Separated they live in Bookmarksgrove right at the \n coast of the Semantics, a large language ocean.`
    ]

    const data3 = [`A small river named Duden flows by their place and \n supplies it with the necessary regelialia. It is a \n paradisematic country, in which roasted parts of \n sentences fly into your mouth.`]

 

    const AboutBox = styled(Box)(({theme})=>({
        display:"flex",
        justifyContent:"space-around",
        alignItems:"center",
        // borderColor:"#D7D6D6",
        // borderTop:"2.3px solid transparent",
        [theme.breakpoints.down("sm")]:{
            display:"flex",
            flexDirection:"column",
            alignItems:"center",
            // backgroundColor:"#EFF0F0",
            height:"90vh",

        
         
            
        },
        [theme.breakpoints.down("md")]:{
            paddingBottom:theme.spacing(-3)
        }

    }))

    const WelcomeImage = styled("img")(({theme})=>({
        [theme.breakpoints.down("sm")]:{
            height:"50vh",
            margin:theme.spacing(0,0,0,-5)
        }
    }))

    const AboutContentBox = styled(Box)(({theme})=>({
        display:"flex",
        justifyContent:"space-between",
        flexWrap:"wrap"

    }))

    const AboutImage = styled("img")(({theme})=>({
        width:"82%",
        height:"auto",
        position:"relative",
        left:95,
        marginTop:theme.spacing(5),
        [theme.breakpoints.down("sm")]:{
            left:"auto",
            width:"95vw",
            

        }
    }))

    const LearnMoreButton = styled(Button)(({theme})=>({
        color:"#D01B1B",
        textTransform:"none",
        fontSize:"14px",
        cursor:"pointer",
        margin:theme.spacing(3,0,0,0),
        backgroundColor:"none",
        borderColor:"transparent",
        "& .arrowIcon":{
            color:"#D01B1B",
            fontSize:"14px",
            margin:theme.spacing(-0.3,3,0,1.2),
            padding:theme.spacing(0.3, 0.3),
            transition:"all 0.3s ease-in-out"
        },
        "&:hover .arrowIcon":{
            backgroundColor:"#D01B1B",
            fill:"#fff"
        },
        [theme.breakpoints.down("sm")]:{
            margin:theme.spacing(6,0,0,-3.4),
            marginRight:"32px"
        }
        }))
    
    const CustomArrowForwardIcon = styled(ArrowForwardIcon)(({theme})=>({
        margin:theme.spacing(2,0,0,7)
    }))

    return(
        <>
        <Box sx={{padding:"40px", 
        // backgroundColor:"#FFF",
        backgroundColor:"#F8F7F7",
                   borderColor:"#D7D6D6",
                   borderTop:"2.3px solid transparent", 
        
                  position:"relative", top:"35px"  }}>
            <AboutBox>
                <Box sx={{margin:theme.spacing(0,4,2,8),
                          [theme.breakpoints.down("sm")]:{
                            margin:theme.spacing(3,2,4,3),
                            // height:"28rem",
                            order:2,
                          
                            
                          }  }}>
                    <Typography sx={{fontSize:"14px", color:"#D01B1B", textTransform:"uppercase", fontFamily:"sans-serif", letterSpacing:"1.5px", fontWeight:600, mb:""}}>about</Typography>
                    <Typography sx={{fontSize:"42px", fontWeight:600, fontFamily:"sans-serif", textTransform:"uppercase", my:1, color:"#313030"}}>about us</Typography>
                    <Typography sx={{mb:34,whiteSpace:"pre-line", fontSize:"14px", color:"#808080",
                                      [theme.breakpoints.down("sm")]:{
                                        whiteSpace:"normal",
                                        width:"95vw"
                                      }  }}>{data}</Typography>
                </Box>
                <Box sx={{ 
                    position:"relative", bottom:38, mr:-9,
                           [theme.breakpoints.down("sm")]:{
                            order:1
                            // position:"relative",
                            // bottom:"200px",
                            // height:"auto"
                           } }}>
                    <WelcomeImage  style={{}} src={aboutImg1} alt="aboutImage"/>
                </Box>
            </AboutBox>

            <Box sx={{mt:7}}>
            <Box sx={{margin:theme.spacing(0,4,2,12),
                      [theme.breakpoints.down("sm")]:{
                        margin:theme.spacing(12,2,4,-3)
                      },
                      [theme.breakpoints.down("md")]:{
                        padding:theme.spacing(10,0,0,0)
                      }  }}>
            <Typography sx={{color:"#D01B1B", textTransform:"uppercase" ,fontSize:"16px",
                                    fontFamily:"sans-serif", letterSpacing:1.5, fontWeight:600,my:2
                                    }}>about</Typography>
                    <Typography variant="h3"sx={{fontSize:"42px", textTransform:"uppercase", color:"#313030", fontWeight:700, fontFamily:"sans-serif",my:2}}>who we are</Typography></Box>
            <AboutContentBox sx={{padding:"auto"}}>
                <Box sx={{[theme.breakpoints.down("sm")]:{
                    margin:theme.spacing(0,0,0,-3.6)
                }}}>
                 
                    <AboutImage src={aboutImg2} alt="aboutImg2"/>
                </Box>
                <Box sx={{mt:10, mr:4,
                           [theme.breakpoints.down("sm")]:{
                            margin:theme.spacing(8,0,0,-1)
                           } }}>
                    <Typography sx={{color:"#313030", fontSize:"28px", fontFamily:"sans-serif", fontWeight:700, mb:2,
                                    [theme.breakpoints.down("sm")]:{
                                        margin:theme.spacing(0,0,0,-2)
                                    }}}>About us</Typography>
                    <Typography sx={{whiteSpace:"pre-line", color:"#808080", fontSize:"14px", my:2,
                                    [theme.breakpoints.down("sm")]:{
                                        whiteSpace:"normal",
                                        width:"94vw",
                                        textAlign:"left",
                                        margin:theme.spacing(2,2,0,-2)
                                    }}}>{data2}</Typography>
                    <Typography sx={{whiteSpace:"pre-line", color:"#808080", fontSize:"14px", my:2,
                                    [theme.breakpoints.down("sm")]:{
                                        whiteSpace:"normal",
                                        width:"94vw",
                                        textAlign:"left",
                                        margin:theme.spacing(3,2,0,-2)
                                    }}}>{data3}</Typography>

                    <Box sx={{display:"flex",gap:theme.spacing(5), mt:4,
                                    [theme.breakpoints.down("sm")]:{
                                        display:"flex",
                                        flexDirection:"column",
                                        textAlign:"left",
                                        gap:theme.spacing(1),
                                        position:"relative",
                                        right:18
                                    
                                    }
                              }}>
                    <Typography sx={{display:"flex", gap:theme.spacing(1), mt:4, mb:2, fontSize:"20px",

                          
                                    }}>
                        <CountUp end={3424} duration={3} separator="," enableScrollSpy={true} scrollSpyDelay={1000}/>
                        <Typography variant="body2" sx={{mr:2,mt:0.9, fontFamily:"sans-serif", textTransform:"capitalize", color:"#808080",

                                                            }}>projects</Typography>
                    </Typography>
                    <Typography sx={{display:"flex", gap:theme.spacing(1), mt:4, mb:2, fontSize:"20px",
                                         [theme.breakpoints.down("sm")]:{
                                             mt:0
                                        }
                              
                                    }}><CountUp end={2390} duration={3} separator="," enableSrollSpy={true} scrollSpyDelay={1000}/>
                    <Typography variant="body2" sx={{mt:0.9, fontSize:"14px", fontFamily:"sans-serif",textTransform:"capitalize", mr:1, color:"#808080"}}>Employees</Typography>
                    </Typography>
                    </Box>
                    <Box sx={{display:"flex", mt:0.2, gap:theme.spacing(),
                                    [theme.breakpoints.down("sm")]:{
                                        display:"flex",
                                        flexDirection:"column",
                                        textAlign:"left",
                                        gap:theme.spacing(1),
                                        mt:1,
                                        position:"relative",
                                        right:18
                                        
                                    }
                        

                                }}>
                        <Typography sx={{display:"flex", gap:theme.spacing(1), mb:2, fontSize:"20px"}}>
                            <CountUp end={291} duration={3} enableScrollSpy={true} scrollSpyDelay={true}/>
                        <Typography variant="body2" sx={{mt:0.9, fontSize:"14px", fontFamily:"sans-serif", textTransform:"capitalize", color:"#808080",}}>Clients</Typography>
                        </Typography>
                        <Typography sx={{display:"flex", gap:theme.spacing(1), ml:9, fontSize:"20px",
                                               [theme.breakpoints.down("sm")]:{
                                                ml:0
                                               }                                           
                                            
                                            }}><CountUp end={25} duration={3} enableScrollSpy={true} delayScrollSpy={true}/>
                        <Typography variant="body2" sx={{mt:0.9, fontSize:"14px", fontFamily:"sans-serif", textTransform:"capitalize", mr:1.3, color:"#808080",
                                                       
                                                            }}>Years of Experience</Typography>
                        </Typography>
                    </Box>
                        
                    <LearnMoreButton>Learn more <CustomArrowForwardIcon className="arrowIcon"/></LearnMoreButton>
                </Box>
                
            </AboutContentBox>
            </Box>
            <Team/>

            <BestServices/>
        
         
         
        </Box>
        <Testimonial/>
        </>
    )
}


export default About;