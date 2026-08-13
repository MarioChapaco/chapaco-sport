
 
function CargandoPagina() {
  return (
    <div className="pantallaCarga" role="status" aria-live="polite">
      <div className="pantallaCarga__spinner" />
      <span className="srOnly">Cargando…</span>
    </div>
  );
}
 
export default CargandoPagina;