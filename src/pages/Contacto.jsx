import { Box, Typography, Card, Button } from "@mui/material"

function Contacto() {
    return (
        <Box sx={{marginTop:'20px',backgroundColor:'#F5F0E6'}}/*Contacto*/>

            <Box sx={{display:'flex',justifyContent:'center', flexDirection:'column', alignItems:'center'}}>

            <Typography sx={{fontSize:'30px', fontWeight:'bold'}}>Contacto</Typography>
            <Typography sx={{fontSize:'20px', fontWeight:'bold'}}>¿Tienes un proyecto en mente? Hablemos!</Typography>
            
            </Box>
                <Box sx={{display:'flex',alignItems:'center', justifyContent:'center',gap:'10px'}}>
                    
                    <Box sx={{marginTop:'20px'}}/*campos-contacto*/>

                        <Box sx={{display:'flex', gap:'10px'}}>
                            <input type="text" placeholder="Nombre"/>
                            <input type="text" placeholder="Email"/>
                        </Box>

                        <Box>
                            <input type="text" placeholder="Mensaje"/>
                        </Box>
                        
                        <Button sx={{backgroundColor:'#c54D00', color:'white', fontWeight:'bold', marginTop:'10px', borderRadius:'10px', width:'380px'}}>Contactar</Button>
                    </Box>

                    <Box sx={{marginLeft:'20px'}}>
                        <Typography sx={{fontWeight:'bold'}}>Redes profesionales</Typography>

                        <Box sx={{display:'flex',marginTop:'10px', gap:'5px'}}>
                            <Box component="img" src="./linkedin.svg" sx={{height:'20px', width:'20px'}}></Box>
                            <Typography sx={{fontWeight:'bold'}}>Linkedin</Typography>
                        </Box>

                        <Box sx={{display:'flex',marginTop:'10px', gap:'5px'}}>
                            <Box component="img" src="./github.svg" sx={{height:'20px', width:'20px'}}></Box>
                            <Typography sx={{fontWeight:'bold'}}>Github</Typography>
                        </Box>                        
                    </Box>
                </Box>        
        </Box>


    )
}
export default Contacto