import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    primary: {
      main: '#0D2B3E',
      light: '#1A4A6B',
      dark: '#091E2B',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#E8651A',
      light: '#F07A45',
      dark: '#C4450C',
      contrastText: '#FFFFFF',
    },
    text: {
      primary: '#0D2B3E',
      secondary: '#5C7A8C',
    },
    background: {
      default: '#FFFFFF',
      paper: '#FFFFFF',
    },
  },
  typography: {
    fontFamily: '"Inter", "Clash Display", sans-serif',
    h2: {
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h5: {
      fontWeight: 600,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 24,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 40,
          padding: '10px 24px',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 40,
        },
      },
    },
  },
})

export default theme