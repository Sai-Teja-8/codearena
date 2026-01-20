import React, { useState } from 'react';
import { 
  Box, Typography, TextField, Table, TableBody, TableCell, 
  TableHead, TableRow, Button, Select, MenuItem, Container, 
  InputAdornment, TableContainer, Paper 
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import Header from '../components/Header';

const Coding = () => {
  const [language, setLanguage] = useState('Language ...');

  const questions = Array(6).fill({
    summary: 'The Library\'s Fine Calculator Story: Alice manages the local library and wants a way to calculate...',
    testCases: 3,
    language: 'Python'
  });

  return (
    <Box sx={{ bgcolor: '#fff', minHeight: '100vh' }}>
      <Header />
      
      <Container maxWidth="lg" sx={{ mt: 6, mb: 6 }}>
        {/* Two-Tone Title */}
        <Typography variant="h3" fontWeight="bold" textAlign="center" gutterBottom>
          <span style={{ color: '#E41F3A' }}>Coding</span> <span style={{ color: '#2E3192' }}>Questions</span>
        </Typography>

        {/* Search and Language Filter Row */}
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          gap: 2, 
          mt: 4, 
          mb: 4 
        }}>
          <TextField 
            placeholder="Search ..." 
            variant="outlined"
            size="small"
            fullWidth
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{ maxWidth: '70%' }}
          />
          <Select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            size="small"
            sx={{ width: '25%' }}
          >
            <MenuItem value="Language ...">Language ...</MenuItem>
            <MenuItem value="Python">Python</MenuItem>
            <MenuItem value="Java">Java</MenuItem>
          </Select>
        </Box>

        {/* Styled Table */}
        <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #ddd' }}>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: '#333' }}>
                <TableCell sx={{ color: '#fff', fontWeight: 'bold', textAlign: 'center' }}>Question Summary</TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 'bold', textAlign: 'center' }}>Test Case Count</TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 'bold', textAlign: 'center' }}>Language</TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 'bold', textAlign: 'center' }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {questions.map((q, index) => (
                <TableRow key={index} sx={{ '&:nth-of-type(odd)': { bgcolor: '#fff' } }}>
                  <TableCell sx={{ borderRight: '1px solid #ddd', maxWidth: 400 }}>
                    {q.summary}
                  </TableCell>
                  <TableCell sx={{ borderRight: '1px solid #ddd', textAlign: 'center' }}>
                    {q.testCases}
                  </TableCell>
                  <TableCell sx={{ borderRight: '1px solid #ddd', textAlign: 'center' }}>
                    {q.language}
                  </TableCell>
                  <TableCell sx={{ textAlign: 'center' }}>
                    <Button 
                      variant="contained" 
                      // We keep the icon, but we will style the button to stack it
                      startIcon={<LightbulbIcon sx={{ mb: 0.5 }} />}
                      sx={{ 
                        bgcolor: '#E41F3A', 
                        textTransform: 'none',
                        borderRadius: '8px',
                        px: 3,
                        py: 1, // Added padding for better height
                        display: 'flex',
                        flexDirection: 'column', // Stacks icon on top of text
                        alignItems: 'center',    // Centers horizontally
                        justifyContent: 'center', // Centers vertically
                        '&:hover': { bgcolor: '#c61a32' },
                        // This part is crucial: it targets the internal icon container
                        '& .MuiButton-startIcon': {
                          margin: 0, // Removes the default side margin
                        }
                      }}
                    >
                      Solve
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Container>
    </Box>
  );
};

export default Coding;