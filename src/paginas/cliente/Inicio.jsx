import { WHATSAPP_NUMERO } from '../../utilidades/constantes';
import './Inicio.css';

function Inicio() {
  return (
    <div>
      <section
        className="inicioHero"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <div className="inicioHero__overlay" />
        <div className="contenedor inicioHero__contenido">
          <h1>
            TEXTO
            <br />
            REDIRIGE
          </h1>
          <p>
            Texto descriptivo que invita a chatear por WhatsApp en el botón de
            abajo.
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMERO}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inicioHero__boton"
          >
            CHATEAR
          </a>
        </div>
      </section>

      <section className="contenedor inicioPlaceholder">
        <h2>NUESTROS PRODUCTOS</h2>
        <p className="pantallaEnConstruccion">
          Sección pendiente — Módulo 1.1 (grid de productos, carrusel, botones
          a Marcas/Ofertas).
        </p>
      </section>
    </div>
  );
}

export default Inicio;