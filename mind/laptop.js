/* Same-origin live portfolio mirror; no content duplication. */
(() => {
  "use strict";
  const frame = document.getElementById("portfolio-frame");
  if (!frame) return;
  const shellPages = {"research.html":"portfolio.html","publications.html":"publications.html","journey.html":"journey.html"};
  const base = new URL("../",location.href);
  const initialHash = location.hash;
  if(initialHash) frame.src = frame.getAttribute("src") + initialHash;
  function styleFrame(){
    try {
      const doc = frame.contentDocument;
      if(!doc || !doc.head || !doc.body) return;
      const current = new URL(frame.contentWindow.location.href);
      if(current.origin !== location.origin || !current.pathname.startsWith(base.pathname)) return;
      if(!doc.getElementById("mind-screen-skin")){
        const style = doc.createElement("style");
        style.id = "mind-screen-skin";
        style.textContent = `
          html,body{background:#fff!important;min-height:100%;color:#000;}
          body{overflow-x:hidden;overscroll-behavior:contain;} html{overscroll-behavior:contain;}
          body>.portfolio-header,body>.portfolio-footer{display:none!important;}
          .wrap{width:min(900px,calc(100% - 64px));}
          .page-heading{padding-top:32px;}
          .page-heading h1{font-size:clamp(36px,6.4vw,72px);}
          .protocol-text{max-width:100%;}
          @media(max-width:600px){.wrap{width:calc(100% - 32px)}.page-heading{padding-top:24px}.page-heading h1{font-size:clamp(30px,8vw,48px)}}
        `;
        doc.head.appendChild(style);
        doc.addEventListener("click",event=>{
          const a = event.target.closest?.("a[href]");
          if(!a || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || a.hasAttribute("download")) return;
          const target = new URL(a.href, current);
          if(target.origin !== location.origin){
            if(target.protocol === "http:" || target.protocol === "https:"){a.target="_blank";a.rel="noopener noreferrer";}
            return;
          }
          if(!target.pathname.startsWith(base.pathname)) return;
          const filename = target.pathname.slice(base.pathname.length);
          if(shellPages[filename]){
            event.preventDefault();
            location.href = new URL(shellPages[filename]+target.search+target.hash,location.href).href;
          } else if(filename === "index.html" || filename === ""){
            event.preventDefault();location.href="./";
          }
        });
      }
      frame.title = doc.title || "Portfolio content";
      const full = document.querySelector(".open-page");
      if(full){
        full.href=current.href;
        full.setAttribute("aria-label","Open current content as a standard full page");
        const names={"research.html":"research","publications.html":"publications","journey.html":"journey"};
        const name=names[current.pathname.slice(base.pathname.length)];
        const label=full.querySelector(".full-label");
        if(label) label.textContent=name?"Standard "+name+" page ↗":"Open standard page ↗";
      }
    } catch(e) { /* Cross-origin navigation retains its normal browser behaviour. */ }
  }
  frame.addEventListener("load",styleFrame);
  if(frame.contentDocument?.readyState==="complete" && frame.contentDocument?.URL!=="about:blank") styleFrame();
})();