import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation(); 

  // Function to determine styles based on active route
  const getButtonStyle = (path) => {
    const isActive = location.pathname === path;
    
    return {
      color: isActive ? '#1a237e' : '#555', // Dark blue if active, gray if not
      fontWeight: isActive ? 'bold' : '500',
      mx: 1,
      textTransform: 'none',
      position: 'relative',
      '&::after': {
        content: '""',
        position: 'absolute',
        bottom: '4px', // Adjust height position
        left: '10%',
        width: isActive ? '80%' : '0%', // ONLY 80% if isActive is true
        height: '3px',
        bgcolor: '#f44336', // Red underline
        transition: 'width 0.3s ease-in-out', // Smooth transition when switching tabs
        borderRadius: '2px',
      },
      '&:hover': {
        bgcolor: 'transparent', // Removes the default MUI gray hover circle
        color: '#1a237e',
      }
      // Removed the hover::after part so it doesn't underline just by pointing
    };
  };

  return (
    <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: '1px solid #eee' }}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Typography variant="h6" sx={{ color: '#FF0000', display: 'flex', alignItems: 'center', fontWeight: 'bold' }}>
          <img src="/images/Logo.png" alt="Logo" className="Logo" style={{ marginRight: '8px' }}/>
          CodeArena
        </Typography>
        
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Button sx={getButtonStyle('/')} component={Link} to="/">Home</Button>
          <Button sx={getButtonStyle('/about')} component={Link} to="/">About Us</Button>
          <Button sx={getButtonStyle('/coding')} component={Link} to="/coding">Coding</Button>
          <Button sx={getButtonStyle('/mcqs')} component={Link} to="/mcqs">MCQ's</Button>
          
          <Box sx={{ ml: 2 }}>
            <Button variant="contained" component={Link} to="/signup" sx={{ mx: 1, bgcolor: '#1a237e', color: 'white' }}>
              Signup
            </Button>
            <Button variant="contained" component={Link} to="/login" sx={{ bgcolor: '#1a237e', color: 'white' }}>
              Login
            </Button>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;