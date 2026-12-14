import { Box, Typography, Card, Button } from "@mui/material"

function Proyectos() {
    return (
        <Box sx={{backgroundColor: '#1c1c1c', marginTop:'20px'}}/*Tecnologias*/>
            <Typography sx={{color:'#F5F0E6',fontSize:'40px', fontWeight:'bold', display:'flex',justifyContent:'center', flexDirection:'column', alignItems:'center'}}/*Titulo*/>
                Proyectos destacados
            </Typography>

            <Box sx={{display:'grid', gridTemplateColumns: 'repeat(3, 300px)', gap:'20px', alignItems:'center', justifyContent:'center'}}/*Tarjetas*/>

                <Box sx={{ borderRadius:'10px',boxShadow: '0px 2px 4px', height: '2    00px', maxWidth: '300px', maxHeight: '500px',backgroundColor:'#F5F0E6', borderRadius:'12px'}}/*Tarjeta 1*/>

                    <Box sx={{ height: '150px', width: '300px' }} component="img" src="./orange.png">

                    </Box>

                    <Typography sx={{fontWeight:'bold', fontSize:'20px'}}>
                        Clon de mercado libre
                    </Typography>

                    <Typography sx={{fontSize:'15px'}}>
                        Se realizo un clon de la pagina de mercado libre, 
                        landing page y menu con una apariencia y funcionalidad estandar
                    </Typography>

                    <Box sx={{ display: 'flex', gap:'10px',marginTop:'10px'}}/*Botones*/>
                        <Button sx={{backgroundColor:'#c54D00', color:'white', fontWeight:'bold', borderRadius:'12px'}}>React</Button>
                        <Button sx={{backgroundColor:'#c54D00', color:'white', fontWeight:'bold', borderRadius:'12px'}}>MUI</Button>
                    </Box>

                </Box>

                <Box sx={{ boxShadow: '0px 2px 4px', height: '2    00px', maxWidth: '300px', maxHeight: '500px',backgroundColor:'#F5F0E6', borderRadius:'12px' }}/*Tarjeta 1*/>

                    <Box sx={{ height: '150px', width: '300px' }} component="img" src="./orange.png">

                    </Box>

                    <Typography sx={{fontWeight:'bold', fontSize:'20px'}}>
                        Clon de Carls JR
                    </Typography>

                    <Typography sx={{fontSize:'15px'}}>
                        Se desarrollo un clon de la pagina de mercado libre, incluyendo todos los submenus y base de datos
                    </Typography>

                    <Box sx={{ display: 'flex', gap:'10px',marginTop:'10px'}}/*Botones*/>
                        <Button sx={{backgroundColor:'#c54D00', color:'white', fontWeight:'bold', borderRadius:'12px'}}>React</Button>
                        <Button sx={{backgroundColor:'#c54D00', color:'white', fontWeight:'bold', borderRadius:'12px'}}>MUI</Button>
                    </Box>

                </Box>

                <Box sx={{ boxShadow: '0px 2px 4px', height: '2    00px', maxWidth: '300px', maxHeight: '500px', backgroundColor:'#F5F0E6', borderRadius:'12px'}}/*Tarjeta 1*/>

                    <Box sx={{ height: '150px', width: '300px' }} component="img" src="./orange.png">

                    </Box>

                    <Typography sx={{fontWeight:'bold', fontSize:'20px'}}>
                        Sistema de lavanderia
                    </Typography>

                    <Typography sx={{fontSize:'15px'}}>
                        Se desarrollo un sistema completo de gestion de usuarios y pedidos de lavanderia con gestion de roles
                    </Typography>

                    <Box sx={{ display: 'flex', gap:'10px',marginTop:'10px'}}/*Botones*/>
                        <Button sx={{backgroundColor:'#c54D00', color:'white', fontWeight:'bold', borderRadius:'12px'}}>React</Button>
                        <Button sx={{backgroundColor:'#c54D00', color:'white', fontWeight:'bold', borderRadius:'12px'}}>MUI</Button>
                    </Box>

                </Box>

                <Box sx={{ boxShadow: '0px 2px 4px', height: '2    00px', maxWidth: '300px', maxHeight: '500px',backgroundColor:'#F5F0E6', borderRadius:'12px'}}/*Tarjeta 1*/>

                    <Box sx={{ height: '150px', width: '300px' }} component="img" src="./orange.png">

                    </Box>

                    <Typography sx={{fontWeight:'bold', fontSize:'20px'}}>
                        Inventario de computo
                    </Typography>

                    <Typography sx={{fontSize:'15px'}}>
                        Se desarrollo el sistema de inventario de un laboratorio de computo, con gestion de roles y estados
                    </Typography>

                    <Box sx={{ display: 'flex', gap:'10px',marginTop:'10px'}}/*Botones*/>
                        <Button sx={{backgroundColor:'#c54D00', color:'white', fontWeight:'bold', borderRadius:'12px'}}>React</Button>
                        <Button sx={{backgroundColor:'#c54D00', color:'white', fontWeight:'bold', borderRadius:'12px'}}>MUI</Button>
                    </Box>

                </Box>

                <Box sx={{ boxShadow: '0px 2px 4px', height: '2    00px', maxWidth: '300px', maxHeight: '500px', backgroundColor:'#F5F0E6', borderRadius:'12px'}}/*Tarjeta 1*/>

                    <Box sx={{ height: '150px', width: '300px' }} component="img" src="./orange.png">

                    </Box>

                    <Typography sx={{fontWeight:'bold', fontSize:'20px'}}>
                        Pagina de desarrollo web
                    </Typography>

                    <Typography sx={{fontSize:'15px'}}>
                        Se desarrollo la landing page de una empresa de desarrollo de aplicaciones y software
                    </Typography>

                    <Box sx={{ display: 'flex', gap:'10px',marginTop:'10px'}}/*Botones*/>
                        <Button sx={{backgroundColor:'#c54D00', color:'white', fontWeight:'bold', borderRadius:'12px'}}>React</Button>
                        <Button sx={{backgroundColor:'#c54D00', color:'white', fontWeight:'bold', borderRadius:'12px'}}>MUI</Button>
                    </Box>

                </Box>

                <Box sx={{ boxShadow: '0px 2px 4px', height: '2    00px', maxWidth: '300px', maxHeight: '500px',backgroundColor:'#F5F0E6', borderRadius:'12px' }}/*Tarjeta 1*/>

                    <Box sx={{ height: '150px', width: '300px' }} component="img" src="./orange.png">

                    </Box>

                    <Typography sx={{fontWeight:'bold', fontSize:'20px'}}>
                        Tester de contraseñas
                    </Typography>

                    <Typography sx={{fontSize:'15px'}}>
                        Se desarrollo un sistema que analiza las contraseñas y mide su seguridad en base a metricas estadar en seguridad
                    </Typography>

                    <Box sx={{ display: 'flex', gap:'10px',marginTop:'10px'}}/*Botones*/>
                        <Button sx={{backgroundColor:'#c54D00', color:'white', fontWeight:'bold', borderRadius:'12px'}}>React</Button>
                        <Button sx={{backgroundColor:'#c54D00', color:'white', fontWeight:'bold', borderRadius:'12px'}}>MUI</Button>
                    </Box>

                </Box>

            </Box>


        </Box>



    )
}
export default Proyectos