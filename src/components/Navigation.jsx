import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import SearchBar from './SearchBar';
import './Navigation.css';

const Navigation = () => {
  const location = useLocation();
  
  const chapters = [
    { num: 1, path: '/chapter/1' },
    { num: 2, path: '/chapter/2' },
    { num: 3, path: '/chapter/3' },
    { num: 4, path: '/chapter/4' },
    { num: 5, path: '/chapter/5' },
    { num: 6, path: '/chapter/6' },
    { num: 7, path: '/chapter/7' }
  ];

  return (
    <nav className="navbar">
      <div className="nav-content">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">📚</span>
          <span>Sociology Studies</span>
        </Link>
        <SearchBar />
        <ul className="nav-links">
          <li>
            <Link 
              to="/" 
              className={location.pathname === '/' ? 'active' : ''}
            >
              Home
            </Link>
          </li>
          <li className="chapter-nav">
            {chapters.map(ch => (
              <Link
                key={ch.num}
                to={ch.path}
                className={location.pathname === ch.path ? 'active' : ''}
              >
                {ch.num}
              </Link>
            ))}
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
