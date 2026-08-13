import { useEffect, useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Search, ShoppingCart, Menu, X } from 'lucide-react';
import { ENLACES_NAV, URL_LOGO } from '../../utilidades/constantes';
import './Cabecera.css';

const CANTIDAD_CARRITO_TEMPORAL = 0; ///mockeadoo

function Cabecera() {
  const [conScroll, setConScroll] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [terminoBusqueda, setTerminoBusqueda] = useState('');

  const navegar = useNavigate();
  const ubicacion = useLocation();

  useEffect(() => {
    const alScrollear = () => setConScroll(window.scrollY > 40);
    alScrollear();
    window.addEventListener('scroll', alScrollear, { passive: true });
    return () => window.removeEventListener('scroll', alScrollear);
  }, []);

  // cerrar menu burguer pasa a otra pagina
  useEffect(() => {
    setMenuAbierto(false);
  }, [ubicacion.pathname, ubicacion.search]);

  useEffect(() => {
    document.body.style.overflow = menuAbierto ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuAbierto]);

  const manejarBusqueda = (evento) => {
    evento.preventDefault();
    const termino = terminoBusqueda.trim();
    navegar(termino ? `/catalogo?buscar=${encodeURIComponent(termino)}` : '/catalogo');
  };

  return (
    <header className={`cabecera ${conScroll ? 'cabecera--conScroll' : ''}`}>
      <div className="cabecera__contenedor">
        {/* Logo */}
        <NavLink to="/" className="cabecera__logo" aria-label="Ir al inicio">
          <img src={URL_LOGO} alt="Chapaco Sport" />
        </NavLink>

        <nav className="cabecera__navDesktop" aria-label="Navegación principal">
          <ul>
            {ENLACES_NAV.map((enlace) => (
              <li key={enlace.ruta}>
                <NavLink
                  to={enlace.ruta}
                  end={enlace.ruta === '/'}
                  className={({ isActive }) =>
                    `cabecera__enlace ${isActive ? 'cabecera__enlace--activo' : ''}`
                  }
                >
                  {enlace.etiqueta}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <form className="cabecera__buscador" onSubmit={manejarBusqueda} role="search">
          <input
            type="search"
            placeholder="Buscar..."
            value={terminoBusqueda}
            onChange={(evento) => setTerminoBusqueda(evento.target.value)}
            aria-label="Buscar productos"
          />
          <button type="submit" aria-label="Buscar">
            <Search size={18} strokeWidth={2} />
          </button>
        </form>

        {/*carrito+ hamburguesa en móvil */}
        <div className="cabecera__acciones">
          <NavLink to="/carrito" className="cabecera__carrito" aria-label="Ver carrito de compras">
            <ShoppingCart size={22} strokeWidth={2} />
            {CANTIDAD_CARRITO_TEMPORAL > 0 && (
              <span className="cabecera__carritoContador">{CANTIDAD_CARRITO_TEMPORAL}</span>
            )}
          </NavLink>

          <button
            type="button"
            className="cabecera__botonMenu"
            aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuAbierto}
            onClick={() => setMenuAbierto((valor) => !valor)}
          >
            {menuAbierto ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div className={`cabecera__menuMovil ${menuAbierto ? 'cabecera__menuMovil--abierto' : ''}`}>
        <nav aria-label="Navegación principal móvil">
          <ul>
            {ENLACES_NAV.map((enlace) => (
              <li key={enlace.ruta}>
                <NavLink
                  to={enlace.ruta}
                  end={enlace.ruta === '/'}
                  className={({ isActive }) =>
                    `cabecera__enlace cabecera__enlace--movil ${
                      isActive ? 'cabecera__enlace--activo' : ''
                    }`
                  }
                >
                  {enlace.etiqueta}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <form className="cabecera__buscador cabecera__buscador--movil" onSubmit={manejarBusqueda} role="search">
          <input
            type="search"
            placeholder="Buscar..."
            value={terminoBusqueda}
            onChange={(evento) => setTerminoBusqueda(evento.target.value)}
            aria-label="Buscar productos"
          />
          <button type="submit" aria-label="Buscar">
            <Search size={18} strokeWidth={2} />
          </button>
        </form>
      </div>
    </header>
  );
}

export default Cabecera;