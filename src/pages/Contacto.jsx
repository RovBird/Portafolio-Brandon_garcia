import { Box, Typography, Card, Button } from "@mui/material"

function Contacto() {
    return (
        <Box sx={{marginTop:'20px'}}/*Contacto*/>
            <Typography>Contacto</Typography>
            <Typography>¿Tienes un proyecto en mente? Hablemos!</Typography>

                <Box sx={{display:'flex',gap:'10px'}}>
                    <Box /*campos-contacto*/>
                        <Box sx={{display:'flex', gap:'10px'}}>
                            <input type="text" placeholder="Nombre"/>
                            <input type="text" placeholder="Email"/>
                        </Box>
                        
                        <input type="Mensaje" placeholder="Mensaje"/>

                        <Button>Contactar</Button>
                    </Box>

                    <Box>
                        <Typography>Redes profesionales</Typography>
                        <Typography>Linkedin</Typography>
                        <Typography>Github</Typography>
                    </Box>
                </Box>        
        </Box>


    )
}
export default Contacto