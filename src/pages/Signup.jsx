import React, { useState, useContext } from 'react';
import { Box, Typography, TextField, Button, Grid, Container } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { AuthContext } from '../components/AuthContext';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === confirmPassword) {
      signup(email, name, password);
      navigate('/');
    } else {
      alert('Passwords do not match');
    }
  };

  const inputStyles = {
    '& .MuiOutlinedInput-root': {
      borderRadius: '8px',
      backgroundColor: '#F3F4F6',
      '& fieldset': { border: 'none' },
    },
    '& .MuiInputBase-input::placeholder': {
      fontSize: '0.9rem',
      color: '#888',
    },
    mt: 2,
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#fff', overflowX: 'hidden' }}>
      <Header />
      <Container maxWidth="lg" sx={{ mt: 10 }}>
        <Grid container spacing={2} alignItems="center">
          
          {/* Left Side: Form Content */}
          <Grid item xs={12} md={6} sx={{ px: { md: 5 } }}>
            <Box sx={{ textAlign: 'center', maxWidth: 400, mx: 'auto' }}>
              <Typography variant="h4" fontWeight="800" gutterBottom>
                Create an account
              </Typography>
              <Typography variant="body2" color="textSecondary" sx={{ mb: 4 }}>
                its easy! just take a minute and provide the details
              </Typography>

              <form onSubmit={handleSubmit}>
                <TextField fullWidth placeholder="Email or Phone" value={email} onChange={(e) => setEmail(e.target.value)} sx={inputStyles} />
                <TextField fullWidth placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} sx={inputStyles} />
                <TextField fullWidth placeholder="Create Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} sx={inputStyles} />
                <TextField fullWidth placeholder="Confirm Password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} sx={inputStyles} />
                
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
                    fontWeight: 'bold'
                  }}
                >
                  Signup
                </Button>
              </form>

              <Typography variant="body2" sx={{ mt: 3, fontWeight: 600 }}>
                Already Have An Account? <Link to="/login" style={{ color: '#FF4D4D', textDecoration: 'none' }}>Login</Link>
              </Typography>
            </Box>
          </Grid>

          {/* Right Side: Visual Image Section */}
          <Grid item xs={12} md={6} sx={{ display: 'flex', justifyContent: 'center', mt: { xs: 5, md: 0 } }}>
            <Box sx={{ position: 'relative', width: '100%', maxWidth: 450, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              
              {/* The Blue Border Blob */}
              <Box sx={{
                position: 'absolute',
                width: '105%',
                height: '105%',
                bgcolor: '#3F51B5',
                borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
                zIndex: 0,
              }} />

              {/* The Red Inner Blob */}
              <Box sx={{
                position: 'absolute',
                width: '90%',
                height: '90%',
                bgcolor: '#E91E63',
                borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
                zIndex: 1,
              }} />

              {/* The Hero Image */}
              <Box
                component="img"
                src="/images/HeroImage.png" // Ensure this path is correct in your 'public' folder
                alt="Signup Illustration"
                sx={{
                  width: '90%',
                  height: 'auto',
                  position: 'relative',
                  zIndex: 2,
                  filter: 'drop-shadow(0px 10px 20px rgba(0,0,0,0.2))'
                }}
              />
            </Box>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
};

export default Signup;