// src/App.js
import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import { CssBaseline, Box } from '@mui/material';

import CompSlideBar from '../components/LateralMenu/CompSlideBar';

const PageMenuLibro = () => {
  return (
    <Router>
      <CssBaseline />
      <Box sx={{ display: 'flex' }}>
    <CompSlideBar></CompSlideBar>
        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          <Switch>
            <Route path="/material">
              <div>Material de estudio</div>
            </Route>
            <Route path="/estadisticas">
              <div>Estadísticas</div>
            </Route>
            <Route path="/chat">
              <div>Chat</div>
            </Route>
            <Route path="/settings">
              <div>Settings</div>
            </Route>
          </Switch>
        </Box>
      </Box>
    </Router>
  );
};

export default PageMenuLibro;
