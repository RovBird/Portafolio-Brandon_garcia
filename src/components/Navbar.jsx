import { useState } from 'react'
import { 
  AppBar, Toolbar, Typography, Box, IconButton, 
  Drawer, List, ListItem, ListItemButton, ListItemText, 
  Button, useMediaQuery, useTheme 
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'

const sections = [
  { id: 'hero', label: 'Inicio' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'tecnologias', label: 'Tecnologías' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'contacto', label: 'Contacto' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setOpen(false)
  }

  return (
    <AppBar position="fixed" sx={{ bgcolor: '#111', boxShadow: 'none', zIndex: 100 }}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Typography variant="h6" sx={{ color: '#e8622a', fontWeight: 700, cursor: 'pointer' }} onClick={() => scrollToSection('hero')}>
          Brandon García
        </Typography>

        {!isMobile && (
          <Box sx={{ display: 'flex', gap: 2 }}>
            {sections.map((s) => (
              <Button key={s.id} onClick={() => scrollToSection(s.id)} sx={{ color: '#fff' }}>
                {s.label}
              </Button>
            ))}
          </Box>
        )}

        {isMobile && (
          <IconButton color="inherit" onClick={() => setOpen(true)}>
            <MenuIcon />
          </IconButton>
        )}
      </Toolbar>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 250, bgcolor: '#111', height: '100%' }} role="presentation">
          <List>
            {sections.map((s) => (
              <ListItem key={s.id} disablePadding>
                <ListItemButton onClick={() => scrollToSection(s.id)}>
                  <ListItemText primary={s.label} sx={{ color: '#fff' }} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  )
}

export default Navbar