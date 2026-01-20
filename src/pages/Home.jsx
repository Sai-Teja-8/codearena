import React from 'react';
import { Box, Typography, Grid, Card, CardContent, Button, Container } from '@mui/material';
import Header from '../components/Header';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';

// Custom Colors
const COLORS = {
  primaryBlue: '#1a237e',
  accentRed: '#f44336',
  lightGray: '#f5f5f5',
  darkBlue: '#0a102b',
  subscriptionBlue: '#3f51b5',
};

const Home = () => {
  return (
    <Box sx={{ flexGrow: 1, bgcolor: 'white', overflowX: 'hidden' }}>
      <Header />

      {/* --- HERO SECTION --- */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container alignItems="center" spacing={4}>
          <Grid item xs={12} md={6}>
            <Typography variant="h3" fontWeight="bold" color={COLORS.primaryBlue} gutterBottom>
              Where <span style={{ color: COLORS.accentRed }}>Skills</span> are Sharpened and <br />
              <span style={{ color: COLORS.accentRed }}>Code</span> Comes to Life
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary' }}>
              Master coding through real-time challenges and peer collaboration.
            </Typography>
            <Button variant="contained" sx={{ bgcolor: COLORS.primaryBlue, px: 4, py: 1.5, '&:hover': { bgcolor: '#0d145a' } }}>
              Get Started
            </Button>
          </Grid>
          <Grid item xs={12} md={6} sx={{ textAlign: 'center' }}>
            <Box sx={{ position: 'relative', display: 'inline-block' }}>
              <Box sx={{ 
                position: 'absolute', top: '10%', left: '10%', width: '100%', height: '100%', 
                bgcolor: COLORS.accentRed, borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%', zIndex: 0 
              }} />
              <img 
                src="/images/HeroImage.png" className="hero-image" 
                alt="Hero" 
                style={{ position: 'relative', zIndex: 1, borderRadius: '20px', maxWidth: '100%' }} 
              />
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* --- FEATURE HIGHLIGHTS --- */}
      <Box sx={{ bgcolor: COLORS.lightGray, py: 8 }}>
        <Container>
          <Typography variant="h4" textAlign="center" fontWeight="bold" mb={6}>
            Feature <span style={{ color: COLORS.accentRed }}>Highlights</span>
          </Typography>
          <Grid container spacing={3} justifyContent="center">
            {[
              { title: 'Solution Walkthroughs', desc: 'See multiple approaches to each coding challenge.', icon: '/images/Bulb Image.png' },
              { title: 'Real-Time Feedback', desc: 'Get immediate feedback as you code, along with hints.', icon: '/images/Time.png' },
              { title: 'Adaptive Learning Paths', desc: 'Follow personalized learning paths.', icon: '/images/Save.png' }
            ].map((feature, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card sx={{ 
                  p: 2, height: '100%', border: `2px solid ${COLORS.accentRed}`, transition: 'all 0.3s ease',
                  '&:hover': { transform: 'translateY(-5px)', borderColor: COLORS.primaryBlue } 
                }}>
                  <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                    <Box sx={{ 
                      mb: 2, bgcolor: COLORS.accentRed, width: 60, height: 60, borderRadius: '12px',
                      display: 'flex', justifyContent: 'center', alignItems: 'center', transition: '0.3s',
                      '&:hover': { bgcolor: COLORS.primaryBlue }
                    }}>
                      <img src={feature.icon} alt={feature.title} style={{ width: '35px', height: '35px', objectFit: 'contain' }} />
                    </Box>
                    <Typography variant="h6" fontWeight="bold" gutterBottom>{feature.title}</Typography>
                    <Typography variant="body2" color="text.secondary">{feature.desc}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* --- TESTIMONIALS SECTION --- */}
      <Box sx={{ bgcolor: COLORS.primaryBlue, py: 15, color: 'white', position: 'relative', overflow: 'hidden' }}>
        <Box sx={{ position: 'absolute', right: '-100px', top: '10%', width: 500, height: 500, bgcolor: COLORS.accentRed, borderRadius: '50%', zIndex: 0 }} />
        <Container sx={{ position: 'relative', zIndex: 1 }}>
          <Typography variant="h3" textAlign="center" fontWeight="bold" mb={12}>What Our Students Say</Typography>
          <Grid container spacing={6}>
            {[0, 1, 2].map((i) => (
              <Grid item xs={12} md={4} key={i} sx={{ mt: { md: i * 8 }, mb: { xs: 4, md: 0 } }}>
                <Box sx={{ position: 'relative', maxWidth: 350, mx: 'auto' }}>
                  <Box sx={{ bgcolor: COLORS.accentRed, borderRadius: '4px 4px 0 0', p: '10px 15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', ml: 6 }}>
                    <Box sx={{ ml: 3 }}>
                      <Typography variant="subtitle2" fontWeight="bold">Nutan Sai</Typography>
                      <Typography variant="caption">Student</Typography>
                    </Box>
                    <Box sx={{ textAlign: 'right' }}>
                      <Typography sx={{ color: '#ffeb3b', fontSize: '0.8rem' }}>★★★★★</Typography>
                      <Typography sx={{ fontSize: '0.6rem', textTransform: 'uppercase' }}>Testimonial</Typography>
                    </Box>
                  </Box>
                  <Box component="img" src="/images/student.png" sx={{ width: 80, height: 80, position: 'absolute', top: -10, left: -10, borderRadius: '4px', bgcolor: '#ccc', zIndex: 2, boxShadow: 4 }} />
                  <Card sx={{ borderRadius: '0 0 4px 4px', boxShadow: 10 }}>
                    <CardContent sx={{ pt: 5, px: 3 }}>
                      <Typography variant="body2" color="text.secondary">"Thanks to CodeArena, I went from barely understanding loops to solving advanced algorithm challenges. I can't recommend it enough!"</Typography>
                      <FormatQuoteIcon sx={{ color: COLORS.accentRed, fontSize: 60, mt: 1, transform: 'scaleX(-1)' }} />
                    </CardContent>
                  </Card>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* --- BUILT FOR EVERYONE SECTION --- */}
      <Container sx={{ py: 12 }}>
        <Typography variant="h3" textAlign="center" fontWeight="bold" mb={8}>
          Built for <span style={{ color: COLORS.accentRed }}>Every one</span>
        </Typography>
        <Grid container spacing={4} justifyContent="center">
          {[
            { title: 'FOR PROFESSIONALS', img: '/images/groupdiscussion1.png' },
            { title: 'FOR STUDENTS', img: '/images/groupdiscussion2.png' }
          ].map((item, idx) => (
            <Grid item xs={12} md={5.5} key={idx}>
              <Box sx={{ 
                position: 'relative', width: '100%', aspectRatio: '16 / 10', borderRadius: '20px', overflow: 'hidden',
                backgroundImage: `url(${item.img})`, backgroundSize: 'cover', backgroundPosition: 'center',
                display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
                boxShadow: '0px 10px 30px rgba(0,0,0,0.1)',
                '&::before': { content: '""', position: 'absolute', inset: 0, bgcolor: 'rgba(0,0,0,0.35)', zIndex: 1 }
              }}>
                <Typography variant="h4" sx={{ color: 'white', fontWeight: 'bold', zIndex: 2, mb: 3 }}>{item.title}</Typography>
                <Button variant="contained" sx={{ bgcolor: COLORS.primaryBlue, zIndex: 2, px: 5, py: 1.2 }}>Get Started</Button>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* --- HOW IT WORKS SECTION --- */}
      <Box sx={{ bgcolor: COLORS.accentRed, py: 12, color: 'white', position: 'relative', overflow: 'hidden' }}>
        <Box sx={{ position: 'absolute', bottom: -50, left: -50, width: '400px', height: '400px', bgcolor: COLORS.primaryBlue, borderRadius: '50%', opacity: 0.6 }} />
        <Container sx={{ position: 'relative', zIndex: 1 }}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={5}>
              <Box component="img" src="/images/person1.png" sx={{ width: '100%', maxWidth: '450px' }} />
            </Grid>
            <Grid item xs={12} md={7}>
              <Typography variant="h3" fontWeight="bold" gutterBottom>How It Works</Typography>
              <Typography variant="body1" sx={{ mb: 5, opacity: 0.9 }}>Simplify the onboarding process by showing how easy it is to start using CodeArena.</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {['01 Sign Up', '02 Code and Learn', '03 Understand', '04 Practice', '05 Achieve'].map((step) => (
                  <Box key={step} sx={{ bgcolor: 'white', color: 'black', borderRadius: '12px', p: 2.5, display: 'flex', alignItems: 'center', transition: '0.2s', '&:hover': { transform: 'translateX(10px)' } }}>
                    <Typography variant="h6" fontWeight="bold">{step}</Typography>
                  </Box>
                ))}
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* --- SUBSCRIBE SECTION --- */}
      <Box sx={{ py: 10, px: 2, position: 'relative', textAlign: 'center' }}>
        <Container maxWidth="md">
           <Box sx={{ bgcolor: COLORS.subscriptionBlue, borderRadius: '24px', p: { xs: 4, md: 8 }, color: 'white', boxShadow: 10 }}>
              <Typography variant="h4" fontWeight="bold" mb={2}>Subscribe for our tips</Typography>
              <Typography variant="body1" sx={{ mb: 4, opacity: 0.9 }}>Clearly communicate the benefits of subscribing, such as exclusive content.</Typography>
              <Box sx={{ display: 'flex', bgcolor: 'white', borderRadius: '50px', p: 0.5, maxWidth: '500px', mx: 'auto' }}>
                <Box component="input" placeholder="Enter your email address" sx={{ flex: 1, border: 'none', outline: 'none', px: 3, borderRadius: '50px' }} />
                <Button variant="contained" sx={{ bgcolor: COLORS.accentRed, borderRadius: '50px', px: 4, py: 1.5 }}>Subscribe</Button>
              </Box>
           </Box>
        </Container>
      </Box>

      {/* --- FOOTER --- */}
      <Box sx={{ bgcolor: COLORS.darkBlue, color: 'white', pt: 8, pb: 4 }}>
        <Container>
          <Grid container spacing={4} justifyContent="space-between" alignItems="center">
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <img src="/images/Logo.png" alt="Logo" style={{ height: '40px', marginRight: '10px' }} />
                <Typography variant="h5" fontWeight="bold"><span style={{ color: COLORS.accentRed }}>Code</span>Arena</Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 4 }}>
                {['Home', 'About Us', 'Prepare', 'Dashboard'].map(link => <Typography key={link} variant="body2" sx={{ cursor: 'pointer' }}>{link}</Typography>)}
              </Box>
            </Grid>
            <Grid item xs={12} md={4} sx={{ textAlign: { md: 'right' } }}>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: { xs: 'flex-start', md: 'flex-end' } }}>
                <img src="/images/fb-icon.png" width="24" alt="FB" />
                <img src="/images/twitter-icon.png" width="24" alt="TW" />
                <img src="/images/insta-icon.png" width="24" alt="IG" />
              </Box>
            </Grid>
          </Grid>
          <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', mt: 6, pt: 4, display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="caption" sx={{ opacity: 0.7 }}>Privacy Policy | Terms of Use | Legal</Typography>
            <Typography variant="caption" sx={{ opacity: 0.5 }}>© 2026 CodeArena Destination. All rights reserved.</Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;