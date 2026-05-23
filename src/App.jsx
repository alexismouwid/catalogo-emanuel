import { useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import './App.css';

const WHATSAPP_NUMBER = "+573136431944"; // ← número de Emanuel

const buildWALink = (producto) => {
  const msg = encodeURIComponent(
    `Hola CORE DS - Tecnologies! 👋 Me interesa comprar: *${producto.name}* . ¿Está disponible?`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
};

const PRODUCTOS = [
  { id: 1, name: 'Smartwatch Clásico', category: 'Smartwatch', price: 120000, img: '/relog.jpg', desc: 'Reloj inteligente con monitor cardíaco y GPS integrado.' },
  { id: 2, name: 'Smartwatch Rosado', category: 'Smartwatch', price: 135000, img: '/relojrosado.jpeg', desc: 'Diseño elegante con pantalla AMOLED y batería de larga duración.' },
  { id: 3, name: 'Smartwatch + Auriculares', category: 'Smartwatch', price: 180000, img: '/relojauricualres.jpg', desc: 'Pack completo: reloj inteligente + auriculares inalámbricos.' },
  { id: 4, name: 'Smartwatch Amarillo', category: 'Smartwatch', price: 115000, img: '/relogamarillo.jpeg', desc: 'Edición sport con resistencia al agua y modos de entrenamiento.' },
  { id: 5, name: 'Smartwatch Pro', category: 'Smartwatch', price: 155000, img: '/relojsmart.jpeg', desc: 'Pantalla táctil HD, notificaciones inteligentes y modos deportivos.' },
  { id: 6, name: 'Smartwatch Slim', category: 'Smartwatch', price: 98000, img: '/relog2.png', desc: 'Diseño ultrafino con conectividad Bluetooth 5.0.' },
  { id: 7, name: 'Cámara Digital', category: 'Cámara', price: 340000, img: '/camera.jpg', desc: 'Cámara compacta 24MP con zoom óptico 10x y estabilizador de imagen.' },
  { id: 8, name: 'TV Stick 4K', category: 'Streaming', price: 95000, img: '/tvstick.jpg', desc: 'Convierte tu TV en Smart TV con streaming en 4K y WiFi dual band.' },
  { id: 9, name: 'Termo Digital de Lujo ', category: 'Smartwatch', price: 98000, img: '/termodigital.jpeg', desc: 'Pantalla de temperatura Táctil LCD HD. Incluye canastilla para infusión. Fabricado en Acero Inoxidable 304 SUS' },
  { id: 10, name: 'Cámara AntiEspia', category: 'Cámara', price: 340000, img: '/camaraminiespia.jpeg', desc: 'Esta cámara IP te permite ver en tiempo real lo que está sucediendo dentro de tu casa u oficina. ' },
  { id: 11, name: 'Bolsito Antirobo', category: 'Streaming', price: 95000, img: '/bolsitoantirobo.jpeg', desc: 'Pechera Manos libres importada pechera multifuncional ANTIRROBO con carga USB, material impermeable , Cierre interno, Candado de seguridad' },
  { id: 11, name: 'Cinta Led RGB', category: 'Streaming', price: 95000, img: '/cintaled.jpeg', desc: 'Convierte tu TV en Smart TV con streaming en 4K y WiFi dual band.' }
];

const CATEGORIAS = ['Todos', 'Smartwatch', 'Cámara', 'Streaming'];

const WpIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export default function App() {
  const catalogRef = useRef(null);
  const [categoriaActiva, setCategoriaActiva] = useState('Todos');

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const productosFiltrados = categoriaActiva === 'Todos'
    ? PRODUCTOS
    : PRODUCTOS.filter(p => p.category === categoriaActiva);

  return (
    <div className="app">
      <Navbar onScrollToCatalog={scrollToCatalog} />

      {/* HERO */}
      <section className="hero">
        <div className="hero-grid" />
        <div className="hero-tag">CORE DS - Tecnologies</div>
        <h1>
          Tech de calidad<br />
          <span>al mejor precio</span>
        </h1>
        <p className="hero-sub">
          Smartwatches, cámaras y dispositivos de streaming. 
          Compra directo y recibe atención personalizada por WhatsApp.
        </p>
        <div className="hero-cta">
          <button className="btn-primary" onClick={scrollToCatalog}>
            Ver catálogo
          </button>
          <a
            className="btn-outline"
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola%20Emanuel!%20Quiero%20ver%20los%20productos%20disponibles.`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Hablar con CORE DS - Tecnologies
          </a>
        </div>
      </section>

      {/* STATS */}
      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-num">{PRODUCTOS.length}+</span>
          <span className="stat-label">Productos</span>
        </div>
        <div className="stat-item">
          <span className="stat-num">24h</span>
          <span className="stat-label">Respuesta</span>
        </div>
        <div className="stat-item">
          <span className="stat-num">100%</span>
          <span className="stat-label">Garantizado</span>
        </div>
      </div>

      {/* CATALOG */}
      <section className="catalog-section" ref={catalogRef}>
        <div className="section-header">
          <div>
            <p className="section-label">// productos disponibles</p>
            <h2 className="section-title">Catálogo</h2>
          </div>
        </div>

        <div className="filter-tabs">
          {CATEGORIAS.map(cat => (
            <button
              key={cat}
              className={`filter-tab ${categoriaActiva === cat ? 'active' : ''}`}
              onClick={() => setCategoriaActiva(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {productosFiltrados.map(producto => (
            <div className="product-card" key={producto.id}>
              <div className="card-img-wrap">
                <img src={producto.img} alt={producto.name} loading="lazy" />
                <span className="card-badge">{producto.category}</span>
              </div>
              <div className="card-body">
                <p className="card-category">{producto.category}</p>
                <h3 className="card-name">{producto.name}</h3>
                <p className="card-desc">{producto.desc}</p>
                <div className="card-footer">
                
                  <a
                    className="btn-whatsapp"
                    href={buildWALink(producto)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WpIcon />
                    Comprar
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
