import './BarraAnuncios.css';

const ANUNCIOS_MOCKEADOS = [
  '+1000 CLIENTES',
  '+10.000 PRENDAS TRAÍDAS',
  'ENVÍO A TODO BOLIVIA',
];

function BarraAnuncios() {
  const textoUnido = ANUNCIOS_MOCKEADOS.join('  ·  ');

  return (
    <div className="barraAnuncios" role="marquee" aria-label="Novedades">
      <div className="barraAnuncios__pista">
        {/* Se repite el mismo bloque de texto dos veces seguidas: es el
            truco para que la animación (que mueve el 50% del ancho total)
            se vea como un loop infinito sin cortes ni saltos. */}
        <span className="barraAnuncios__bloque">
          {textoUnido}
          <span className="barraAnuncios__separadorFinal">&nbsp;&nbsp;·&nbsp;&nbsp;</span>
        </span>
        <span className="barraAnuncios__bloque" aria-hidden="true">
          {textoUnido}
          <span className="barraAnuncios__separadorFinal">&nbsp;&nbsp;·&nbsp;&nbsp;</span>
        </span>
      </div>
    </div>
  );
}

export default BarraAnuncios;