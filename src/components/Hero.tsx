
import React from "react";
// Import MUI components individually to avoid bundling issues
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";

const Hero = () => {
  return (
    <Box 
      component="section" 
      id="home" 
      sx={{ 
        py: { xs: 8, md: 12 }, 
        background: "linear-gradient(to bottom, #ffffff, #fff8f0)" 
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Box sx={{ mb: 3 }}>
              <Typography 
                variant="h2" 
                component="h1" 
                sx={{ 
                  fontWeight: 700, 
                  fontSize: { xs: '2.5rem', md: '3rem', lg: '3.5rem' },
                  color: "#1f2937"
                }}
              >
                Ajude a transformar <Box component="span" sx={{ color: "#f97316" }}>vidas</Box>
              </Typography>
              
              <Typography 
                variant="body1" 
                sx={{ 
                  mt: 3, 
                  fontSize: '1.125rem', 
                  color: "#4b5563",
                  maxWidth: "32rem"
                }}
              >
                Adote um amigo de quatro patas e faça a diferença. Centenas de animais estão esperando por um lar amoroso.
              </Typography>
              
              <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
                <Button 
                  variant="contained" 
                  size="large"
                  sx={{ 
                    bgcolor: '#f97316', 
                    px: 4, 
                    py: 1.5,
                    fontSize: '1.125rem',
                    '&:hover': { bgcolor: '#ea580c' } 
                  }}
                >
                  Adote Agora
                </Button>
                <Button 
                  variant="outlined" 
                  size="large"
                  sx={{ 
                    borderColor: '#f97316', 
                    color: '#f97316', 
                    px: 4, 
                    py: 1.5,
                    fontSize: '1.125rem',
                    '&:hover': { 
                      borderColor: '#ea580c',
                      color: '#ea580c' 
                    } 
                  }}
                >
                  Saiba Mais
                </Button>
              </Box>
            </Box>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Box sx={{ position: 'relative' }}>
              <Box 
                sx={{ 
                  position: 'absolute',
                  width: { xs: '18rem', md: '24rem' },
                  height: { xs: '18rem', md: '24rem' },
                  borderRadius: '50%',
                  bgcolor: '#f97316',
                  opacity: 0.1,
                  top: '-1.5rem',
                  left: '-1.5rem',
                  zIndex: 0
                }}
              />
              <Box
                component="img"
                src="https://source.unsplash.com/photo-1582562124811-c09040d0a901"
                alt="Kitten looking for home"
                sx={{
                  width: '100%',
                  height: 'auto',
                  borderRadius: '1rem',
                  position: 'relative',
                  zIndex: 1,
                  boxShadow: 3
                }}
              />
              <Paper
                elevation={4}
                sx={{
                  position: 'absolute',
                  bottom: '-1rem',
                  right: '-1rem',
                  p: 2,
                  zIndex: 2,
                  borderRadius: 2
                }}
              >
                <Typography 
                  variant="h6" 
                  sx={{ 
                    color: '#f97316', 
                    fontWeight: 'bold' 
                  }}
                >
                  150+ Animais
                </Typography>
                <Typography variant="body2" sx={{ color: '#4b5563' }}>
                  Esperando um lar
                </Typography>
              </Paper>
            </Box>
          </Grid>
        </Grid>
        
        <Grid 
          container 
          spacing={3} 
          sx={{ mt: 10 }}
        >
          <Grid item xs={6} md={3}>
            <Paper
              elevation={2}
              sx={{
                p: 3,
                borderRadius: 2,
                textAlign: 'center'
              }}
            >
              <Typography 
                variant="h3" 
                component="h3" 
                sx={{ 
                  fontWeight: 'bold', 
                  color: '#f97316' 
                }}
              >
                250+
              </Typography>
              <Typography variant="body1" sx={{ color: '#4b5563', mt: 1 }}>
                Adoções realizadas
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={6} md={3}>
            <Paper
              elevation={2}
              sx={{
                p: 3,
                borderRadius: 2,
                textAlign: 'center'
              }}
            >
              <Typography 
                variant="h3" 
                component="h3" 
                sx={{ 
                  fontWeight: 'bold', 
                  color: '#f97316' 
                }}
              >
                15+
              </Typography>
              <Typography variant="body1" sx={{ color: '#4b5563', mt: 1 }}>
                Parceiros
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={6} md={3}>
            <Paper
              elevation={2}
              sx={{
                p: 3,
                borderRadius: 2,
                textAlign: 'center'
              }}
            >
              <Typography 
                variant="h3" 
                component="h3" 
                sx={{ 
                  fontWeight: 'bold', 
                  color: '#f97316' 
                }}
              >
                50+
              </Typography>
              <Typography variant="body1" sx={{ color: '#4b5563', mt: 1 }}>
                Voluntários
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={6} md={3}>
            <Paper
              elevation={2}
              sx={{
                p: 3,
                borderRadius: 2,
                textAlign: 'center'
              }}
            >
              <Typography 
                variant="h3" 
                component="h3" 
                sx={{ 
                  fontWeight: 'bold', 
                  color: '#f97316' 
                }}
              >
                100%
              </Typography>
              <Typography variant="body1" sx={{ color: '#4b5563', mt: 1 }}>
                Dedicação
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Hero;
