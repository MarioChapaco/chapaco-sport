import { NavLink } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import IconoInstagram from '../comun/iconos/IconoInstagram';
import IconoFacebook from '../comun/iconos/IconoFacebook';
import IconoWhatsapp from '../comun/iconos/IconoWhatsapp';
import IconoTikTok from '../comun/iconos/IconoTikTok';
import { ENLACES_TIENDA, REDES_SOCIALES, UBICACION, URL_LOGO } from '../../utilidades/constantes';
import './PieDePagina.css';

const ICONOS_REDES = {
  instagram: IconoInstagram,
  facebook: IconoFacebook,
  whatsapp: IconoWhatsapp,
  tiktok: IconoTikTok,
};

function PieDePagina() {
  return (
    <footer className="pie">
      <div className="pie__contenedor contenedor">
        {/* Logo + descripcin */}
        <div className="pie__columna pie__marca">
          <img src={URL_LOGO} alt="Chapaco Sport" className="pie__logo"/>
          <p className="pie__descripcion">
            Tu tienda deportiva de confianza en Tarija. La mejor indumentaria, marcas premium y ofertas exclusivas para tu entrenamiento.
          </p>
        </div>

        <div className="pie__columna">
          <h3 className="pie__titulo">TIENDA</h3>
          <ul className="pie__lista">
            {ENLACES_TIENDA.map((enlace) => (
              <li key={enlace.ruta}>
                <NavLink to={enlace.ruta} className="pie__enlace">
                  {enlace.etiqueta}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="pie__columna pie__columnaAncha">
          <h3 className="pie__titulo">REDES SOCIALES</h3>
          <div className="pie__redes">
            {REDES_SOCIALES.map((red) => {
              const Icono = ICONOS_REDES[red.icono];
              return (
                <a
                  key={red.nombre}
                  href={red.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pie__redEnlace"
                  aria-label={red.nombre}
                  title={red.nombre}
                >
                  <Icono size={32} strokeWidth={1.75} />
                </a>
              );
            })}
          </div>
        </div>

        <div className="pie__columna pie__columnaAncha">
          <h3 className="pie__titulo">NUESTRA UBICACIÓN FÍSICA</h3>
          <div className="pie__mapaContenedor">
            <iframe
              src={UBICACION.urlIframe}
              width="100%"
              height="120"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Ubicación física de Chapaco Sport en el mapa"
            />
          </div>
          <a
            href={UBICACION.urlMapaCompleto}
            target="_blank"
            rel="noopener noreferrer"
            className="pie__enlaceMapa"
          >
            <MapPin size={16} strokeWidth={2} />
            Barrio Lourdes Sobre la Av. 11 de febrero, entre av. Mejillones y C. Colón (ver mapa completo)
          </a>
        </div>
      </div>
    </footer>
  );
}

export default PieDePagina;