import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <span className="logo-text">Synthax</span>
        </div>
        <div className="navbar-menu">
          <button className="nav-button">About Us</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
