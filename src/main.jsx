import React, { useState } from 'react';
import './main.css';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import RouterOutlet from './main.router';
import { ThemeProvider } from "./services/themeContext";
import { LangProvider } from "./services/langContext";
import { TokenProvider } from "./services/tokenContext";
import { getAccessToken } from './services/api';

function MainPage() {
  const [theme, setTheme] = useState({
    theme: localStorage.getItem('theme')|| 'light',
    toggleTheme: () => {
      return setTheme((prevTheme) => {
        localStorage.setItem('theme', prevTheme.theme === 'light' ? 'dark' : 'light')
        return {
          ...prevTheme,
          theme: prevTheme.theme === 'light' ? 'dark' : 'light'
        };
      });
    }
  });

  const [lang, setLang] = useState({
    lang: localStorage.getItem('lang') || 'ID',
    toggleLang: () => {
      return setLang((prevLang) => {
        localStorage.setItem('lang', prevLang.lang === 'ID' ? 'EN' : 'ID')
        return {
          ...prevLang,
          lang: prevLang.lang === 'ID' ? 'EN' : 'ID'
        };
      });
    }
  })

  const [token, setToken] = useState({
    access: getAccessToken()|| '',
    actionToken: () => {
      return setToken((prevToken) => {
        return {
          ...token,
          access: prevToken.access === '' ? getAccessToken() : ''
        };
      });
    }
  })

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme.theme);
  })

  return (
    <TokenProvider value={token}>
      <LangProvider value={lang}>
        <ThemeProvider value={theme}>
          <BrowserRouter>
            <RouterOutlet></RouterOutlet>
          </BrowserRouter>
        </ThemeProvider>
      </LangProvider>
    </TokenProvider>
  )
}
const root = createRoot(document.getElementById('root'))
root.render(<MainPage />)
