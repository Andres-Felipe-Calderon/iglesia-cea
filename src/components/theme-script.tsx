import Script from "next/script";

/**
 * Script inline que aplica el tema (claro/oscuro) antes de la hidratación
 * para evitar el "flash" de tema incorrecto. Respeta la preferencia guardada
 * y, en su defecto, la del sistema. Va con next/script «beforeInteractive»:
 * un <script> suelto dentro del árbol de React no se ejecuta en el cliente y
 * React lo marca como error.
 */
export function ThemeScript() {
  const script = `(function(){try{var t=localStorage.getItem('tema');var d=window.matchMedia('(prefers-color-scheme: dark)').matches;if(t==='oscuro'||(!t&&d)){document.documentElement.classList.add('dark');}}catch(e){}})();`;
  return (
    // La regla es de pages/_document; en App Router va en el layout raíz,
    // que es donde se usa este componente.
    // eslint-disable-next-line @next/next/no-before-interactive-script-outside-document
    <Script id="tema" strategy="beforeInteractive">
      {script}
    </Script>
  );
}
