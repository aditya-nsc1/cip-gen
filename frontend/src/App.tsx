import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import CreateCIP from './pages/CreateCIP';
import ViewCIP from './pages/ViewCIP';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<CreateCIP />} />
        <Route path="/view" element={<ViewCIP />} />
      </Routes>
    </Router>
  );
};

export default App;