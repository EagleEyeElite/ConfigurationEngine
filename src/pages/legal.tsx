import * as React from 'react'
import {createRoot} from 'react-dom/client';
import {Box, Button, Container, Link, Paper, Typography} from '@mui/material'
import {Shell} from '../layout'

type Item = { label: string, body: React.ReactNode }

const mail = <Link href="mailto:contact@conrad-klaus.de">contact@conrad-klaus.de</Link>

const pages: Record<string, { title: string, items: Item[] }> = {
  datenschutz: {
    title: 'Datenschutz',
    items: [
      {label: 'Verantwortlich', body: <>Conrad Klaus · {mail}</>},
      {
        label: 'Auslieferung',
        body: 'Diese Website wird via Cloudflare ausgeliefert. Der Server speichert technische Zugriffsdaten (z. B. IP-Adresse, Zeit, aufgerufene Seite).'
      },
      {label: 'Statistik', body: 'Anonyme Nutzungsstatistiken werden ohne Cookies gespeichert.'},
    ],
  },
  impressum: {
    title: 'Impressum',
    items: [
      {label: 'Betreiber', body: 'Conrad Klaus'},
      {label: 'Kontakt', body: mail},
    ],
  },
}

/** Datenschutz and Impressum, in the generator's look: gradient header, grey area, card. */
function LegalPage({page}: { page: string }) {
  const {title, items} = pages[page]
  return <>
    <Box sx={{p: 6, background: theme => theme.design.background}}>
      <Typography variant="h2" align="center" sx={{color: 'common.white'}}>{title}</Typography>
    </Box>
    <Box sx={{flexGrow: 1, p: 2, background: theme => theme.design.lightGray}}>
      <Container maxWidth="sm" disableGutters>
        <Paper sx={{p: 3, color: theme => theme.palette.text.secondary}}>
          {items.map(({label, body}) => <Box key={label} sx={{mb: 2.5}}>
            <Typography variant="overline" sx={{color: 'primary.main', fontWeight: 'bold'}}>{label}</Typography>
            <Typography>{body}</Typography>
          </Box>)}
          <Button href="/" variant="outlined" sx={{mt: 1}}>← Zum Konfigurator</Button>
        </Paper>
      </Container>
    </Box>
  </>
}

const root = document.getElementById('root')!
createRoot(root).render(<Shell><LegalPage page={root.dataset.page!}/></Shell>);
