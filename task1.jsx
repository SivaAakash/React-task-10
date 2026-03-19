import { createTheme, ThemeProvider } from '@mui/material/styles';
import { lightGreen, orange } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    primary: { main: lightGreen[500] },
    secondary: { main: orange[500] },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      {/* All MUI components inside here will now use your theme! */}
    </ThemeProvider>
  );
}