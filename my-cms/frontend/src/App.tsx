import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from './pages/Home';
import PostView from './pages/PostView';
import AdminDashboard from './components/AdminDashboard';
import Editor from './components/Editor';

const App: React.FC = () => {
  return (
    <Router>
      <Switch>
        <Route path="/" exact component={Home} />
        <Route path="/post/:id" component={PostView} />
        <Route path="/admin" component={AdminDashboard} />
        <Route path="/editor" component={Editor} />
      </Switch>
    </Router>
  );
};

export default App;