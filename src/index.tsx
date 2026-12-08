import React from 'react';
import {createRoot} from 'react-dom/client';
import {Box, Container, ThemeProvider} from "@mui/material"
import {theme} from "./theme";
import Generator from './generator';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <Box sx={{display: 'flex', flexFlow: 'column', height: '100vh'}}>
        <Container disableGutters maxWidth={false} sx={{
          minWidth: 360,
          maxWidth: 2000,
          boxShadow: 5,
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column'
        }}>
          <Generator/>
        </Container>
      </Box>
    </ThemeProvider>
  </React.StrictMode>
);
