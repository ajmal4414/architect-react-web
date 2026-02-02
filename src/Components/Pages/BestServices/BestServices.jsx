import React from 'react';
import {Box, Typography} from '@mui/material';
import {styled} from '@mui/system';
import service1 from '../../../assets/service4.svg';
import service2 from '../../../assets/service2.svg';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Button from '@mui/material/Button';
import {useTheme} from '@mui/material/styles';
const BestServices =()=>{

    const theme = useTheme()

            const head = [`We Provide Best \n Services`]
        
            const sub_content = [`Far far away, behind the word mountains, far from the countries Vokalia \n and Consonantia, there live the blind texts. Separated they live.`]
        
            const sub_content2 = [`Far far away, behind the word mountains, far from the countries Vokalia \n and Consonantia, there live the blind texts. Separated they live in \n Bookmarksgrove right at the coast of the Semantics, a large language \n ocean.`]

        const service_data = [
            {
                id:1,
                img:service1,
                title:"We provide best services",
                desc:"Far far away, behind the word mountains, far from the countries Vokalia \n and Consonantia, there live the blind texts."
            },
            {
                id:2,
                img:service2,
                title:"We provide best services",
                desc:"Far far away, behind the word mountains, far from the countries Vokalia \n and Consonantia, there live the blind texts"
            }
        ]

        
            const ServiceContentBox = styled(Box)(({theme})=>({
                display:"flex", 
                justifyContent:"space-around",
                marginTop:theme.spacing(10),
                marginLeft:theme.spacing(3.5),
                marginRight:theme.spacing(1),
                columnGap:theme.spacing(17),
                [theme.breakpoints.down("sm")]:{
                    display:"flex",
                    flexDirection:"column",
                    margin:theme.spacing(0,0,0,-8)
                    
                }
            }))
        
            const ServiceImage = styled("img")(({theme})=>({
                width:"3rem",
                height:"3rem",
                margin:theme.spacing(0,0,0,-9),
                position:"relative",
                top:52,
                [theme.breakpoints.down("sm")]:{
                    margin:theme.spacing(0,0,0,-2)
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
                        margin:theme.spacing(2,0,0,6.3),
                        marginRight:"32px"
                    }
                    }))
                
                const CustomArrowForwardIcon = styled(ArrowForwardIcon)(({theme})=>({
                    margin:theme.spacing(2,0,0,7)
                }))

    return(
          <Box sx={{padding:"40px", 
        //   backgroundColor:"#fff"
          }}>
                    <ServiceContentBox sx={{}}>
                        <Box sx={{mt:7.7}}>
                            <Typography sx={{whiteSpace:"pre-line", fontSize:"42px", textTransform:"uppercase", fontFamily:"sans-serif", fontWeight:700, color:"#313030", lineHeight:1.2,mb:3,
                                                [theme.breakpoints.down("sm")]:{
                                                    whiteSpace:"normal",
                                                    fontSize:"40px",
                                                    lineHeight:1.3,
                                                    width:"90vw",
                                                    fontFamily:"sans-serif"
                                                }
                                            }}>{head}</Typography>
                            <Typography sx={{whiteSpace:"pre-line", fontSize:"14px", color:"#333", mb:2,
                                                [theme.breakpoints.down("sm")]:{
                                                    whiteSpace:"normal",
                                                    width:"93vw",
                                                    mb:3
                                                }
                                                }}>{sub_content}</Typography>
                            <Typography sx={{whiteSpace:"pre-line", fontSize:"14px", color:"#333", mb:2,
                                                [theme.breakpoints.down("sm")]:{
                                                    whiteSpace:"normal",
                                                    width:"93vw"
                                                }
                                                }}>{sub_content2}</Typography>
                        </Box>
                        <Box sx={{display:"flex", margin:theme.spacing(),flexDirection:"column"}}>
                        {
                            service_data.map((item,id)=>(
                                <Box key={id} sx={{}}>
                                <ServiceImage src={item.img} alt={item.title}/>
                               
                           
                            <Box sx={{display:"flex", flexDirection:"column", 
                                        [theme.breakpoints.down("sm")]:{

                                       marginLeft:theme.spacing(7) }
                                        }}>
                            <Typography sx={{fontSize:"16px", fontWeight:600, fontFamily:"sans-serif",
                                                [theme.breakpoints.down("sm")]:{

                                                }

                                                }}>{item.title}</Typography>
                            <Typography sx={{whiteSpace:"pre-line", fontSize:"14px",color:"#666",mt:1,
                                                [theme.breakpoints.down("sm")]:{
                                                    whiteSpace:"normal",
                                                    width:"76vw"
                                                    
                                                }
                                                }}>{item.desc}</Typography>
                           
                            </Box>
                            <LearnMoreButton>Learn more <CustomArrowForwardIcon className="arrowIcon"
                         
                            /></LearnMoreButton>
                        </Box>
                       
                            ))
                        }
                        </Box>
        
                        </ServiceContentBox>
                    </Box>
        
    )
}




export default BestServices;