import React from 'react';
import {
  Box,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  Button,
  Container,
  Paper,
  Grid
} from '@mui/material';
import Header from '../components/Header';

const Mcqs = () => {
  const questions = [
    {
      id: 1,
      text:
        "Eesha Works For ISRO Where She Is Involved In A Mission To Intercept A Comet That Is Likely To Collide With In 1Month.She Is Developing A C Program To Calculate The Trajectory Of The Missile To Be Launched To Intercept And Destroying The Approaching Comet In Order To Achieve Highest Accuracy Of The Missile Trajectory What Data Type Should She Use For The Variables In Her Equation?"
    },
    {
      id: 2,
      text:
        "Eesha Works For ISRO Where She Is Involved In A Mission To Intercept A Comet That Is Likely To Collide With In 1Month.She Is Developing A C Program To Calculate The Trajectory Of The Missile To Be Launched To Intercept And Destroying The Approaching Comet In Order To Achieve Highest Accuracy Of The Missile Trajectory What Data Type Should She Use For The Variables In Her Equation?"
    },
    {
      id: 3,
      text:
        "Eesha Works For ISRO Where She Is Involved In A Mission To Intercept A Comet That Is Likely To Collide With In 1Month.She Is Developing A C Program To Calculate The Trajectory Of The Missile To Be Launched To Intercept And Destroying The Approaching Comet In Order To Achieve Highest Accuracy Of The Missile Trajectory What Data Type Should She Use For The Variables In Her Equation?"
    },
    {
      id: 4,
      text:
        "Eesha Works For ISRO Where She Is Involved In A Mission To Intercept A Comet That Is Likely To Collide With In 1Month.She Is Developing A C Program To Calculate The Trajectory Of The Missile To Be Launched To Intercept And Destroying The Approaching Comet In Order To Achieve Highest Accuracy Of The Missile Trajectory What Data Type Should She Use For The Variables In Her Equation?"
    },
    {
      id: 5,
      text:
        "Eesha Works For ISRO Where She Is Involved In A Mission To Intercept A Comet That Is Likely To Collide With In 1Month.She Is Developing A C Program To Calculate The Trajectory Of The Missile To Be Launched To Intercept And Destroying The Approaching Comet In Order To Achieve Highest Accuracy Of The Missile Trajectory What Data Type Should She Use For The Variables In Her Equation?"
    }
  ];

  return (
    <Box sx={{ bgcolor: '#ffffff', minHeight: '100vh' }}>
      <Header />

      <Container maxWidth="md" sx={{ py: 6 }}>
        <Typography
          variant="h4"
          align="center"
          fontWeight="bold"
          gutterBottom
          sx={{ mb: 5, color: '#000000' }}
        >
          MCQ Questions
        </Typography>

        {questions.map((question) => (
          <Paper
            key={question.id}
            elevation={1}
            sx={{
              mb: 4,
              p: { xs: 3, md: 4 },
              borderRadius: '12px',
              backgroundColor: '#f9f9f9',
              border: '1px solid #e0e0e0'
            }}
          >
            <Typography
              variant="body1"
              sx={{
                mb: 3,
                lineHeight: 1.6,
                fontSize: '1.05rem',
                fontWeight: 500,
                color: '#111'
              }}
            >
              {question.id}. {question.text}
            </Typography>

            <FormControl component="fieldset" sx={{ width: '100%' }}>
              <RadioGroup>
                <Grid container spacing={2} columns={12}>
                  {['Double', 'Double', 'Double', 'Double'].map((option, index) => (
                    <Grid item xs={6} key={index}>
                      <FormControlLabel
                        value={`${question.id}-${index}`}
                        control={
                          <Radio
                            sx={{
                              color: '#666',
                              '&.Mui-checked': { color: '#1976d2' }
                            }}
                          />
                        }
                        label={option}
                        sx={{
                          width: '100%',
                          margin: 0,
                          alignItems: 'flex-start',
                          '& .MuiTypography-root': {
                            fontSize: '1rem',
                            color: '#333',
                            lineHeight: 1.4
                          },
                          '& .MuiRadio-root': {
                            paddingTop: '2px'
                          }
                        }}
                      />
                    </Grid>
                  ))}
                </Grid>
              </RadioGroup>
            </FormControl>
          </Paper>
        ))}

        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
          <Button
            variant="contained"
            color="primary"
            size="large"
            sx={{
              px: 10,
              py: 1.5,
              fontSize: '1.1rem',
              textTransform: 'none',
              borderRadius: '10px',
              boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)'
            }}
          >
            Submit
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Mcqs;