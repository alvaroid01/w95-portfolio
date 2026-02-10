import { styleReset } from 'react95';
import { createGlobalStyle, ThemeProvider } from 'styled-components';
import './App.css';
/* Pick a theme of your choice */
import original from 'react95/dist/themes/original';

/* Original Windows95 font (optional) */
import ms_sans_serif from 'react95/dist/fonts/ms_sans_serif.woff2';
import ms_sans_serif_bold from 'react95/dist/fonts/ms_sans_serif_bold.woff2';
import AppBarUI from './components/AppBar';
import DesktopUI from './components/Desktop';

const GlobalStyles = createGlobalStyle`
  ${styleReset}
  @font-face {
    font-family: 'ms_sans_serif';
    src: url('${ms_sans_serif}') format('woff2');
    font-weight: 400;
    font-style: normal
  }
  @font-face {
    font-family: 'ms_sans_serif';
    src: url('${ms_sans_serif_bold}') format('woff2');
    font-weight: bold;
    font-style: normal
  }
  body, input, select, textarea {
    font-family: 'ms_sans_serif';
  }
`;

const App = () => (
    <>
        <GlobalStyles />
        <ThemeProvider theme={original}>
            <div className='App'>
                <DesktopUI />
                <AppBarUI />
            </div>
        </ThemeProvider>
    </>
);

export default App;
