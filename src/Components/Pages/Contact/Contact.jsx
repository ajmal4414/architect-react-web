import React from 'react';
import {Box, Typography} from '@mui/material';
import {styled} from '@mui/system';
import contactImg from '../../../assets/contact.png';
import {useTheme} from '@mui/material/styles';
import Button from '@mui/material/Button';


const Contact = ()=>{

    const theme = useTheme()

    const data= [`Far far away, behind the word mountains, far from the countries \n Vokalia and Consonantia, there live the blind texts. Separated they live \n in Bookmarksgrove right at the coast of the Semantics, a large \n language ocean.`]

    const contact_sub_head= [`Far far away, behind the word mountains, far from the countries Vokalia \n and Consonantia, there live the blind texts.`]

    const ContactBox = styled(Box)(({theme})=>({
        display:"flex",
        justifyContent:"space-around",
        [theme.breakpoints.down("sm")]:{
            display:"flex",
            flexDirection:"column",
            alignItems:"center"
        }
    }))

    const ContactImage = styled("img")(({theme})=>({
            height:"85vh",
            width:"50vw",
        [theme.breakpoints.down("sm")]:{
            height:"50vh",
            width:"auto"
        }
        
    }))

    const ContactLabel = styled("label")(({theme})=>({
        color:"#333",
        fontSize:"14px",
        margin:theme.spacing(0,0,0.5,0),
        marginLeft:14
        
        
    }))

    const ContactInput = styled("input")(({theme})=>({
        width:"35vw",
        padding:theme.spacing(2,3),
        borderRadius:"25px",
        border:"1px solid transparent",
        // backgroundColor:"#FAFAFA"
        // backgroundColor:"#F2F2F2",
        backgroundColor:"#FCF8F8",
        [theme.breakpoints.down("sm")]:{
            width:"80vw"
        }
    }))

    const ContactTextArea = styled("textarea")(({theme})=>({
        width:"75vw",
        padding:theme.spacing(2,3),
        borderRadius:"7px",
        border:"1px solid transparent",
        // backgroundColor:"#FAFAFA"
        // backgroundColor:"#F2F2F2",
        backgroundColor:"#FCF8F8",
        [theme.breakpoints.down("sm")]:{
            width:"80vw"
        }
    }))

    const ContactButton = styled(Button)(({theme})=>({
        backgroundColor:"#D01B1B",
        color:"#FFF",
        margin:theme.spacing(2.4,0,0,12.5),
        padding:theme.spacing(1.7,2.5),
        fontFamily:"sans-serif",
        borderRadius:"2px",
        textTransform:"none",
        fontSize:"16px",
        "&:hover":{
            backgroundColor:"#FFF",
            color:"#D01B1B"
        },
        [theme.breakpoints.down("sm")]:{
            margin:theme.spacing(-18,0,0,-3)
        }
        
    }))
    return(
        <Box  sx={{
            padding:"40px",
            backgroundColor:"#fff",
            position:"relative",
            borderColor:"#D7D6D6",
            borderTop:"2.3px solid transparent",
            top:"35px"
            }}>
            <ContactBox>
                <Box sx={{margin:theme.spacing(8,4,2,8),
                          [theme.breakpoints.down("sm")]:{
                            margin:theme.spacing(3,2,4,3),
                            order:2
                          }  }}>
                    <Typography sx={{fontSize:"14px", color:"#D01B1B", textTransform:"uppercase", fontFamily:"sans-serif" ,letterSpacing:"1.5px", fontWeight:600}}>contact</Typography>
                    <Typography sx={{fontSize:"42px", fontWeight:600, fontFamily:"sans-serif", textTransform:"uppercase", my:1, color:"#313030",
                                        }}>contact us</Typography>
                    <Typography sx={{whiteSpace:"pre-line", fontSize:"14px", color:"#808080",
                                        [theme.breakpoints.down("sm")]:{
                                            whiteSpace:"normal",
                                            width:"95vw"
                                        }
                                    }}>{data}</Typography>
                </Box>
                <Box sx={{
                    position:"relative",mr:-9, 
                    bottom:38,
                    [theme.breakpoints.down("sm")]:{
                        order:1,
                        position:"relative",
                        bottom:35
                    }
                }}>
                    <ContactImage src={contactImg} alt="contactImg" />
                </Box>
            </ContactBox>


                <Box sx={{mt:9}}>
                    <Box sx={{display:"flex", flexDirection:"column", textAlign:"center",
                                [theme.breakpoints.down("sm")]:{
                                    display:"flex",
                                    flexDirection:"column"
                                }
                                }}>
                        <Typography sx={{color:"#313030", fontSize:"42px", fontWeight:600,  fontFamily:"sans-serif", textTransform:"uppercase", my:1,
                                            [theme.breakpoints.down("md")]:{
                                                fontSize:"38px"
                                            }
                                            }}>get in touch</Typography>
                        <Typography sx={{whiteSpace:"pre-line", color:"#808080", fontSize:"14px",
                                            [theme.breakpoints.down("sm")]:{
                                                whiteSpace:"normal",
                                                width:"93vw",
                                                margin:theme.spacing(0,0,0,-3)
                                            }
                                            }}>{contact_sub_head}</Typography>
                    </Box>
                    <Box sx={{mt:7}}>
                        <Box sx={{
                            [theme.breakpoints.down("sm")]:{
                              
                            }
                        }}>
                            <form>
                                <Box sx={{display:"flex", justifyContent:"space-around", margin:theme.spacing(0,11,0,11),
                                            [theme.breakpoints.down("sm")]:{
                                                display:"flex",
                                                flexDirection:"column",
                                                margin:theme.spacing(6,0,11,-3.4)
                                            }
                                            }}>
                                    <Box sx={{display:"flex", flexDirection:"column", gap:theme.spacing(1)}}>
                                        <ContactLabel htmlFor="name">Name</ContactLabel>
                                        <ContactInput type="text" name="text"/>
                                    </Box>
                                    <Box sx={{display:"flex", flexDirection:"column", gap:theme.spacing(1),
                                                [theme.breakpoints.down("sm")]:{
                                                    mt:2
                                                }
                                                }}>
                                        <ContactLabel htmlFor="Email">Email</ContactLabel>
                                        <ContactInput type="Email" name="email" />
                                    </Box>
                                </Box>
                                <Box sx={{display:"flex", justifyContent:"space-around",margin:theme.spacing(2,11,0,11), mt:1,
                                            [theme.breakpoints.down("sm")]:{
                                                display:"flex",
                                                flexDirection:"column",
                                                margin:theme.spacing(-9,0,11,-3.4)
                                            }
                                            }}>
                                <Box sx={{display:"flex", flexDirection:"column", mt:1,gap:theme.spacing(1)}}>
                                    <ContactLabel htmlFor="Phone">Phone</ContactLabel>
                                    <ContactInput type="text" name="text"/>
                                </Box>
                                <Box sx={{display:"flex", flexDirection:"column", mt:1, gap:theme.spacing(1)}}>
                                    <ContactLabel htmlFor="Subject">Subject</ContactLabel>
                                    <ContactInput type="text" name="text"/>
                                </Box>
                                </Box>
                                <Box>
                                <Box sx={{display:"flex", flexDirection:"column", margin:theme.spacing(2,13.4,0,12.4),gap:theme.spacing(1),
                                            [theme.breakpoints.down("sm")]:{
                                                margin:theme.spacing(-9,0,13.4,-3.4)
                                            }
                                            }}>
                                    <ContactLabel htmlFor="message">Message</ContactLabel>
                                    <ContactTextArea type="text" rows="9" column="3" />
                                </Box>

                                <ContactButton>Send message</ContactButton>
                                </Box>
                            </form>
                        </Box>
                    </Box>
                </Box>

        </Box>
    )
}


export default Contact;