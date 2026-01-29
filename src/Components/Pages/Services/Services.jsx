import React from 'react';
import {Box, Container, Typography} from '@mui/material';
import {styled} from '@mui/system';
import {useTheme} from '@mui/material/styles';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Button from '@mui/material/Button';
import servicesImg1 from '../../../assets/service1.svg';
import servicesImg2 from '../../../assets/service2.svg';
import servicesImg3 from '../../../assets/service3.svg';
import servicesImg4 from '../../../assets/service4.svg';
import servicesImg5 from '../../../assets/service5.svg';
import servicesImg6 from '../../../assets/service6.svg';
import Testimonial from '../Testimonial/Testimonial';
const Services = ()=>{

    const theme = useTheme()

    const service_data =[
         `Far far away, behind the word mountains, far from the countries Vokalia and \n Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at \n the coast of the Semantics, a large language ocean.`
    ]
        const services_data = [
            {
                id:1,
                img:servicesImg1,
                title:"Pre-Construction Services",
                desc:"Far far away, behind the word mountains, far from the \n countries Vokalia and Consonantia, there live the blind \n texts"
    
            },
            {
                id:2,
                img:servicesImg2,
                title:"General Construction",
                desc:"Far far away, behind the word mountains, far from the \n countries Vokalia and Consonantia, there live the blind \n texts",
    
            },
            {
                id:3,
                img:servicesImg3,
                title:"Expert Engineer",
                desc:"Far far away, behind the word mountains, far from the \n countries Vokalia and Consonantia, there live the blind \n texts"
            },
            {
                id:4,
                img:servicesImg4,
                title:"Design Build",
                desc:"Far far away, behind the word mountains, far from the \n countries Vokalia and Consonantia, there live the blind \n texts"
            },
            {
                id:5,
                img:servicesImg5,
                title:"Modeling",
                desc:"Far far away, behind the word mountains, far from the \n countries Vokalia and Consonantia, there live the blind \n texts"
            },
            {
                id:6,
                img:servicesImg6,
                title:"Industrial",
                desc:"Far far away, behind the word mountains, far from the \n countries Vokalia and Consonantia, there live the blind \n texts"
            }
        ]

        const ServiceBox = styled(Box)(({theme})=>({
            display:"flex",
            flexWrap:"wrap",
            justifyContent:"center",
            gap:theme.spacing(5),
            margin:theme.spacing(4,0,0,0),
            [theme.breakpoints.down("sm")]:{
                display:"flex",
                alignItems:"stretch",
                // margin:theme.spacing(0,0,0,0)
                // marginRight:"auto"
                margin:theme.spacing(0,0,0,-3)
            }
            
            
        }))
    
        const ServiceContentBox = styled(Box)(({theme})=>({
                columnGap:theme.spacing(7),
               margin:theme.spacing(2,0,2,0),
               
        }))
    
        const ServiceImage = styled("img")(({theme})=>({
            width:"80px",
            height:"auto",
            marginBottom:theme.spacing(3),
            marginTop:theme.spacing(1)
        }))
    
        const LearnMoreButton = styled(Button)(({theme})=>({
            // marginRight:theme.spacing(1)
            color:"#D01B1B",
            textTransform:"capitalize",
            backgroundColor:"transparent",
            borderColor:"none",
            "& .arrowIcon":{
                color:"#D01B1B",
                fontSize:"14px",
                margin:theme.spacing(0,0,0,-1),
                padding:theme.spacing(0.3,0.3),
                transition:"all 0.3s ease-in-out"
            },
            "&:hover .arrowIcon":{
                backgroundColor:"#D01B1B",
                fill:"#fff"
            }
        }))
    
        const CustomArrowButton = styled(Button)(({theme})=>({
            margin:theme.spacing(0,0,0,-2.4),
            backgroundColor:"transparent",
            borderColor:"transparent"
          
        }))
    
        const CustomArrowForwardIcon = styled(ArrowForwardIcon)(({theme})=>({
            fontSize:"14px",
            fill:"#D01B1B",
            margin:theme.spacing(0,0,0,-1),
            borderColor:"transparent",
            position:"relative",
            left:"13px",
            bottom:"2px",
            transition:"all 0.3s ease-in-out",
            "&:hover":{
                backgroundColor:"#D01B1B",
                fill:"#fff",
               
            }
        }))

    return(
        <>
        <Box sx={{
            padding:"40px",
        // backgroundColor:"#F3F1F1",
         backgroundColor:"#F8F7F7",
         position:"relative", 
         top:"35px",
         borderTop:"1.5px solid transparent",
        //  borderColor:"#D7D6D6"
         }}>
            <Box sx={{
               
                       }}>
                <Box sx={{
                    mt:8,
                    mb:12,

                }}>
                    <Typography sx={{color:"#D01B1B", textAlign:"center", textTransform:"uppercase",
                                    fontWeight:600, fontFamily:"sans-serif", letterSpacing:1.5, mt:6, fontSize:"16px",
                                    [theme.breakpoints.down("sm")]:{
                                        fontSize:"16px"
                                    }
                                    }}>services</Typography>
                    <Typography sx={{color:"#313030" ,textAlign:"center", textTransform:"uppercase", 
                                    fontFamily:"sans-serif", fontSize:"42px", mt:1,fontWeight:700,
                                    [theme.breakpoints.down("sm")]:{
                                        fontSize:"38px"
                                    }
                                    }}>our services</Typography>
                    {service_data.map((item)=>(
                        <Typography sx={{whiteSpace:"pre-line", mt:1, textAlign:"center", color:"#808080",fontSize:"14px",
                        [theme.breakpoints.down("sm")]:{
                            textAlign:"center",
                            whiteSpace:"normal", lineHeight:"1.6",
                            width:"95vw",
                            margin:theme.spacing(1,0,0,-4)
                        }
                                    }}>{item}</Typography>
                    ))}
                    
                </Box>
                  <ServiceBox>
                         {
                            services_data.map((item,id)=>(
                                <ServiceContentBox sx={{}} key={id}>
                                <Box>
                                    <ServiceImage src={item.img} alt="" />
                                </Box>
                                {/* <Box> */}
                                    <Typography sx={{color:"#313030", fontWeight:600, fontSize:"18px", mb:1}}>{item.title}</Typography>
                                    <Typography sx={{whiteSpace:"pre-line", fontSize:"14px", color:"#808080",
                                                    [theme.breakpoints.down("sm")]:{
                                                        whiteSpace:"normal",
                                                       
                                                    }}}>{item.desc}</Typography>
                                    <Box sx={{mt:1, margin:theme.spacing(1,0,0,-1)}}><LearnMoreButton >learn more  <CustomArrowForwardIcon className="arrowIcon"/></LearnMoreButton>
                                  {/* <CustomArrowButton>
                
                                  
                                   </CustomArrowButton>  */}
                                    </Box>
                         
                                {/* </Box> */}
                     
                          
                            </ServiceContentBox>
                        ))
                    }
                         </ServiceBox>
            </Box>
        </Box>
        <Testimonial/>
        </>
    )
}



export default Services;