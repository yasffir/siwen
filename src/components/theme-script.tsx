// Keep KEY and the colours in step with theme-switch.tsx.
const KEY = "siwen-theme";

/** Runs before the page paints, so a saved choice never flashes the other theme first. */
export function ThemeScript() {
  const code = `try{var t=localStorage.getItem("${KEY}");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t;document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.content=t==="dark"?"#000000":"#f2f2f7"})}}catch(e){}`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
