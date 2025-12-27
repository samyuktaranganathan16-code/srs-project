import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import Catalog from './pages/Catalog';
import Members from './pages/Members';
import Borrow from './pages/Borrow';
import Reports from './pages/Reports';
import LibraryDashboard from './components/LibraryDashboard';

function App() {
  return (
    <Router>
      <div style={{ display: 'flex', minHeight: '100vh' }}>
        
        {/* Vertical Sidebar */}
        <aside
          style={{
            width: '220px',
            background: '#f0f0f0',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '15px'
          }}
        >
          <h3>Library</h3>

          <Link to="/">Dashboard</Link>
          <Link to="/catalog">Catalogue</Link>
          <Link to="/members">Members</Link>
          <Link to="/borrow">Borrow / Return</Link>
          <Link to="/reports">Reports</Link>
        </aside>

        {/* Main Content */}
        <main style={{ flex: 1, padding: '20px' }}>
          <Routes>
            <Route path="/" element={<LibraryDashboard />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/members" element={<Members />} />
            <Route path="/borrow" element={<Borrow />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

