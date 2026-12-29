import * as React from 'react'
import {createRoot} from 'react-dom/client';
import {Box, Button, Container, Link, Paper, Typography} from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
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
}

/** Datenschutz, in the generator's look: gradient header, grey area, card. */
function LegalPage({page}: { page: string }) {
  const {title, items} = pages[page]
  return <>
    <Box sx={{p: 6, background: theme => theme.design.background}}>
      <Typography variant="h2" align="center" sx={{color: 'common.white', fontSize: {xs: '2.5rem', sm: '3.75rem'}}}>{title}</Typography>
    </Box>
    <Box sx={{flexGrow: 1, p: 2, background: theme => theme.design.lightGray}}>
      <Container maxWidth="sm" disableGutters>
        {/* 16px left of the card from sm up; on phones the grey margin is only 16px,
            so there the arrow lines up with the card edge (takes back the button's 8px padding). */}
        <Button href="/" startIcon={<ArrowBackIcon/>} sx={{mb: 1.5, ml: {xs: -1, sm: -2}}}>Zum Konfigurator</Button>
        <Paper sx={{p: 3, color: theme => theme.palette.text.secondary}}>
          {items.map(({label, body}, i) => <Box key={label} sx={{mb: i < items.length - 1 ? 2.5 : 0}}>
            <Typography variant="overline" sx={{color: 'primary.main', fontWeight: 'bold'}}>{label}</Typography>
            <Typography>{body}</Typography>
          </Box>)}
        </Paper>
      </Container>
    </Box>
  </>
}

const root = document.getElementById('root')!
createRoot(root).render(<Shell><LegalPage page={root.dataset.page!}/></Shell>);
