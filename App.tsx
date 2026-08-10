import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import ServiceDetail from './components/ServiceDetail';
import TeamPage from './components/TeamPage';

const App: React.FC = () => {
    return (
        <>
            <Router>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/service/:id" element={<ServiceDetail />} />
                </Routes>
            </Router>
        </>
    );
};

export default App;
