import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';

function App() {
  return (
    <Router>
      <nav className="navbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link to="/" className="navbar-logo">
            Snap<span>Mint</span>
          </Link>
          <span className="navbar-tagline">Shop on EMI</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <Link to="/" style={{ color: '#555770', textDecoration: 'none', fontSize: '14px', fontWeight: '500' }}>
            Mobiles
          </Link>
          <Link to="/" style={{ color: '#555770', textDecoration: 'none', fontSize: '14px', fontWeight: '500' }}>
            Electronics
          </Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products/:slug" element={<ProductPage />} />
      </Routes>
    </Router>
  );
}

export default App;
