import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navStyle: React.CSSProperties = {
    backgroundColor: '#fff',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    padding: '0.5rem 1rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  const linkStyle: React.CSSProperties = {
    textDecoration: 'none',
    color: '#333',
    margin: '0 0.5rem'
  };

  const buttonStyle: React.CSSProperties = {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#333',
    margin: '0 0.5rem'
  };

  return (
    <nav style={navStyle}>
      <Link to="/" style={{ ...linkStyle, fontWeight: 'bold', fontSize: '1.2rem' }}>SlotSwapper</Link>
      {user && (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Link to="/" style={linkStyle}>Dashboard</Link>
          <Link to="/marketplace" style={linkStyle}>Marketplace</Link>
          <Link to="/notifications" style={linkStyle}>Notifications</Link>
          <button onClick={handleLogout} style={buttonStyle}>Logout</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;