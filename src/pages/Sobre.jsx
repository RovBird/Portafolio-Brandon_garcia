import { Box, Typography, Card, Button } from "@mui/material"

function Sobre() {
    return(
        <Box sx={{backgroundColor:'#F5F0E6',display:'flex',justifyContent:'center', flexDirection:'column', alignItems:'center'}}/*Sobre mi*/>
            <Typography sx={{fontSize:'40px', fontWeight:'bold'}}>Sobre mi</Typography>
            
            <Box sx={{display:'flex'}}/*sobre-info*/>

                <Box sx={{height:'200px'}} component="img" src="./rovi.jpg"></Box>

                <Typography sx={{fontSize:'20px', marginLeft:'10px'}}>Mi nombre es Brandon Garcia Pineda<br/>
                Soy un ingeniero en desarrollo de software full stack<br/>
                experto en desarrollo de aplicaciones y sitios web completos<br/>
                Puedo tomar tus ideas y convertirlas en la solucion que necesitas<br/>
                </Typography>

            </Box>
        
            
        </Box>


    )
}
export default Sobre