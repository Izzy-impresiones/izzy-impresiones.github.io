/* ===== Datos del negocio (se cambian acá) ===== */
const IZZY = {
  whatsapp: "543794112142",
  instagram: "https://www.instagram.com/izzy.impresiones",
  resenas: false, // true cuando el formulario de reseñas está conectado (assets/resenas.js)
  diaMadre: { fecha: "2026-10-18", encargarAntes: "jueves 15/10", encargarHasta: "2026-10-15T23:59:59-03:00" },
  // Navidad: la sección aparece hasta el 25/12 y la cuenta regresiva llega a la medianoche del 24 al 25
  navidad: { fecha: "2026-12-25", llega: "2026-12-25T00:00:00-03:00" },
};

const COLORES = {
  "Blanco":"#f4f2ec","Negro":"#282a28","Gris plomo":"#686c6d","Marrón":"#76513a","Piel 720":"#dab899","Oro":"#b39a53",
  "Rojo":"#b94239","Naranja":"#de8b4d","Amarillo":"#e9c957","Salmón":"#ef8f7b","Azul celeste":"#99c5dc",
  "Verde":"#5e7952","Verde Pixel":"#398900","Verde esmeralda":"#287f68","Violeta":"#79548a",
  "Rosa claro":"#e8c4c6","Violeta claro":"#c5a3d8","Magenta flúor":"#de429a","Amarillo flúor":"#e4ef3b","Naranja flúor":"#ff5700",
  "Nova":"#39254f","Bicolor morado + azul":"#6540b5"
};
const TODOS_LOS_COLORES = Object.keys(COLORES);
const COLORES_NUEVOS = ["Bicolor morado + azul"];
const TRANSLUCIDOS = { "Nova": "radial-gradient(circle at 32% 28%,rgba(255,255,255,.48),transparent 42%),linear-gradient(135deg,#76528e,#39254f 65%,#19151f)" };
const BICOLOR = { "Bicolor morado + azul": "linear-gradient(135deg,#852eb9 0%,#852eb9 48%,#3658a3 52%,#3658a3 100%)" };
const ALIAS_COLORES = {"Morado":"Violeta","Celeste":"Azul celeste","Esmeralda":"Verde esmeralda","Piel":"Piel 720","Lila":"Violeta claro"};
const fondoColor = c => TRANSLUCIDOS[c] || BICOLOR[c] || COLORES[c] || "#ccc";
const CATEGORIAS = ["Hogar","Organización","Decoración","Llaveros","Lámparas","Regalos","Figuras","Personalizados","Otros"];

/* ===== Íconos ===== */
const ICON = {
  wa:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm5.8 14.03c-.24.68-1.42 1.31-1.95 1.36-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.92-4.66-4.1-.13-.18-1.1-1.47-1.1-2.81 0-1.33.7-1.99.95-2.26.24-.27.53-.34.71-.34h.51c.16 0 .38-.06.6.46.23.54.77 1.87.84 2 .07.14.11.3.02.48-.09.18-.14.29-.27.45-.14.16-.28.35-.41.47-.14.13-.28.28-.12.55.16.27.7 1.16 1.51 1.88 1.04.93 1.92 1.22 2.19 1.35.27.14.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.6-.14.25.09 1.57.74 1.84.88.27.13.45.2.52.31.07.11.07.65-.17 1.33Z"/></svg>',
  ig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" width="20" height="20"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>',
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="26" height="26" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
};

/* ===== Utilidades ===== */
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const precio = p => p == null ? "Consultar precio" : "$ " + p.toLocaleString("es-AR");
const coloresDe = p => p.colores === "*" ? TODOS_LOS_COLORES : [...new Set((p.colores || []).map(c => ALIAS_COLORES[c] || c).filter(c => TODOS_LOS_COLORES.includes(c)))];
const waLink = msg => `https://wa.me/${IZZY.whatsapp}?text=${encodeURIComponent(msg)}`;
const waProducto = (p, color) =>
  waLink(`¡Hola! Vi en la página este producto: ${p.nombre}${color ? ` (color ${color})` : ""}. ¿Me pasás info?`);
const waGeneral = () => waLink("¡Hola! Quiero consultar por las impresiones 3D de Izzy.");
const productoURL = p => `producto.html?p=${encodeURIComponent(p.slug)}`;
const diaMadreActivo = () => new Date() <= new Date(IZZY.diaMadre.fecha + "T23:59:59-03:00");
const navidadActiva = () => new Date() <= new Date(IZZY.navidad.fecha + "T23:59:59-03:00");

async function cargarProductos() {
  const r = await fetch("data/productos.json", { cache: "no-cache" });
  // Los productos con "oculto": true no se muestran en ningún lado
  const lista = (await r.json()).filter(p => !p.oculto);
  // Sin productos navideños visibles no se anuncia la Navidad arriba
  if (!lista.some(p => p.navidad)) document.querySelector(".xmas-promo")?.remove();
  return lista;
}

/* ===== Header y footer compartidos ===== */
function marca() {
  return `<a class="brand" href="index.html" aria-label="Izzy Impresiones 3D, inicio">
    <img src="brand/izzy-mark.png" alt="" onerror="this.style.display='none'">
    <span><b>izzy</b><small>IMPRESIONES 3D</small></span></a>`;
}

function montarLayout() {
  const promo = diaMadreActivo()
    ? `<div class="promo">🎁 Día de la Madre: domingo 18/10. Encargá tu regalo antes del ${IZZY.diaMadre.encargarAntes}. <a href="catalogo.html?cat=dia-de-la-madre">Ver regalos</a></div>`
    : navidadActiva()
    ? `<div class="promo xmas-promo">🎄 Navidad en Izzy: decoración y regalos impresos en 3D. Encargá con tiempo. <a href="combo-navidad.html">Armá tu combo navideño</a> · <a href="catalogo.html?cat=navidad">Ver productos</a></div>`
    : "";
  document.body.insertAdjacentHTML("afterbegin", `
    <a class="skip" href="#contenido">Ir al contenido</a>
    ${promo}
    <header class="site-header"><div class="container nav">
      ${marca()}
      <nav class="nav-links" id="menu">
        <a href="catalogo.html">Catálogo</a>
        ${navidadActiva() ? `<a href="combo-navidad.html">🎄 Armá tu combo</a>` : ""}
        <a href="index.html#personalizados">Personalizados</a>
        <a href="index.html#colores">Colores</a>
        <a href="index.html#como-comprar">Cómo comprar</a>
        ${IZZY.resenas ? `<a href="resenas.html">Reseñas</a>` : ""}
      </nav>
      <div style="display:flex;align-items:center;gap:4px">
        <a class="nav-ig" href="${IZZY.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICON.ig}</a>
        <button class="menu-btn" aria-label="Abrir menú" aria-controls="menu" aria-expanded="false">${ICON.menu}</button>
      </div>
    </div></header>`);
  document.body.insertAdjacentHTML("beforeend", `
    <footer class="site-footer"><div class="container">
      <div class="foot-grid">
        <div>${marca()}<p style="opacity:.8;margin-top:16px">Ideas que toman forma.<br>Izzy Impresiones 3D · Corrientes Capital.</p></div>
        <div><h4>Explorá</h4><ul>
          <li><a href="catalogo.html">Todos los productos</a></li>
          <li><a href="index.html#personalizados">Tu idea, en 3D</a></li>
          <li><a href="index.html#colores">Nuestros colores</a></li>
          <li><a href="index.html#como-comprar">Cómo comprar</a></li>
          ${IZZY.resenas ? `<li><a href="resenas.html">Reseñas</a></li>` : ""}
        </ul></div>
        <div><h4>Sigamos en contacto</h4><ul>
          <li><a href="${IZZY.instagram}" target="_blank" rel="noopener">Instagram</a></li>
          <li><a href="${waGeneral()}" target="_blank" rel="noopener">WhatsApp</a></li>
        </ul></div>
      </div>
      <div class="copy">© ${new Date().getFullYear()} Izzy Impresiones 3D</div>
    </div></footer>
    <a class="fab" href="${waGeneral()}" target="_blank" rel="noopener" aria-label="Escribinos por WhatsApp">${ICON.wa}</a>`);
  const btn = $(".menu-btn"), menu = $("#menu");
  btn.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
}

/* ===== Tarjeta de producto ===== */
function tarjeta(p, i = 0) {
  const cols = coloresDe(p).slice(0, 5).map(c => `<i title="${esc(c)}" style="background:${fondoColor(c)}"></i>`).join("");
  const badge = p.dia_de_la_madre && diaMadreActivo() ? `<span class="badge mom-b">Día de la Madre</span>` : p.navidad && navidadActiva() ? `<span class="badge xmas-b">🎄 Navidad</span>` : p.video ? `<span class="badge vid-b">▶ Video</span>` : "";
  return `<article class="card" style="--i:${i % 8}">
    <a class="photo" href="${productoURL(p)}">${badge}<img src="${esc(p.imagenes[0])}" alt="${esc(p.nombre)}" loading="lazy">${p.imagenes[1] ? `<img class="alt" src="${esc(p.imagenes[1])}" alt="" loading="lazy">` : ""}</a>
    <div class="body">
      <div class="meta"><span>${esc(p.categoria)}</span><span class="mini">${cols}</span></div>
      <h3><a href="${productoURL(p)}">${esc(p.nombre)}</a></h3>
      <p class="price">${precio(p.precio)}${p.precio != null ? " <small>ARS</small>" : ""}</p>
      <div class="actions">
        <a href="${productoURL(p)}">Ver detalles</a>
        <a class="wa-link" href="${waProducto(p)}" target="_blank" rel="noopener">${ICON.wa} Consultar</a>
      </div>
    </div></article>`;
}

/* ===== Descripción con formato simple ===== */
function formatoDescripcion(txt) {
  const bloques = String(txt || "").split(/\n\s*\n/);
  return bloques.map(b => {
    const lineas = b.split("\n").map(l => l.trim()).filter(Boolean);
    if (lineas.length && lineas.every(l => /^[*•-]\s/.test(l)))
      return "<ul>" + lineas.map(l => `<li>${esc(l.replace(/^[*•-]\s/, ""))}</li>`).join("") + "</ul>";
    if (lineas.length === 1 && lineas[0].length < 40 && !/[.!?]$/.test(lineas[0]))
      return `<h4>${esc(lineas[0].replace(/:$/, ""))}</h4>`;
    return `<p>${lineas.map(esc).join("<br>")}</p>`;
  }).join("");
}

/* ===== Movimiento ===== */
const sinMovimiento = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Hero: la impresora imprime la perrita al cargar
function impresora() {
  const art = $("#impresora"); if (!art) return;
  const estado = $("#impresora-estado");
  art.classList.add("imprimiendo");
  setTimeout(() => { art.classList.remove("imprimiendo"); estado.textContent = "Hecha capa a capa"; }, 3500);
  // Celular: las piezas se mueven a distinta velocidad al hacer scroll
  if (!matchMedia("(hover: hover)").matches && !sinMovimiento()) {
    let pendiente = false;
    const mover = () => {
      pendiente = false;
      const r = art.getBoundingClientRect();
      if (r.bottom < 0) return;
      const avance = Math.min(Math.max(-r.top / r.height, 0), 1);
      art.querySelectorAll(".pieza").forEach(el => {
        el.style.setProperty("--px", "0px");
        el.style.setProperty("--py", `${(-avance * +el.dataset.prof * 60).toFixed(1)}px`);
      });
    };
    addEventListener("scroll", () => { if (!pendiente) { pendiente = true; requestAnimationFrame(mover); } }, { passive: true });
  }
  // Compu: las piezas siguen al mouse
  if (matchMedia("(hover: hover)").matches && !sinMovimiento()) {
    art.addEventListener("pointermove", e => {
      const r = art.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      art.querySelectorAll(".pieza").forEach(el => {
        const k = +el.dataset.prof * 18;
        el.style.setProperty("--px", `${(x * k).toFixed(1)}px`);
        el.style.setProperty("--py", `${(y * k * .6).toFixed(1)}px`);
      });
    });
    art.addEventListener("pointerleave", () => art.querySelectorAll(".pieza").forEach(el => { el.style.setProperty("--px", "0px"); el.style.setProperty("--py", "0px"); }));
  }
}

// Sección de colores: tocá un color, el dragón cambia de color y escupe fuego
function probador() {
  const cont = $("#swatches"), pieza = $("#probador"), nombre = $("#probador-nombre");
  const inicial = "Verde";
  const orden = [...COLORES_NUEVOS, ...TODOS_LOS_COLORES.filter(c => !COLORES_NUEVOS.includes(c))];
  cont.innerHTML = orden.map(c =>
    `<button type="button" class="sw" data-c="${esc(c)}" aria-pressed="${c === inicial}"><i style="background:${fondoColor(c)}"></i>${esc(c)}${COLORES_NUEVOS.includes(c) ? ` <em class="nuevo">Nuevo</em>` : ""}</button>`).join("");
  pieza.style.setProperty("--c", COLORES[inicial]);
  pieza.innerHTML = `<div class="dragon-foto">
      <span class="tinte"></span>
      <img src="img/dragon-colores.webp" alt="" width="724" height="802" loading="lazy">
      <svg class="fuego" viewBox="0 0 200 80" aria-hidden="true">
        <path class="llama l1" d="M200 40 C170 20 130 26 90 10 C100 30 70 36 50 30 C64 44 30 52 4 46 C30 64 70 66 100 60 C140 56 170 54 200 44 Z"/>
        <path class="llama l2" d="M200 41 C176 30 150 34 120 26 C128 38 110 44 96 42 C112 52 150 54 200 44 Z"/>
        <path class="llama l3" d="M200 42 C186 36 172 38 156 36 C160 42 152 46 146 46 C162 50 182 48 200 44 Z"/>
        <circle class="chispa" cx="150" cy="34" r="2.6" style="--dx:-50px;--dy:-26px;--t:0s"/>
        <circle class="chispa" cx="140" cy="46" r="2" style="--dx:-60px;--dy:14px;--t:.1s"/>
        <circle class="chispa" cx="160" cy="40" r="2.2" style="--dx:-44px;--dy:-38px;--t:.2s"/>
        <circle class="chispa" cx="130" cy="42" r="1.8" style="--dx:-70px;--dy:-6px;--t:.15s"/>
      </svg>
    </div>`;
  const dragon = $(".dragon-foto", pieza);
  const fuego = () => {
    dragon.classList.remove("escupe"); void dragon.getBoundingClientRect(); dragon.classList.add("escupe");
  };
  dragon.addEventListener("animationend", e => { if (e.animationName === "fuego-vis") dragon.classList.remove("escupe"); });
  pieza.addEventListener("click", fuego);
  pieza.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fuego(); } });
  cont.addEventListener("click", e => {
    const b = e.target.closest(".sw"); if (!b) return;
    cont.querySelectorAll(".sw").forEach(x => x.setAttribute("aria-pressed", x === b));
    pieza.style.setProperty("--c", COLORES[b.dataset.c]);
    pieza.classList.toggle("translucido", b.dataset.c in TRANSLUCIDOS);
    nombre.textContent = b.dataset.c;
    fuego();
  });
}

// Cinta: se duplica el contenido para que el movimiento sea continuo
function cinta() {
  const ul = $(".marquee ul"); if (!ul) return;
  [...ul.children].forEach(li => { const c = li.cloneNode(true); c.setAttribute("aria-hidden", "true"); ul.appendChild(c); });
}

// Cuenta regresiva hasta el último día para encargar
function cuentaRegresiva() {
  const el = $("#reloj"); if (!el || $("#dia-madre").hidden) return;
  const fin = new Date(IZZY.diaMadre.encargarHasta);
  const pintar = () => {
    const ms = fin - new Date();
    if (ms <= 0) { el.innerHTML = `<p>Se terminó el plazo recomendado. Escribinos y vemos si llegamos.</p>`; return false; }
    const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60;
    el.innerHTML = [[d, d === 1 ? "día" : "días"], [h, "horas"], [m, "min"]]
      .map(([v, l]) => `<div><b>${String(v).padStart(2, "0")}</b><small>${l}</small></div>`).join("")
      + `<div style="background:none;text-align:left;align-self:center"><small>para encargar a tiempo</small></div>`;
    return true;
  };
  el.hidden = false;
  if (pintar()) { const t = setInterval(() => { if (!pintar()) clearInterval(t); }, 30000); }
}

// Cuenta regresiva hasta Navidad (con segundos)
function cuentaNavidad() {
  const el = $("#reloj-navidad"); if (!el || $("#navidad").hidden) return;
  const fin = new Date(IZZY.navidad.llega);
  const pintar = () => {
    const ms = fin - new Date();
    if (ms <= 0) { el.innerHTML = `<p>¡Feliz Navidad! 🎄 Gracias por elegirnos.</p>`; return false; }
    const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
    el.innerHTML = [[d, d === 1 ? "día" : "días"], [h, "horas"], [m, "min"], [s, "seg"]]
      .map(([v, l]) => `<div><b>${String(v).padStart(2, "0")}</b><small>${l}</small></div>`).join("")
      + `<div class="fin"><small>para Navidad</small></div>`;
    return true;
  };
  el.hidden = false;
  if (pintar()) { const t = setInterval(() => { if (!pintar()) clearInterval(t); }, 1000); }
}

// Las tarjetas con más de una foto las van alternando solas (celu y compu)
const fotos = { io: null, visibles: new Set(), tic: 0 };
function alternarFotos(raiz = document) {
  if (!("IntersectionObserver" in window)) return;
  if (!fotos.io) {
    fotos.io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? fotos.visibles.add(e.target) : fotos.visibles.delete(e.target)), { threshold: .5 });
    setInterval(() => {
      fotos.tic++;
      fotos.visibles.forEach(ph => {
        if (!ph.isConnected) { fotos.visibles.delete(ph); return; }
        if ((fotos.tic + +ph.dataset.n) % 2 === 0) ph.classList.toggle("otra");
      });
    }, 2200);
  }
  raiz.querySelectorAll(".card .photo").forEach((ph, i) => {
    if (ph.dataset.n || !ph.querySelector("img.alt")) return;
    ph.dataset.n = i; fotos.io.observe(ph);
  });
}

// Las tarjetas entran escalonadas cuando aparecen en pantalla
function revelarGrillas() {
  if (sinMovimiento() || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visto"); io.unobserve(e.target); }
  }), { threshold: .12 });
  document.querySelectorAll(".grid").forEach(g => { g.classList.add("revelar"); io.observe(g); });
}

/* ===== Páginas ===== */
async function paginaInicio() {
  const productos = await cargarProductos();
  const ultimos = [...productos].sort((a, b) => b.orden - a.orden).slice(0, 6);
  $("#ultimos").innerHTML = ultimos.map((p, i) => tarjeta(p, i)).join("");

  const mom = productos.filter(p => p.dia_de_la_madre);
  if (diaMadreActivo() && mom.length) {
    $("#dia-madre").hidden = false;
    $("#dia-madre-grid").innerHTML = mom.slice(0, 4).map((p, i) => tarjeta(p, i)).join("");
  }
  const xmas = [...productos.filter(p => p.navidad)].sort((a, b) => b.orden - a.orden);
  if (navidadActiva() && xmas.length) {
    $("#navidad").hidden = false;
    $("#navidad-grid").innerHTML = xmas.slice(0, 8).map((p, i) => tarjeta(p, i)).join("");
  }
  $("#ver-todos").textContent = `Ver los ${productos.length} →`;
  impresora();
  probador();
  cinta();
  cuentaRegresiva();
  cuentaNavidad();
  revelarGrillas();
  alternarFotos();
  document.querySelectorAll("[data-wa]").forEach(a => {
    a.href = waLink(a.dataset.wa);
    a.target = "_blank"; a.rel = "noopener";
  });
}

async function paginaCatalogo() {
  const productos = await cargarProductos();
  const params = new URLSearchParams(location.search);
  let cat = params.get("cat") || "todos";
  if (cat === "dia-de-la-madre" && !diaMadreActivo()) cat = "todos";
  if (cat === "navidad" && (!navidadActiva() || !productos.some(p => p.navidad))) cat = "todos";
  let orden = "sugerido", q = "";

  const chips = [["todos", "Todos"]];
  if (navidadActiva() && productos.some(p => p.navidad)) chips.push(["navidad", "🎄 Navidad"]);
  if (diaMadreActivo() && productos.some(p => p.dia_de_la_madre)) chips.push(["dia-de-la-madre", "🎁 Día de la Madre"]);
  CATEGORIAS.filter(c => productos.some(p => p.categoria === c)).forEach(c => chips.push([c, c]));
  const cont = $("#chips");
  cont.innerHTML = chips.map(([v, l]) => `<button class="chip${v === "dia-de-la-madre" ? " mom-chip" : v === "navidad" ? " xmas-chip" : ""}" data-v="${esc(v)}">${esc(l)}</button>`).join("");

  function render() {
    const armador = $("#combo-navidad-catalogo");
    if (armador) armador.hidden = cat !== "navidad" || !!q;
    cont.querySelectorAll(".chip").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === cat));
    let lista = productos.filter(p =>
      cat === "todos" ? true : cat === "dia-de-la-madre" ? p.dia_de_la_madre : cat === "navidad" ? p.navidad : p.categoria === cat);
    if (q) {
      const t = q.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
      lista = lista.filter(p => (p.nombre + " " + p.categoria).toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").includes(t));
    }
    if (orden === "menor") lista.sort((a, b) => (a.precio ?? 1e12) - (b.precio ?? 1e12));
    if (orden === "mayor") lista.sort((a, b) => (b.precio ?? -1) - (a.precio ?? -1));
    if (orden === "nuevos") lista.sort((a, b) => b.orden - a.orden);
    $("#count").textContent = `${lista.length} producto${lista.length === 1 ? "" : "s"}`;
    $("#grid").innerHTML = lista.length ? lista.map((p, i) => tarjeta(p, i)).join("")
      : `<p class="empty">No encontramos productos. ¿Lo buscás personalizado? <a href="${waGeneral()}" target="_blank" rel="noopener">Escribinos</a>.</p>`;
    alternarFotos($("#grid"));
  }
  cont.addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    cat = b.dataset.v;
    const u = new URL(location); cat === "todos" ? u.searchParams.delete("cat") : u.searchParams.set("cat", cat);
    history.replaceState(null, "", u);
    render();
  });
  $("#sort").addEventListener("change", e => { orden = e.target.value; render(); });
  $("#search").addEventListener("input", e => { q = e.target.value.trim(); render(); });
  render();
}

async function paginaProducto() {
  const productos = await cargarProductos();
  const slug = new URLSearchParams(location.search).get("p");
  const p = productos.find(x => x.slug === slug);
  const main = $("#contenido");
  if (!p) {
    main.innerHTML = `<div class="container" style="padding:80px 0"><h1>No encontramos ese producto</h1><p class="lead">Puede que ya no esté en el catálogo.</p><a class="btn" href="catalogo.html">Ver el catálogo</a></div>`;
    return;
  }
  document.title = `${p.nombre} | Izzy Impresiones 3D`;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.content = p.descripcion.split("\n")[0].slice(0, 155);

  const cols = coloresDe(p);
  let color = cols[0] || null;
  // Vista previa de color: solo en productos marcados con "vista_previa": true
  const previa = p.vista_previa === true && cols.length > 1 && typeof window.vistaPreviaColor === "function";
  let fotoActual = p.imagenes[0], colorPrevia = null, turno = 0;
  const mostrarFoto = async () => {
    const t = ++turno, img = $("#foto"), caja = main.querySelector(".previa");
    verVideo(false);
    if (!colorPrevia) { img.src = fotoActual; if (caja) caja.hidden = true; return; }
    img.classList.add("pintando");
    const url = await window.vistaPreviaColor(fotoActual, COLORES[colorPrevia], p.imagenes[0]);
    if (t !== turno) return;
    img.classList.remove("pintando");
    img.src = url || fotoActual;
    caja.hidden = !url;
    if (url) $("#previa-txt").textContent = `Vista previa en ${colorPrevia}`;
  };
  // Video del producto (opcional): "video": "img/productos/archivo.mp4"
  const verVideo = on => {
    const v = $("#vid"), img = $("#foto");
    if (!v) return;
    v.hidden = !on; img.hidden = on;
    main.querySelector(".gallery .main").classList.toggle("con-video", on);
    if (on) { v.currentTime = 0; v.play().catch(() => {}); } else v.pause();
  };
  const nThumbs = p.imagenes.length + (p.video ? 1 : 0);
  main.innerHTML = `<div class="container">
    <nav class="crumbs"><a href="index.html">Inicio</a><span>/</span><a href="catalogo.html">Catálogo</a><span>/</span>${esc(p.nombre)}</nav>
    <div class="detail">
      <div class="gallery">
        <div class="main${p.video ? " con-video" : ""}"><img id="foto" src="${esc(p.imagenes[0])}" alt="${esc(p.nombre)}"${p.video ? " hidden" : ""}>
          ${p.video ? `<video id="vid" src="${esc(p.video)}" poster="${esc(p.imagenes[0])}" autoplay muted loop playsinline controls preload="metadata"></video>` : ""}
          ${previa ? `<div class="previa" hidden><span id="previa-txt"></span><button type="button" id="previa-off">Ver foto original</button></div>` : ""}</div>
        ${nThumbs > 1 ? `<div class="thumbs">${p.video ? `<button class="t-video" aria-label="Ver video" aria-pressed="true" data-video="1"><img src="${esc(p.imagenes[0])}" alt="" loading="lazy"><span aria-hidden="true">▶</span></button>` : ""}${p.imagenes.map((u, i) =>
          `<button aria-label="Ver foto ${i + 1}" aria-pressed="${i === 0 && !p.video}" data-src="${esc(u)}"><img src="${esc(u)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
      </div>
      <div class="d-copy">
        <span class="eyebrow">${esc(p.categoria)}</span>
        <h1>${esc(p.nombre)}</h1>
        <p class="d-price">${precio(p.precio)}${p.precio != null ? " <small>ARS</small>" : ""}</p>
        <span class="stock">Disponible para pedir · listo en 1 a 2 días</span>
        <div class="desc">${formatoDescripcion(p.descripcion)}</div>
        ${cols.length ? `<fieldset class="picker"><legend>Elegí tu color: <strong id="color-nombre">${esc(color)}</strong></legend>
          <div>${cols.map((c, i) => `<button style="background:${fondoColor(c)}" title="${esc(c)}" aria-label="${esc(c)}" aria-pressed="${i === 0}" data-c="${esc(c)}"></button>`).join("")}</div>
          ${previa ? `<small class="previa-tip">Tocá un color para ver cómo queda.</small>` : ""}<small>Los tonos son orientativos y pueden variar según la pantalla y el material.</small></fieldset>` : ""}
        <a id="wa-btn" class="btn wa" href="${waProducto(p, color)}" target="_blank" rel="noopener">${ICON.wa} Pedir por WhatsApp</a>
        <div class="notes"><span>Hecho con impresión 3D</span><span>Seña por transferencia</span><span>Entrega en Corrientes Capital</span></div>
      </div>
    </div>
    <section style="padding-top:20px">
      <div class="section-head"><h2>También te puede gustar</h2><a class="text-link" href="catalogo.html">Ver todos →</a></div>
      <div class="grid">${productos.filter(x => x.categoria === p.categoria && x.slug !== p.slug).slice(0, 4).map(tarjeta).join("")}</div>
    </section></div>`;

  alternarFotos(main);
  main.addEventListener("click", e => {
    const t = e.target.closest(".thumbs button");
    if (t && t.dataset.video) {
      ++turno; verVideo(true);
      main.querySelectorAll(".thumbs button").forEach(b => b.setAttribute("aria-pressed", b === t));
    } else if (t) {
      fotoActual = t.dataset.src;
      mostrarFoto();
      main.querySelectorAll(".thumbs button").forEach(b => b.setAttribute("aria-pressed", b === t));
    }
    if (e.target.closest("#previa-off")) { colorPrevia = null; mostrarFoto(); }
    const c = e.target.closest(".picker button");
    if (c) {
      color = c.dataset.c;
      $("#color-nombre").textContent = color;
      main.querySelectorAll(".picker button").forEach(b => b.setAttribute("aria-pressed", b === c));
      $("#wa-btn").href = waProducto(p, color);
      if (previa) { colorPrevia = color; mostrarFoto(); }
    }
  });
}

/* ===== Arranque ===== */
document.addEventListener("DOMContentLoaded", () => {
  montarLayout();
  const page = document.body.dataset.page;
  const run = { inicio: paginaInicio, catalogo: paginaCatalogo, producto: paginaProducto }[page];
  if (run) run().catch(err => {
    console.error(err);
    const m = $("#contenido");
    if (m) m.insertAdjacentHTML("afterbegin", `<p class="container empty">No se pudieron cargar los productos. Probá recargar la página.</p>`);
  });
});
