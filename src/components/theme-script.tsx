/**
 * Script inline que aplica el tema (claro/oscuro) antes de la hidratación
 * para evitar el "flash" de tema incorrecto. Respeta la preferencia guardada
 * y, en su defecto, la del sistema.
 */
export function ThemeScript() {
  const script = `(function(){try{var t=localStorage.getItem('tema');var d=window.matchMedia('(prefers-color-scheme: dark)').matches;if(t==='oscuro'||(!t&&d)){document.documentElement.classList.add('dark');}}catch(e){}})();`;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
