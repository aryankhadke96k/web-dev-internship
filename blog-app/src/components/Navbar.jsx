import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PenTool, Library } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <Library size={28} />
        Demo Blog Hub
      </Link>
      <div className="nav-links">
        <Link 
          to="/" 
          className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
        >
          All Blogs
        </Link>
        <Link 
          to="/create" 
          className={`btn btn-primary ${location.pathname === '/create' ? 'active' : ''}`}
          style={{ padding: '8px 16px', fontSize: '0.9rem' }}
        >
          <PenTool size={16} /> Write Blog
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
