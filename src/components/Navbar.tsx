import React from 'react';
import './Navbar.css';

interface NavbarProps {
  onRegisterClick: () => void;
  onRealGiftClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onRegisterClick,
  onRealGiftClick,
}) => {
  return (
    <header className="navbar">
      <nav className="navbar__nav" aria-label="Primary Navigation">
        <button
          type="button"
          className="navbar__btn navbar__btn--secondary"
          onClick={onRegisterClick}
        >
          Register
        </button>
        <button
          type="button"
          className="navbar__btn navbar__btn--primary"
          onClick={onRealGiftClick}
        >
          The Real Gift
        </button>
      </nav>
    </header>
  );
};
