import React from 'react';
import {Box, Container, Typography} from '@mui/material';
import {styled} from '@mui/system';
import {useTheme} from '@mui/material/styles';
import workImg1 from '../../../assets/project1.jpg';
import workImg2 from '../../../assets/project2.jpg';
import workImg3 from '../../../assets/project3.jpg';
import workImg4 from '../../../assets/project4.jpg';
import workImg5 from '../../../assets/project5.jpg';
import workImg6 from '../../../assets/project6.jpg';
import Grid from '@mui/material/Grid';

const Work = ()=>{



    const theme = useTheme()
    
   
    
    const content = [`Selected \n work from \n 2015`]

    const sub_content = [`Far far away, behind the word mountains, far from the \n countries Vokalia and Consonantia, there live the blind \n texts. Separated they live in Bookmarksgrove right at the \n coast of the Semantics, a large language ocean.`]
    
    const ContentBox = styled(Box)(({theme})=>({
        display:"flex",
        justifyContent:"start",
        columnGap:theme.spacing(13),
        margin:theme.spacing(10,4,0,16.4),
        [theme.breakpoints.down("sm")]:{
            margin:theme.spacing(24,-4,4,2),
            flexDirection:"column"
        }
    }))

    const ProjectCardBox = styled(Box)(({theme})=>({
        display:"flex",
        justifyContent:"center",
        flexWrap:"wrap",
        margin:theme.spacing(1,0,0,15.8),
        // columnGap:theme.spacing(1),
        // rowGap:theme.spacing(-1),
        gap:theme.spacing(-1),
        // margin:theme.spacing(6,0,0,0),
        [theme.breakpoints.down("sm")]:{
            display:"flex",
            alignItems:"center",
            flexDirection:"column",
            width:"100%",
            // margin:theme.spacing(0,2,0,-4)
            margin:theme.spacing(2,0,2,1.4)
        }
        
        
        
      
  
        
    }))

    const ProjectImage = styled("img")(({theme})=>({
        width:"24rem",
        height:"auto",
        transition:"filter 0.3s ease, transform 0.4s ease",
        borderRadius:"7px",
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


      const data = [
            {
                id:1,
                img:workImg1,
                title:"project one",
                desc:"Construction"
            },
            {
                id:2,
                img:workImg2,
                title:"project two",
                desc:"Construction"
            },
            {
                id:3,
                img:workImg3,
                title:"project one",
                desc:"Construction"
            },
            {
                id:4,
                img:workImg4,
                title:"project two",
                desc:"Construction"
            },
            {
                id:5,
                img:workImg5,
                title:"project one",
                desc:"Construction"
            },
            {
                id:6,
                img:workImg6,
                title:"project two",
                desc:"Construction"
            },
            {
                id:7,
                img:workImg1,
                title:"project one",
                desc:"Construction"
            },
            {
                id:8,
                img:workImg2,
                title:"project two",
                desc:"Construction"
            },
            {
                id:9,
                img:workImg3,
                title:"project one",
                desc:"Construction"
            },
            {
                id:10,
                img:workImg4,
                title:"project one",
                desc:"Construction"
            },
            {
                id:11,
                img:workImg5,
                title:"project one",
                desc:"Construction"
            },
            {
                id:12,
                img:workImg6,
                title:"project two",
                desc:"Construction"
            }
        ]
    
    


    return(
        <Box sx={{backgroundColor:"#fff"}}>
            <ContentBox sx={{}}>
                <Typography sx={{whiteSpace:"pre-line", fontSize:"42px", color:"#313030", fontFamily:"sans-serif",
                                textTransform:"uppercase", fontWeight:700, lineHeight:"1.2",
                                [theme.breakpoints.down("sm")]:{
                                    whiteSpace:"normal",
                                    fontSize:"40px"
                                   
                                },
                                }}>{content}</Typography>
                <Typography sx={{whiteSpace:"pre-line", color:"#808080", fontSize:"14px",
                                mt:3,
                        

                                }}>{sub_content}</Typography>
            </ContentBox>

             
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
                        
                        </ProjectCardBox>
                     
        </Box>
    )
}



export default Work;