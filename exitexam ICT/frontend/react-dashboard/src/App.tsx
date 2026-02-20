import React from 'react';
import Dashboard from './pages/Dashboard';
import './styles/App.css';

const App: React.FC = () => {
  return (
    <div className="App">
      <h1>Todo List Dashboard</h1>
      <Dashboard />
    </div>
  );
};

export default App;