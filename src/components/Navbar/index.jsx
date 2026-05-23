import './Navbar.css';

const WHATSAPP_NUMBER = '+573136431944'; // ← reemplazar con número de Emanuel

const Navbar = ({ onScrollToCatalog }) => (
  <nav className="navbar">
    <div className="nav-logo">
      CORE DS<span> </span>Tecnologies
    </div>
    <div className="nav-right">
      <button className="nav-link" onClick={onScrollToCatalog}>Catálogo</button>
      <a
        className="nav-wp"
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        WhatsApp
      </a>
    </div>
  </nav>
);

export default Navbar;
