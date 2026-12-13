const EMBED_KEY = "quantalog-embed";
const EMBED_THEME_KEY = "quantalog-embed-theme";

export type EmbedTheme = "light" | "dark";

export const EMBED_BOOT_SCRIPT = `(function(){try{var p=new URLSearchParams(location.search);if(p.get("embed")==="1"){sessionStorage.setItem("${EMBED_KEY}","1");var t=p.get("theme");if(t==="light"||t==="dark")sessionStorage.setItem("${EMBED_THEME_KEY}",t);}if(sessionStorage.getItem("${EMBED_KEY}")!=="1")return;var d=document.documentElement;d.setAttribute("data-embed","");var th=sessionStorage.getItem("${EMBED_THEME_KEY}");if(th){d.classList.remove("light","dark");d.classList.add(th);d.style.colorScheme=th;}}catch(e){}})();`;

export function readEmbedTheme(): EmbedTheme | undefined {
  try {
    if (sessionStorage.getItem(EMBED_KEY) !== "1") return undefined;
    const theme = sessionStorage.getItem(EMBED_THEME_KEY);
    return theme === "light" || theme === "dark" ? theme : undefined;
  } catch {
    return undefined;
  }
}
