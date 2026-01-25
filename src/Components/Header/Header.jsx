import React from 'react';
import {Box, Typography, Container} from '@mui/material';
import {styled} from '@mui/system';
import logo from '../../assets/logo.png';
import {useTheme} from '@mui/material/styles';
import PhoneIcon from '@mui/icons-material/Phone';
import {Drawer,
        List,
        ListItem,
        ListItemButton,
        ListItemIcon,
        ListItemText
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import {useState} from 'react';
import HomeIcon from '@mui/icons-material/Home'
import MiscellaneousServicesIcon from '@mui/icons-material/MiscellaneousServices';
import InfoIcon from '@mui/icons-material/Info';
import ContactsIcon from '@mui/icons-material/Contacts';
import TaskIcon from '@mui/icons-material/Task';
import {useNavigate} from 'react-router-dom';

const Header =()=>{

    const navigate = useNavigate()

    const theme = useTheme()

    const [mobileMenu, setMobileMenu] = useState({right:false})

    const toggleDrawer =(anchor, open)=>(event)=>{
        if (event.type === "keydown" && (event.type === 'Tab' || event.type === "Shift" )){

            return ;
        }
        setMobileMenu({...mobileMenu, [anchor]:open})
        }


        const list = (anchor)=>(
            <Box sx={{width:anchor === "top" || anchor === "bottom" ? "auto" :250}}
            role="presentation"
            onClick={toggleDrawer(anchor, false)}
            onKeyDown={toggleDrawer(anchor, false)}
            >

            <List>
            {
    nav_title.map((item, index)=>(
            <ListItem key={index} onClick={()=>navigate(item.path)} disablePadding>
                <ListItemButton>
                {
                    index === 0 && <HomeIcon/>
                                   
                }
                {
                    index === 1 && <TaskIcon/>
                }
                {
                    index === 2 && <MiscellaneousServicesIcon/>
                }
                {
                    index === 3 && <InfoIcon/>
                }
                {
                    index === 4 && <ContactsIcon/>
                }
                    <ListItemIcon>
                        <ListItemText sx={{ml:theme.spacing(2)}} primary={item.display}/>
                    </ListItemIcon>
                </ListItemButton>
            </ListItem>
        ))
    }

            </List>

            </Box>
        )

    const NavBarBox =styled(Box)(({theme})=>({
     display:"flex",
     justifyContent:"start",
     alignItems:"center",
     margin:theme.spacing(4,10),
     gap:theme.spacing(5),
     position:"relative",
     left:"54px",
     [theme.breakpoints.down("sm")]:{
        padding:theme.spacing(),
        height:"0.5rem"
     }
    }))

    const CustomMenuIcon = styled(MenuIcon)(({theme})=>({
        display:"none",
        [theme.breakpoints.down("sm")]:{
            display:"block",
            marginLeft:"148px",
            fontSize:"28px"
        }
    }))

    const LogoImage = styled("img")(({theme})=>({
        width:"8rem",
        height:"auto",
        marginBottom:theme.spacing(0.5),
        objectFit:"cover",
        cursor:"pointer",
        [theme.breakpoints.down("sm")]:{
            margin:theme.spacing(0,0,0,-16),
            width:"8rem",
        }
    }))

    const NavBarTitle = styled(Typography)(({theme})=>({
        fontSize:"14px",
        // color:"#808080",
        cursor:"pointer",
        "&:hover":{
            color:"#EC0909"
        },
        [theme.breakpoints.down("sm")]:{
            display:"none"
        }
    }))

    const CustomPhoneIcon = styled(PhoneIcon)(({theme})=>({
        color:"#EC0909",
        fontSize:"14px",
        margin:theme.spacing(0.4,0)
    }))

    const nav_title = [
        {
            path:"/", display:"Home", color:"#EC0909",
        },
        {
            path:"/projects", display:"Projects", color:"#808080",
        },
        {
            path:"/services", display:"Services", color:"#808080",
        },
        {
            path:"/about", display:"About", color:"#808080",
        },
        {
            path:"/contact", display:"Contact Us", color:"#808080"
        }

    ]

    return(
        <Box sx={{backgroundColor:"#FFF", marginBottom:"-24px"}}> 
        <Box>
            <NavBarBox>
           
            <LogoImage src={logo} alt="logoimage"/>
            <CustomMenuIcon onClick={toggleDrawer("right",true)}/>

            <Drawer
            anchor={"right"}
            open={mobileMenu["right"]}
            onClose={toggleDrawer("right",false)}
            >
                {list("right")}
            </Drawer>
            {nav_title.map((item)=>(
                <NavBarTitle sx={{color:item.color,}} onClick={()=>navigate(item.path)}>{item.display} </NavBarTitle>
            ))}
                 
            <Box sx={{display:"flex", gap:theme.spacing(1), ml:theme.spacing(40)}}>
                <CustomPhoneIcon/>
                   <Typography sx={{color:"#EC0909", fontSize:"14px",fontWeight:"600"}}>
                + 2 292 4392 327
            </Typography>
                  </Box>
         
            </NavBarBox>

             
      
            
        </Box>
        </Box>
    )
}


export default Header;