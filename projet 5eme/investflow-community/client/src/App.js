import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import CommunityPage from './pages/CommunityPage';

const App = () => {
  return (
    <Router>
      <Switch>
        <Route path="/" exact component={CommunityPage} />
      </Switch>
    </Router>
  );
};

export default App;