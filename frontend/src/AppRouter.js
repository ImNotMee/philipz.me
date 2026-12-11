import React from "react";
import { HashRouter as Router, Route } from "react-router-dom";
import Portfolio from './Portfolio/Portfolio.js';

function AppRouter() {
  return (
    <Router>
      <Route path="/" component={Portfolio} />
    </Router>
  );
}

export default AppRouter;
