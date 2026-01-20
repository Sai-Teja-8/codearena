import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Box, Typography, TextField, Button, Grid, Container } from '@mui/material';
import Header from '../components/Header';
import { AuthContext } from '../components/AuthContext';

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    login(); 
    navigate('/');
  };

  const inputStyles = {
    '& .MuiOutlinedInput-root': {
      borderRadius: '8px',
      backgroundColor: '#F3F4F6',
      '& fieldset': { border: 'none' },
    },
    '& .MuiInputBase-input::placeholder': {
      fontSize: '0.85rem',
      color: '#888',
    },
    mt: 2,
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#fff' }}>
      <Header />
      <Container maxWidth="lg" sx={{ mt: { xs: 4, md: 10 } }}>
        <Grid container spacing={4} alignItems="center">
          
          {/* Left Side: Login Form */}
          <Grid item xs={12} md={6} sx={{ px: { md: 2 } }}>
            <Box sx={{ textAlign: 'center', maxWidth: 500, mx: 'auto' }}>
              <Typography 
                variant="h4" 
                fontWeight="800" 
                sx={{ 
                  mb: 1, 
                  whiteSpace: 'nowrap', // Forces text into a single line
                  fontSize: { xs: '1.8rem', sm: '2.1rem', md: '2.4rem' } // Responsive sizing
                }}
              >
                Login to your account
              </Typography>
              <Typography variant="body1" color="textSecondary" sx={{ mb: 4 }}>
                its easy! just take a minute and provide the details
              </Typography>

              <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 400, mx: 'auto' }}>
                <TextField 
                  fullWidth 
                  placeholder="Email or Phone" 
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                  sx={inputStyles} 
                />
                <TextField 
                  fullWidth 
                  placeholder="Password" 
                  type="password" 
                  value={password} 
                  onChange={e => setPassword(e.target.value)} 
                  sx={inputStyles} 
                />
                
                <Button
                  fullWidth
                  variant="contained"
                  type="submit"
                  sx={{ 
                    mt: 3, 
                    py: 1.2, 
                    borderRadius: '8px', 
                    backgroundColor: '#3F51B5', 
                    textTransform: 'none',
                    fontWeight: 'bold',
                    fontSize: '1rem',
                    '&:hover': { backgroundColor: '#303f9f' }
                  }}
                >
                  Login
                </Button>
              </Box>

              <Typography variant="body2" sx={{ mt: 3, fontWeight: 600 }}>
                Didn't Have An Account? <Link to="/signup" style={{ color: '#FF4D4D', textDecoration: 'none' }}>Signup</Link>
              </Typography>
            </Box>
          </Grid>

          {/* Right Side: Hero Image with Wavy Shapes */}
          <Grid item xs={12} md={6} sx={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
             <Box sx={{ position: 'relative', width: '100%', maxWidth: 450, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Box sx={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                bgcolor: '#3F51B5',
                borderRadius: '42% 58% 70% 30% / 45% 45% 55% 55%',
                zIndex: 0,
              }} />

              <Box sx={{
                position: 'absolute',
                width: '85%',
                height: '85%',
                bgcolor: '#E91E63',
                borderRadius: '42% 58% 70% 30% / 45% 45% 55% 55%',
                zIndex: 1,
              }} />

              <Box
                component="img"
                src="/images/HeroImage.png" 
                alt="Login Hero"
                sx={{
                  width: '95%',
                  height: 'auto',
                  position: 'relative',
                  zIndex: 2,
                }}
              />
            </Box>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
};

export default Login;