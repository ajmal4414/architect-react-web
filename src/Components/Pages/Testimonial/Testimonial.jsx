import React from 'react';
import {Box, Container, Typography} from '@mui/material';
import {styled} from '@mui/system';
import reviewimg1 from '../../../assets/review1.webp';
import reviewimg2 from '../../../assets/review2.webp';
import reviewimg3 from '../../../assets/review3.webp';
import reviewimg4 from '../../../assets/review1.webp';
import {useTheme} from '@mui/material/styles';

const Testimonial = ()=>{

    const theme = useTheme()

    const data = [
        {
            id:1,
            name:"alan crew",
            company:"partner at XYZ co.",
            review:"“Far far away, behind the word mountains, far from the \n countries Vokalia and Consonantia, there live the blind texts. \n Separated they live in Bookmarksgrove right at the coast of the  \n Semantics, a large language ocean.”",
            img:reviewimg1,

        },
        {
            id:2,
            name:"jean doe",
            company:"partner at XYZ co.",
            review:"“Far far away, behind the word mountains, far from the \n countries Vokalia and Consonantia, there live the blind texts. \n Separated they live in Bookmarksgrove right at the coast of the  \n Semantics, a large language ocean.”",
            img:reviewimg2,
        },
        {
            id:3,
            name:"jessica smith",
            company:"partner at XYZ co.",
            review:"“Far far away, behind the word mountains, far from the \n countries Vokalia and Consonantia, there live the blind texts. \n Separated they live in Bookmarksgrove right at the coast of the  \n Semantics, a large language ocean.”",
            img:reviewimg3,
        },
        {
            id:4,
            name:"ben miller",
            company:"partner at XYZ co.",
            review:"“Far far away, behind the word mountains, far from the \n countries Vokalia and Consonantia, there live the blind texts. \n Separated they live in Bookmarksgrove right at the coast of the  \n Semantics, a large language ocean.”",
            img:reviewimg4
        }
    ]

    const TestimonialBox = styled(Box)(({theme})=>({
        display:"flex",
        justfifyContent:"center",
        flexWrap:"wrap",
        alignItems:"stretch",
        margin:theme.spacing(10,10,3,12),
        gap:theme.spacing(2),
        
        rowGap:theme.spacing(4),
        [theme.breakpoints.down("sm")]:{
            rowGap:theme.spacing(4),
            width:"95vw",
            margin:theme.spacing(6,0,3,1.4)
        }
    }))

    const TestimonialContentBox = styled(Box)(({theme})=>({
        display:"flex",
        margin:"0 auto",
        flexDirection:"column",
        backgroundColor:"#fff",
        borderRadius:"7px",
        padding:theme.spacing(4,4,5,6),
        [theme.breakpoints.down("sm")]:{
            padding:theme.spacing(4,2.4),
            width:""
           
        }
    }))

    const ReviewImage = styled("img")(({theme})=>({
        width:"2.8rem",
        height:"2.6",
        borderRadius:"50%"
    }))

    return(
        <Box sx={{
            // backgroundColor:"#FCFCFC"
            // backgroundColor:"#EFEBEB"
              backgroundColor:"#F3F1F1"
            , padding:"40px",
                [theme.breakpoints.down("sm")]:{
                    width:"100%",
                    margin:theme.spacing(9,0,2,-5)
                }
            }}>
            <Box>
                <Typography sx={{color:"#D01B1B", fontSize:"16px", textTransform:"uppercase",
                                fontWeight:600, fontFamily:"sans-serif", mt:5, textAlign:"center", letterSpacing:"1.5px",
                                [theme.breakpoints.down("sm")]:{
                                    fontSize:"15px"
                                }
                                }}>testimonials</Typography>
                <Typography sx={{color:"#313030", fontSize:"42px", fontFamily:"sans-serif",textTransform:"uppercase", textAlign:"center",
                                fontWeight:600, mt:1,
                                [theme.breakpoints.down("sm")]:{
                                    fontSize:"38px"
                                }
                                }}>people says</Typography>
            </Box>
            <TestimonialBox>
            {data.map((item,id)=>(
            <TestimonialContentBox key={id}>
                <Typography sx={{whiteSpace:"pre-line", color:"#333", fontStyle:"italic", fontWeight:"500",
                                [theme.breakpoints.down("sm")]:{
                                    whiteSpace:"normal"
                                }}}>{item.review}</Typography>
                <Box sx={{display:"flex", mt:3, gap:theme.spacing(2)}}>
                    <ReviewImage src={item.img} alt={item.name}/>
                    <Box>
                        <Typography sx={{fontSize:"16px", textTransform:"capitalize", color:"#333", fontWeight:600,}}>{item.name}</Typography>
                        <Typography sx={{color:"#333", fontSize:"15px", textTransform:"capitalize"}}>{item.company}</Typography>
                        </Box>
                    </Box>
                </TestimonialContentBox>
            ))}
            </TestimonialBox>
        </Box>
    )
}


export default Testimonial;