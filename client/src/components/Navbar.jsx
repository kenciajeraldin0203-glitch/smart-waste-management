import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
export default function Navbar() {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  return <header className="navbar"><Link className="brand" to="/">♻ Smart Waste</Link>
    <nav>{user && (user.role === 'admin'
      ? <Link to="/admin">Admin Dashboard</Link>
      : <><Link to="/report">Report Garbage</Link><Link to="/my-reports">My Reports</Link></>)}
      {user ? <button className="link-button" onClick={() => { logout(); navigate('/login'); }}>Logout</button>
        : <><Link to="/login">Login</Link><Link to="/register">Register</Link></>}
    </nav></header>;
}
