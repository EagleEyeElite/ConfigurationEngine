import * as React from 'react'
import {Box, Button, Container, Grid, ThemeProvider} from "@mui/material"
import {theme} from "./theme";

export function Footer() {
  return <footer>
    <Grid container sx={{justifyContent: 'flex-end', p: 1, pb: 3}}>
      <Button href="/impressum">Impressum</Button>
      <Button href="/datenschutz">Datenschutz</Button>
    </Grid>
  </footer>
}

/** The page frame every page shares: theme, centred shadowed column, footer. */
export function Shell(props: React.PropsWithChildren) {
  return <React.StrictMode>
    <ThemeProvider theme={theme}>
      <Box sx={{display: 'flex', flexFlow: 'column', minHeight: '100vh'}}>
        <Container disableGutters maxWidth={false} sx={{
          minWidth: 360,
          maxWidth: 2000,
          boxShadow: 5,
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column'
        }}>
          {props.children}
          <Footer/>
        </Container>
      </Box>
    </ThemeProvider>
  </React.StrictMode>
}
