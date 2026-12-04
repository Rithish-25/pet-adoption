import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Navigation.css';

const Navigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = async (e) => {
    e.preventDefault();
    setMenuOpen(false);
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <nav className="nav">
        <Link to="/" className="logo" onClick={closeMenu}>🐾 PetAdopt</Link>
        <button
          type="button"
          className={`menu-toggle ${menuOpen ? 'open' : ''}`}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        {menuOpen && <div className="nav-backdrop" onClick={closeMenu} aria-hidden="true" />}
        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {/* Only show Browse Pets for non-authenticated users and regular users, not for pet owners */}
          {(!isAuthenticated() || (user?.role !== 'petowner' && user?.role !== 'admin')) && (
            <li><Link to="/pets" onClick={closeMenu} className={location.pathname === '/pets' ? 'active' : ''}>Browse Pets</Link></li>
          )}
          {/* Hide Articles, Events, and Contact for Pet Owners and Admins */}
          {user?.role !== 'petowner' && user?.role !== 'admin' && (
            <>
              <li><Link to="/articles" onClick={closeMenu} className={location.pathname === '/articles' ? 'active' : ''}>Articles</Link></li>
              <li><Link to="/events" onClick={closeMenu} className={location.pathname === '/events' ? 'active' : ''}>Events</Link></li>
              <li><Link to="/contact" onClick={closeMenu} className={location.pathname === '/contact' ? 'active' : ''}>Contact</Link></li>
            </>
          )}
          
          {isAuthenticated() ? (
            <>
              {user?.role === 'admin' ? (
                <li><Link to="/admin" onClick={closeMenu} className={location.pathname === '/admin' ? 'active' : ''}>Admin Dashboard</Link></li>
              ) : user?.role === 'petowner' ? (
                <li><Link to="/petowner" onClick={closeMenu} className={location.pathname === '/petowner' ? 'active' : ''}>Dashboard</Link></li>
              ) : (
                <li><Link to="/dashboard" onClick={closeMenu} className={location.pathname === '/dashboard' ? 'active' : ''}>My Dashboard</Link></li>
              )}
              <li className="user-menu">
                <span className="user-name">Welcome, {user?.username || 'User'}</span>
                <button onClick={handleLogout} className="logout-btn">Logout</button>
              </li>
            </>
          ) : (
            <li><Link to="/login" onClick={closeMenu} className={location.pathname === '/login' ? 'active' : ''}>Login</Link></li>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Navigation;
