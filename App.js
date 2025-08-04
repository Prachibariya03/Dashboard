import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css';
import Sidebar from './components/Sidebar';
import Entries from './components/Entries';
import Exits from './components/Exits';
import Locations from './components/Locations';
import LocationPage from './components/LocationPage';
import Purposes from './components/Purposes';
import PurposePage from './components/PurposePage';
import GatepassHistory from './components/GatepassHistory';
import GatepassesToday from './components/GatepassesToday';

function App() {
  return (
    <Router>
        <Sidebar />
        <Entries />
        <Exits />
        <Purposes />
        <PurposePage/>
        <Locations />
        <LocationPage />
        <GatepassHistory />
        <GatepassesToday />
       
    </Router>
  );
}

export default App;