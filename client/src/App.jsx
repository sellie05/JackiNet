import React from 'react';
import { BrowserRouter as Router, Route, Switch, Link } from 'react-router-dom';

// Importing page components
import HomePage from './pages/HomePage';
import BusinessDetailPage from './pages/BusinessDetailPage';
import SubmitPage from './pages/SubmitPage';
import AboutPage from './pages/AboutPage';

function App() {
  return (
    <Router>
      <div>
        <nav>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/business-detail">Business Details</Link></li>
            <li><Link to="/submit">Submit</Link></li>
            <li><Link to="/about">About</Link></li>
          </ul>
        </nav>
        <Switch>
          <Route path="/" exact component={HomePage} />
          <Route path="/business-detail" component={BusinessDetailPage} />
          <Route path="/submit" component={SubmitPage} />
          <Route path="/about" component={AboutPage} />
        </Switch>
      </div>
    </Router>
  );
}

export default App;