import React, { useState, useRef, useEffect } from 'react';
import { ThemeProvider } from 'styled-components';
import { useOnClickOutside } from './hooks';
import { GlobalStyles } from './global';
import { theme } from './theme';
import DatabaseDemo from './components/DatabaseDemo/DatabaseDemo';
import Home from './components/Home/Home';
import Navbar from './components/Navbar/Navbar';
import {
  HashRouter as Router,
  Switch,
  Route,
} from "react-router-dom";

function App() {
  const [apiHealthy, setApiHealthy] = useState(null);
  const [checkingHealth, setCheckingHealth] = useState(true);

  useEffect(() => {
    fetch('/api/health')
      .then(res => {
        setApiHealthy(res.ok);
        setCheckingHealth(false);
      })
      .catch(() => {
        setApiHealthy(false);
        setCheckingHealth(false);
      });
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <Router>
        <div style={{ width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar apiHealthy={apiHealthy} checkingHealth={checkingHealth} />
          <main style={{ flex: 1 }}>
            <Switch>
              <Route path="/db">
                <DatabaseDemo />
              </Route>
              <Route path="/">
                <Home apiHealthy={apiHealthy} checkingHealth={checkingHealth} />
              </Route>
            </Switch>
          </main>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
