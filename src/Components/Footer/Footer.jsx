import {Box, Container, Typography} from '@mui/material';
import {styled} from '@mui/system';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram'; 
import {FaDribbble} from 'react-icons/fa6';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import {useTheme} from '@mui/material/styles';

const Footer = ()=>{ 

const theme = useTheme()

const data = [`Far far away, behind the word mountains, far from the \n countries Vokalia and Consonantia, there live the blind \n texts. Separated they live.`]


        const footer_link1= [ 
            { 
                path:"/", display:"Home" 
            }, 

            { 
                path:"/", display:"Services" 
            }, 
            { 
                path:"/", display:"Work" 
            },
            { 
                path:"/", display:"Process" 
            }, 
            { 
                path:"/", display:"About us" 
            } ] 
     
        const footer_link2 = [ 
            { 
                path:"/", display:"Press"
                
            }, 
            { 
                path:"/", display:"Blog"
            
            }, 
            
            { 
                path:"/", display:"Contact" 
            }, 
            { 
                path:"/", display:"Support" 
            }, 
            { 
                path:"/", display:"Privacy" 
            } ] 
    
        const footer_link3 = 
        [ 
            { path:"/", display:"Privacy" 

            }, 
            { path:"/", display:"FAQ" 

            }, 
            { path:"/", display:"Careers" 

            }, 
            { path:"/", display:"Process" 

            }, 
            { path:"/", display:"About Us" 

            } ] 
        
        const FooterBox = styled(Box)(({theme})=>({ 
            display:"flex", 
            justifyContent:"space-around", 
            flexWrap:"wrap", 
            alignItems:"stretch", 
            width:"92%", 
            margin:"0 auto", 
            [theme.breakpoints.down("sm")]:
                { 
                display:"flex", 
                flexDirection:"column", 
                justifyContent:"center", 
            } })) 
        

        const CustomFacebookIcon = styled(FacebookIcon)(({theme})=>({
            
            fontSize:"22px",
            borderRadius:"25px",
            padding:theme.spacing(1.7,1.7),
            cursor:"pointer",
           

            "&:hover":{
                backgroundColor:"#D01B1B",
                fill:"#fff",
                transition:"all 0.3s ease-in-out",
            }

        }))

        const CustomTwitterIcon = styled(TwitterIcon)(({theme})=>({
            
            fontSize:"22px",
            borderRadius:"25px",
            padding:theme.spacing(1.7,1.7),
            cursor:"pointer",
            
            "&:hover":{
                backgroundColor:"#D01B1B",
                fill:"#fff",
                transition:"all 0.3s ease-in-out",
            }

        }))

        const CustomInstagramIcon = styled(InstagramIcon)(({theme})=>({
            
            fontSize:"22px",
            borderRadius:"25px",
            padding:theme.spacing(1.7, 1.7),
            cursor:"pointer",

            "&:hover":{
                backgroundColor:"#D01B1B",
                fill:"#fff",
                transition:"all 0.3s ease-in-out"
            }

        }))

        const CustomDribbleIcon = styled(FaDribbble)(({theme})=>({

            fontSize:"20px",
            borderRadius:"25px",
            padding:theme.spacing(1.7, 1.7),
            cursor:"pointer",

            "&:hover":{
                backgroundColor:"#D01B1B",
                fill:"#fff",
                transition:"all 0.3s ease-in-out"
            }

        }))

        const CustomLinkedInIcon = styled(LinkedInIcon)(({theme})=>({

            fontSize:"20px",
            borderRadius:"25px",
            padding:theme.spacing(1.7, 1.7),
            cursor:"pointer",

            "&:hover":{
                backgroundColor:"#D01B1B",
                fill:"#fff",
                transition:"all 0.3s ease-in-out"
            }

        }))

        return( 
        
        <Box sx={{backgroundColor:"#FCFCFC",padding:"60px" }}

            // padding:theme.spacing(10,0) }}
            > 
            <FooterBox>
             <Box sx={{
                margin:theme.spacing(0,0,0,-7.5)
             }}> 
             <Typography sx={{fontSize:"16px", color:"#333", fontWeight:600, my:4}}>About</Typography> 

             { 
                data.map((item)=>( 
                    
                <Typography sx={{whiteSpace:"pre-line", color:"#333", fontSize:"14px", my:5, 
                                [theme.breakpoints.down("sm")]:{ 
                                    whiteSpace:"normal",
                                    width:"92vw"
                                     }}}>{item}</Typography> )) } 
             <Box>
              <Typography sx={{color:"#333", fontWeight:600, letterSpacing:"1px"}}>Connect with us</Typography> 
              <Box sx={{mt:2, display:"flex", gap:theme.spacing()}}>
               
               <CustomFacebookIcon/> 
               <CustomTwitterIcon/>
                <CustomInstagramIcon/> 
                <CustomDribbleIcon/> 
                <CustomLinkedInIcon/> 
                </Box> 
                </Box> 
                </Box> 
                {/* <FooterLinkBox> */} 
                <Box sx={{
                    margin:theme.spacing(0,0,0,-7.5)
                }}> 
                <Box sx={{mb:3, }}> 
                <Typography sx={{my:4, color:"#333", fontSize:"16px", fontWeight:600}}>Navigations</Typography>
                </Box> 


                    { footer_link1.map((item,id)=>( 

                        <Typography sx={{cursor:"pointer", color:"#333", lineHeight:2,
                         fontSize:"14px", "&:hover":{ color:"#D01B1B", }, }} key={id}>{item.display}</Typography> 

                        )) }
                 </Box> 
                 
                 <Box sx={{my:11, 
                 
                 [theme.breakpoints.down("sm")]:
                        {   position:"relative",
                            left:"200px",
                            bottom:"155px",
                            margin:theme.spacing(0,0,0,-7.5),
                            my:2.5 } }}> 
                 
                 { footer_link2.map((item,id)=>( 
                    
                    <Typography sx={{cursor:"pointer", color:"#333", lineHeight:2,
                     fontSize:"14px", "&:hover":{ color:"#D01B1B" }, }} key={id}>{item.display}</Typography> )) } 


                     </Box> 
                     
                     <Box sx={{my:11, 
                     [theme.breakpoints.down("sm")]:
                     {  height:10,
                        position:"relative",
                        bottom:"170px",
                        margin:theme.spacing(0,0,0,-7.5),
                        my:2.5 
                        }}}> 
                     
                     
                     { footer_link3.map((item,id)=>( <Typography sx={{cursor:"pointer", color:"#333", lineHeight:2, 
                     
                     fontSize:"14px", "&:hover":{ color:"#D01B1B" }, }}>{item.display}</Typography> )) } 

                     </Box> 
                     
                     {/* </FooterLinkBox> */} 
                     
                     </FooterBox> 
                     <div style={{border:"0.1px solid #EDE9E8", width:"82vw", marginTop:"28px", margin:"0 auto"}}/>
                     <Box sx={{display:"flex", alignItems:"center", justifyContent:"center",textAlign:"center",}}>
                     
                     

                     
                     
                     <p style={{color:"#808080", fontSize:"12px", position:"relative", top:"34px"}}>Copyright @ {new Date().getFullYear()} All rights reserved</p>
                     
                     </Box> 
                     
                     </Box> 
                     
                     ) } 
                     
                     export default Footer