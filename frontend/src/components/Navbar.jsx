import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/api';

function Navbar({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await authService.logout();
      onLogout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed', error);
    }
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand" style={{ letterSpacing: '-0.04em', fontSize: '1.4rem' }}>artikel.</Link>
      <div className="navbar-nav">
        {user ? (
          <>
            <span>Halo, {user.name}</span>
            <button onClick={handleLogout} className="btn btn-outline">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-outline">Login</Link>
            <Link to="/register" className="btn btn-primary">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
