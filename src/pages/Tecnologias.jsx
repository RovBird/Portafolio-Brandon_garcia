import { Box, Typography,Card} from "@mui/material"

function Tecnologias() {
    return(
        <Box sx={{backgroundColor: '#F5F0E6',marginTop:'20px'}}/*Tecnologias-seccion*/>
            <Typography sx={{display:'flex',color:'black',fontWeight:'bold',fontSize:'40px',justifyContent:'center'}}>Tecnologias</Typography>

            <Box sx={{display:'grid', gridTemplateColumns: 'repeat(3, 150px)', gap:'20px', alignItems:'center', justifyContent:'center', marginTop:'10px'}}/*Iconos-tecnologias*/>

                <Card sx={{display:'flex',flexDirection:'column',maxWidth:'200px',maxHeight:'250px',height:'150px', justifyContent:'center', alignItems:'center'}}>
                    <Box /*imagen-tarjeta*/component="img" src="./react.png" sx={{height:'80px',width:'80px'}}></Box>
                    <Box /*Nombre tecnologia*/sx={{display:'flex',alignItems:'center'}}><Typography sx={{fontSize:'30px',fontWeight:'bold'}}>React</Typography></Box>
                </Card>

                <Card sx={{display:'flex',flexDirection:'column',maxWidth:'200px',maxHeight:'250px',height:'150px', justifyContent:'center', alignItems:'center'}}>
                    <Box /*imagen-tarjeta*/component="img" src="./php.png" sx={{height:'80px',width:'80px'}}></Box>
                    <Box /*Nombre tecnologia*/sx={{display:'flex',alignItems:'center'}}><Typography sx={{fontSize:'30px',fontWeight:'bold'}}>PHP</Typography></Box>
                </Card>

                <Card sx={{display:'flex',flexDirection:'column',maxWidth:'200px',maxHeight:'250px',height:'150px', justifyContent:'center', alignItems:'center'}}>
                    <Box /*imagen-tarjeta*/component="img" src="./mysql.png" sx={{height:'80px',width:'80px'}}></Box>
                    <Box /*Nombre tecnologia*/sx={{display:'flex',alignItems:'center'}}><Typography sx={{fontSize:'30px',fontWeight:'bold'}}>MySQL</Typography></Box>
                </Card>

                <Card sx={{display:'flex',flexDirection:'column',maxWidth:'200px',maxHeight:'250px',height:'150px', justifyContent:'center', alignItems:'center'}}>
                    <Box /*imagen-tarjeta*/component="img" src="./html.png" sx={{height:'80px',width:'80px'}}></Box>
                    <Box /*Nombre tecnologia*/sx={{display:'flex',alignItems:'center'}}><Typography sx={{fontSize:'30px',fontWeight:'bold'}}>HTML</Typography></Box>
                </Card>

                <Card sx={{display:'flex',flexDirection:'column',maxWidth:'200px',maxHeight:'250px',height:'150px', justifyContent:'center', alignItems:'center'}}>
                    <Box /*imagen-tarjeta*/component="img" src="./css.png" sx={{height:'80px',width:'80px'}}></Box>
                    <Box /*Nombre tecnologia*/sx={{display:'flex',alignItems:'center'}}><Typography sx={{fontSize:'30px',fontWeight:'bold'}}>CSS</Typography></Box>
                </Card>
                
                <Card sx={{display:'flex',flexDirection:'column',maxWidth:'200px',maxHeight:'250px',height:'150px', justifyContent:'center', alignItems:'center'}}>
                    <Box /*imagen-tarjeta*/component="img" src="./python.png" sx={{height:'80px',width:'80px'}}></Box>
                    <Box /*Nombre tecnologia*/sx={{display:'flex',alignItems:'center'}}><Typography sx={{fontSize:'30px',fontWeight:'bold'}}>Python</Typography></Box>
                </Card>
                
            </Box>
        </Box>
    
    )
}
export default Tecnologias