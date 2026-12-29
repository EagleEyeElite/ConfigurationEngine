import * as React from 'react'
import {Box, Button, Container, ThemeProvider} from "@mui/material"
import {theme} from "./theme";

export function Footer() {
  // A fixed-height bar whose content is centred vertically by the flex
  // layout, so the link sits in the middle whatever its own size.
  return <Box component="footer" sx={{
    height: 60,
    px: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
  }}>
    <Button href="/datenschutz">Datenschutz</Button>
  </Box>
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
