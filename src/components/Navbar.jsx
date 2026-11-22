
function Navbar() {
  return (
    <header className="navbar">

      <div className="navbar-logo">
        DIVYA<span>.</span>
      </div>

      <nav className="navbar-links">
        <a href="#home">Archive</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>

      </nav>

      <div className="navbar-status">
        <span className="status-dot"></span>
        <span>Open to opportunities</span>
      </div>

    </header>
  );
}

export default Navbar;
