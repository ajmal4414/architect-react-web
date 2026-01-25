import React from 'react';
import {Box, Container, Typography} from '@mui/material';
import {styled} from '@mui/system';
import Button from '@mui/material/Button'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import img1 from '../../../assets/service1.svg';
import img2 from '../../../assets/service2.svg';
import img3 from '../../../assets/service3.svg';
import img4 from '../../../assets/service4.svg';
import img5 from '../../../assets/service5.svg';
import img6 from '../../../assets/service6.svg';
import {useTheme} from '@mui/material/styles';
const Service = ()=>{

    const theme = useTheme();
    const service_data = [
        {
            id:1,
            img:img1,
            title:"Pre-Construction Services",
            desc:"Far far away, behind the word mountains, far from the \n countries Vokalia and Consonantia, there live the blind \n texts"

        },
        {
            id:2,
            img:img2,
            title:"General Construction",
            desc:"Far far away, behind the word mountains, far from the \n countries Vokalia and Consonantia, there live the blind \n texts",

        },
        {
            id:3,
            img:img3,
            title:"Expert Engineer",
            desc:"Far far away, behind the word mountains, far from the \n countries Vokalia and Consonantia, there live the blind \n texts"
        },
        {
            id:4,
            img:img4,
            title:"Design Build",
            desc:"Far far away, behind the word mountains, far from the \n countries Vokalia and Consonantia, there live the blind \n texts"
        },
        {
            id:5,
            img:img5,
            title:"Modeling",
            desc:"Far far away, behind the word mountains, far from the \n countries Vokalia and Consonantia, there live the blind \n texts"
        },
        {
            id:6,
            img:img6,
            title:"Industrial",
            desc:"Far far away, behind the word mountains, far from the \n countries Vokalia and Consonantia, there live the blind \n texts"
        }
    ]


    const ServiceBox = styled(Box)(({theme})=>({
        display:"flex",
        flexWrap:"wrap",
        justifyContent:"center",
        gap:theme.spacing(5),
        margin:theme.spacing(4,0,0,4),
        [theme.breakpoints.down("sm")]:{
            display:"flex",
            alignItems:"stretch",
            // margin:theme.spacing(0,0,0,0)
            marginRight:"auto",
            margin:theme.spacing(3,0,0,-0.5)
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
        <Box sx={{backgroundColor:"#fff", padding:"40px"}}>
         <Box sx={{mt:5,
                   [theme.breakpoints.down("sm")]:{
                    margin:theme.spacing(8,0,0,0)
                   } }}>
            <Typography sx={{color:"#D01B1B", fontWeight:600, fontFamily:"sans-serif", fontSize:"16px", mt:3, textTransform:"uppercase", textAlign:"center", letterSpacing:"1.5px"}}>Services</Typography>
            <Typography sx={{fontSize:"42px", fontWeight:600, fontFamily:"sans-serif", textTransform:"uppercase", color:"#313030", textAlign:"center", mt:1,
                            [theme.breakpoints.down("sm")]:{
                                fontSize:"40px",
                                width:"86vw",
                                textAlign:"center",
                                margin:theme.spacing(1,0,0,-2)
                            }}}>our services</Typography>
         </Box>
   
         <ServiceBox>
         {
            service_data.map((item,id)=>(
                <ServiceContentBox sx={{}} key={id}>
                <Box>
                    <ServiceImage src={item.img} alt="" />
                </Box>
                {/* <Box> */}
                    <Typography sx={{color:"#313030", fontWeight:600, fontSize:"18px", mb:1}}>{item.title}</Typography>
                    <Typography sx={{whiteSpace:"pre-line", fontSize:"14px", color:"#808080",
                                    [theme.breakpoints.down("sm")]:{
                                        whiteSpace:"normal",
                                        width:"94vw"
                                    }}}>{item.desc}</Typography>
                    <Box sx={{mt:1, margin:theme.spacing(1,0,0,-1)}}><LearnMoreButton >learn more  <CustomArrowForwardIcon className="arrowIcon"/></LearnMoreButton>
                  <CustomArrowButton>

                  
                   </CustomArrowButton> 
                    </Box>
         
                {/* </Box> */}
     
          
            </ServiceContentBox>
        ))
    }
         </ServiceBox>
  
        </Box>
    )
}



export default Service