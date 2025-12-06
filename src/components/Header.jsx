import '../style/Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <button className="menu-toggle">
          <span>☰</span>
        </button>
        <h1 className="header-title">192452 - Andres Arrieta</h1>
        <h1 className="header-title">192463 - Jesus Torres</h1>
      </div>
    </header>
  );
};

export default Header;

