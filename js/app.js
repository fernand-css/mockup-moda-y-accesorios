/* Mockup Chorify: navegación por pantallas con hash (#/ruta). Sin backend: estado en localStorage. */
(() => {
  'use strict';

  /* ---------- utilidades ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const fmt = n => '$' + Math.round(n).toLocaleString('es-CL');
  const byId = id => PRODUCTOS.find(p => p.id === Number(id));
  const precioDe = p => p.oferta || p.precio;
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const I = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.6-4 4.6-6 8-6s6.4 2 8 6"/>',
    bag: '<path d="M5 8h14l-1.2 12.2H6.2L5 8z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>',
    truck: '<path d="M3 6h11v10H3z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
    swap: '<path d="M7 7h12l-3-3"/><path d="M17 17H5l3 3"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    chevL: '<path d="m15 5-7 7 7 7"/>',
    chevR: '<path d="m9 5 7 7-7 7"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    minus: '<path d="M5 12h14"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    trash: '<path d="M4 7h16"/><path d="M9 7V4.5h6V7"/><path d="M6.5 7l1 13h9l1-13"/>',
    pin: '<path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.3"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    map: '<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z"/><path d="M9 4v13.5M15 6.5V20"/>',
    card: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h3"/>',
    bank: '<path d="M3 10 12 4l9 6"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
    cash: '<rect x="3" y="7" width="18" height="10" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6.5 10v4M17.5 10v4"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    video: '<rect x="3" y="6.5" width="12.5" height="11" rx="2"/><path d="m15.5 10.5 5-3v9l-5-3"/>',
    grid: '<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16"/>',
    play: '<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="m10 9 5 3-5 3z"/>',
    tagged: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="12" cy="10" r="2.6"/><path d="M7.5 18c1-2.4 2.6-3.6 4.5-3.6s3.5 1.2 4.5 3.6"/>',
    mail: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m3.5 6.5 8.5 7 8.5-7"/>',
  };
  const icon = (n, cls = '') => `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;

  /* ---------- estado ---------- */
  const CLAVE = 'chorify-mockup';
  const INICIAL = { cart: [], favs: [], cupon: null, cookies: null, entrega: 'despacho', comuna: 'Chillán', pago: 'webpay', pedido: null, verReq: false, tourAbierto: false };
  let state;
  try { state = { ...INICIAL, ...JSON.parse(localStorage.getItem(CLAVE) || '{}') }; } catch (e) { state = { ...INICIAL }; }
  const save = () => { try { localStorage.setItem(CLAVE, JSON.stringify(state)); } catch (e) { /* modo privado */ } updateBadges(); };

  let perso = { paso: 'diseno', tipo: 'polera', tema: 'flores', intensidad: 'sutil', base: '#FBFAF6', ubicacion: 'pecho', talla: 'M', idea: '', canal: 'instagram', desdeId: null };
  let pdp = { id: null, talla: null, qty: 1, vista: 'completa' };
  let draft = { nombre: '', correo: '', telefono: '', direccion: '', terminos: false, promos: false };

  const NAV = [
    ['inicio', 'Inicio'], ['categoria/prendas', 'Prendas'], ['categoria/calzado', 'Calzado'],
    ['categoria/accesorios', 'Accesorios'], ['ofertas', 'Ofertas'], ['personalizar', 'Personaliza'],
    ['nosotros', 'Quiénes somos'], ['ayuda', 'Ayuda y contacto'],
  ];
  const TOUR = [
    ['inicio', 'Inicio'], ['categoria/prendas', 'Categoría'], ['producto/1', 'Ficha de producto'],
    ['personalizar', 'Personalización (técnica)'], ['carrito', 'Carrito'], ['pago', 'Pago'], ['confirmacion', 'Confirmación'],
  ];
  const EXTRA = [
    ['instagram', 'Perfil de Instagram'], ['politicas', 'Políticas y servicios'], ['nosotros', 'Quiénes somos'],
    ['ofertas', 'Ofertas y cupones'], ['favoritos', 'Favoritos'], ['ayuda', 'Ayuda y contacto'],
  ];

  /* ---------- piezas comunes ---------- */
  const migas = items => `<nav class="migas" aria-label="Ruta"><ol>${items.map(([t, h]) =>
    `<li>${h ? `<a href="${h}">${t}</a>` : `<span aria-current="page">${t}</span>`}</li>`).join('')}</ol></nav>`;

  const priceHTML = p => p.oferta
    ? `<span class="now">${fmt(p.oferta)}</span> <s aria-label="Precio normal ${fmt(p.precio)}">${fmt(p.precio)}</s>`
    : `<span class="now">${fmt(p.precio)}</span>`;

  function card(p, extra = '') {
    const fav = state.favs.includes(p.id);
    const pct = p.oferta ? Math.round((1 - p.oferta / p.precio) * 100) : 0;
    return `<article class="card">
      <div class="card-top">
        <a class="card-media" href="#/producto/${p.id}" style="--tint:${TINTES[p.tema]}" tabindex="-1" aria-hidden="true">${Ilus.prenda(p)}</a>
        <button class="fav ${fav ? 'on' : ''}" data-action="fav" data-id="${p.id}" aria-pressed="${fav}" aria-label="Guardar ${p.nombre} en favoritos">${icon('heart')}</button>
        ${p.oferta ? `<span class="tag oferta">−${pct} %</span>` : p.nuevo ? '<span class="tag">Nuevo</span>' : ''}
      </div>
      <h3 class="card-title"><a href="#/producto/${p.id}">${p.nombre}</a></h3>
      <p class="card-meta">${TEMAS[p.tema]}, ${p.intensidad}</p>
      <p class="price" data-req="RF2">${priceHTML(p)}</p>
      ${extra}
    </article>`;
  }

  const avisoRetracto = () => `<div class="aviso-retracto" role="note" data-req="Ley 19.496">
      <p class="aviso-t">Sin derecho a retracto</p>
      <p>Las prendas personalizadas se hacen según tus indicaciones, por eso no tienen derecho a retracto. Sí tienen 6 meses de garantía legal si llegan con una falla.</p>
    </div>`;

  function totales() {
    const subtotal = state.cart.reduce((s, i) => s + i.precio * i.qty, 0);
    const cupon = CUPONES[state.cupon];
    const descuento = cupon ? Math.round(subtotal * cupon.pct) : 0;
    const neto = subtotal - descuento;
    let envio = 0;
    if (state.entrega === 'despacho' && subtotal > 0 && neto < ENVIO.gratisDesde) {
      envio = ENVIO.locales.includes(state.comuna) ? ENVIO.local : ENVIO.region;
    }
    return { subtotal, descuento, envio, total: neto + envio };
  }

  const itemImg = i => (i.custom ? i.custom : byId(i.id));

  function resumenHTML(t, opc = {}) {
    const envioTxt = state.entrega === 'retiro' ? 'Retiro en tienda' : `Despacho a ${state.comuna}`;
    return `<h2>Resumen</h2>
      ${opc.items ? `<ul class="mini-items">${state.cart.map(i => { const p = itemImg(i); return `
        <li><span class="mini-thumb" style="background:${TINTES[p.tema]}">${Ilus.prenda(p)}</span>
        <span><strong>${i.nombre}</strong><span class="muted">Talla ${i.talla}, ${i.qty} u.</span></span><span class="num">${fmt(i.precio * i.qty)}</span></li>`; }).join('')}</ul>` : ''}
      ${opc.cupon ? `<form class="cupon" data-form="cupon">
          <label for="cupon-in">Cupón de descuento</label>
          <div class="cupon-row"><input id="cupon-in" name="codigo" placeholder="Ej.: BIENVENIDA10" value="${esc(state.cupon || '')}" autocomplete="off"><button class="btn small ghost" type="submit">Aplicar</button></div>
          <p class="cupon-msg ${state.cupon ? 'ok' : ''}" id="cupon-msg" aria-live="polite">${state.cupon ? `Cupón aplicado: ${CUPONES[state.cupon].texto}.` : ''}</p>
        </form>
        <label class="field compact"><span>Calcula tu envío</span>
          <select data-envio id="envio-sel">
            <option value="retiro" ${state.entrega === 'retiro' ? 'selected' : ''}>Retiro en tienda, gratis</option>
            ${COMUNAS_NUBLE.map(c => `<option value="${c}" ${state.entrega === 'despacho' && state.comuna === c ? 'selected' : ''}>Despacho a ${c}</option>`).join('')}
          </select></label>` : ''}
      <dl class="totales">
        <div><dt>Subtotal</dt><dd>${fmt(t.subtotal)}</dd></div>
        ${t.descuento ? `<div class="desc"><dt>Descuento ${esc(state.cupon)}</dt><dd>−${fmt(t.descuento)}</dd></div>` : ''}
        <div><dt>Envío <small>${envioTxt}</small></dt><dd>${t.envio === 0 ? 'Gratis' : fmt(t.envio)}</dd></div>
        <div class="total"><dt>Total</dt><dd>${fmt(t.total)}</dd></div>
      </dl>`;
  }

  /* ---------- recomendación basada en contenido (sección 8 del informe) ---------- */
  function recomendar(p) {
    const W = { tema: 1, intensidad: 0.6, tipo: 0.8 };
    const norma = W.tema ** 2 + W.intensidad ** 2 + W.tipo ** 2;
    return PRODUCTOS.filter(o => o.id !== p.id).map(o => {
      let dot = 0; const motivos = [];
      if (o.tema === p.tema) { dot += W.tema ** 2; motivos.push(TEMAS[o.tema].toLowerCase()); }
      if (o.intensidad === p.intensidad) { dot += W.intensidad ** 2; motivos.push(o.intensidad); }
      if (o.tipo === p.tipo) { dot += W.tipo ** 2; motivos.push(TIPOS[o.tipo].toLowerCase()); }
      return { p: o, sim: dot / norma, motivos };
    }).filter(r => r.sim > 0)
      .sort((a, b) => b.sim - a.sim || Math.abs(precioDe(a.p) - precioDe(p)) - Math.abs(precioDe(b.p) - precioDe(p)))
      .slice(0, 4);
  }

  /* ---------- pantallas ---------- */
  const destacado = (p, etiqueta) => `<a class="destacado" href="#/producto/${p.id}">
      <span class="circle" style="background:${TINTES[p.tema]}">${Ilus.prenda(p)}</span>
      <span class="destacado-txt"><span class="kicker">${etiqueta}</span><strong>${p.nombre}</strong><span class="price">${fmt(precioDe(p))}</span></span>
    </a>`;

  const catTile = (href, nombre, sub, p, tinte, req) => `<a class="cat" href="${href}" ${req ? `data-req="${req}"` : ''}>
      <span class="cat-circle" style="background:${tinte}">${Ilus.prenda(p)}</span>
      <span class="cat-name">${nombre}</span><span class="cat-sub">${sub}</span>
    </a>`;

  function bloqueResenas() {
    return `<section class="seccion resenas" data-req="RF4">
      <div class="block-head"><h2>Lo que dicen nuestras clientas</h2></div>
      <div class="resenas-grid">${RESENAS.map(r => { const p = byId(r.producto); return `
        <figure class="resena">
          <div class="resena-foto" style="background:${TINTES[p.tema]}">${Ilus.prenda(p)}<span class="foto-nota">Foto de la clienta</span></div>
          <figcaption>
            <p class="stars" aria-label="${r.estrellas} de 5 estrellas"><span aria-hidden="true">${'★'.repeat(r.estrellas)}<span class="off">${'★'.repeat(5 - r.estrellas)}</span></span></p>
            <blockquote>${r.texto}</blockquote>
            <p class="autora">${r.autora}, ${r.ciudad}<span>Compró ${p.nombre}</span></p>
          </figcaption>
        </figure>`; }).join('')}</div>
      <h3 class="sub-h">Personalizados que ya hicimos</h3>
      <div class="portafolio">${PORTAFOLIO.map(w => `<figure><div class="porta-img" style="background:${TINTES[w.tema]}">${Ilus.prenda(w)}</div><figcaption>${w.texto}</figcaption></figure>`).join('')}</div>
      <p class="nota">Reseñas y fotos de ejemplo para el mockup. En la tienda solo se publicarán reseñas reales, con el permiso de cada clienta.</p>
    </section>`;
  }

  function viewInicio() {
    const p1 = byId(1);
    const persoTile = { tipo: 'polera', tema: 'gamer', intensidad: 'sutil', ubicacion: 'centro', base: '#FBFAF6', motivo: ['#8C78C9', '#F2A7BC'] };
    return `<div class="wrap">
      <section class="hero" data-req="RNF3">
        <div class="hero-main">
          <div class="hero-copy">
            <h1>Flores, plantas y un guiño anime, todo en pastel.</h1>
            <p class="lead">Poleras, vestidos y accesorios con diseños originales y sutiles, para salir. ¿Quieres uno único? Lo diseñamos contigo y apruebas la maqueta antes de pagar.</p>
            <div class="actions">
              <a class="btn primary" href="#/categoria/prendas">Ver prendas</a>
              <a class="btn ghost" href="#/personalizar">Personalizar una polera</a>
            </div>
          </div>
          <div class="hero-art" aria-hidden="true">
            <span class="arch"></span>
            <div class="g g1">${Ilus.prenda(byId(4))}</div>
            <div class="g g2">${Ilus.prenda(p1)}</div>
          </div>
        </div>
        <div class="hero-side">
          ${destacado(p1, 'Lo más pedido')}
          ${destacado(byId(11), 'Recién llegados')}
        </div>
      </section>

      <ul class="trust" data-req="RF2, RF3, RF5">
        <li>${icon('truck')}<span><strong>Envíos en la Región de Ñuble</strong>Gratis sobre ${fmt(ENVIO.gratisDesde)}</span></li>
        <li>${icon('lock')}<span><strong>Pago seguro con Webpay</strong>Débito o crédito</span></li>
        <li>${icon('swap')}<span><strong>Cambios por talla</strong>Y 10 días de retracto</span></li>
        <li>${icon('receipt')}<span><strong>Boleta electrónica</strong>Y código de seguimiento</span></li>
      </ul>

      <section class="seccion">
        <div class="block-head"><h2>Categorías principales</h2>
          <div class="arrows">
            <button class="round" data-action="scroll-cats" data-d="-1" aria-label="Ver categorías anteriores">${icon('chevL')}</button>
            <button class="round" data-action="scroll-cats" data-d="1" aria-label="Ver más categorías">${icon('chevR')}</button>
          </div>
        </div>
        <div class="cats" id="cats">
          ${catTile('#/categoria/prendas', 'Prendas', 'Poleras, vestidos y faldas', byId(7), TINTES.flores)}
          ${catTile('#/categoria/calzado', 'Calzado', 'Zapatillas pintadas', byId(9), TINTES.plantas)}
          ${catTile('#/categoria/accesorios', 'Accesorios', 'Aros y bolsos', byId(11), TINTES.gamer)}
          ${catTile('#/personalizar', 'Personaliza la tuya', 'Con maqueta antes de pagar', persoTile, '#F7EBB8', 'RF1')}
          ${catTile('#/ofertas', 'Ofertas', 'Rebajas y cupones', byId(6), '#E1ECF5')}
        </div>
      </section>

      <section class="nuevo">
        <div class="nuevo-copy">
          <h2>Lo nuevo en accesorios</h2>
          <p>Aros Pétalo y Corazón pixel: argollas livianas con colgantes de resina en tonos pastel.</p>
          <a class="btn ghost" href="#/categoria/accesorios">Ver accesorios</a>
        </div>
        <div class="nuevo-art" aria-hidden="true"><div>${Ilus.prenda(byId(11))}</div><div>${Ilus.prenda(byId(12))}</div></div>
      </section>

      <section class="seccion">
        <div class="block-head"><h2>Las más pedidas</h2><a class="link" href="#/categoria/prendas">Ver todas las prendas</a></div>
        <div class="grid">${PRODUCTOS.filter(p => p.top).map(p => card(p)).join('')}</div>
      </section>

      ${bloqueResenas()}

      <section class="ig-cta">
        <div><h2>¿Dudas con tu talla o tu diseño?</h2><p>Escríbenos por mensaje directo en Instagram. Te asesora una persona del equipo, no un bot.</p></div>
        <a class="btn primary" href="#/instagram">Ver nuestro Instagram</a>
      </section>
    </div>`;
  }

  function viewCategoria(slug, q) {
    const cat = CATEGORIAS[slug];
    if (!cat) return viewNoEncontrada();
    const tema = q.get('tema') || 'todos';
    const int = q.get('int') || 'todas';
    const orden = q.get('orden') || 'destacados';
    let lista = PRODUCTOS.filter(p => p.cat === slug);
    const total = lista.length;
    if (tema !== 'todos') lista = lista.filter(p => p.tema === tema);
    if (int !== 'todas') lista = lista.filter(p => p.intensidad === int);
    if (orden === 'menor') lista.sort((a, b) => precioDe(a) - precioDe(b));
    if (orden === 'mayor') lista.sort((a, b) => precioDe(b) - precioDe(a));
    const url = (k, v) => {
      const n = new URLSearchParams(q);
      if (v === 'todos' || v === 'todas') n.delete(k); else n.set(k, v);
      const s = n.toString();
      return `#/categoria/${slug}${s ? '?' + s : ''}`;
    };
    const chip = (k, v, txt, actual) => `<a class="chip ${actual === v ? 'on' : ''}" href="${url(k, v)}" ${actual === v ? 'aria-current="true"' : ''}>${txt}</a>`;
    return `<div class="wrap">
      ${migas([['Inicio', '#/inicio'], [cat.nombre]])}
      <header class="page-head"><h1>${cat.nombre}</h1><p>${cat.intro}</p></header>
      <div class="filtros">
        <div class="filtro" role="group" aria-label="Filtrar por tema"><span class="filtro-lbl">Tema</span>${chip('tema', 'todos', 'Todos', tema)}${Object.entries(TEMAS).map(([k, t]) => chip('tema', k, t, tema)).join('')}</div>
        <div class="filtro" role="group" aria-label="Filtrar por intensidad"><span class="filtro-lbl">Intensidad</span>${chip('int', 'todas', 'Todas', int)}${chip('int', 'sutil', 'Sutil', int)}${chip('int', 'intermedio', 'Intermedio', int)}</div>
        <label class="orden">Ordenar por
          <select data-orden="${slug}">
            <option value="destacados" ${orden === 'destacados' ? 'selected' : ''}>Destacados</option>
            <option value="menor" ${orden === 'menor' ? 'selected' : ''}>Menor precio</option>
            <option value="mayor" ${orden === 'mayor' ? 'selected' : ''}>Mayor precio</option>
          </select>
        </label>
      </div>
      <p class="count">${lista.length} de ${total} productos</p>
      ${lista.length ? `<div class="grid">${lista.map(p => card(p)).join('')}</div>`
        : `<div class="empty"><p>No hay productos con esos filtros.</p><a class="btn ghost" href="#/categoria/${slug}">Quitar filtros</a></div>`}
    </div>`;
  }

  function viewProducto(id) {
    const p = byId(id);
    if (!p) return viewNoEncontrada();
    if (pdp.id !== p.id) pdp = { id: p.id, talla: p.cat === 'accesorios' ? 'Única' : null, qty: 1, vista: 'completa' };
    const fav = state.favs.includes(p.id);
    const thumb = (v, svg, txt) => `<button class="thumb ${pdp.vista === v ? 'on' : ''}" data-action="vista" data-v="${v}" aria-pressed="${pdp.vista === v}" style="background:${TINTES[p.tema]}">${svg}<span class="sr-only">${txt}</span></button>`;
    return `<div class="wrap">
      ${migas([['Inicio', '#/inicio'], [CATEGORIAS[p.cat].nombre, '#/categoria/' + p.cat], [p.nombre]])}
      <div class="pdp">
        <div class="pdp-gallery">
          <div class="pdp-main" style="background:${TINTES[p.tema]}">${pdp.vista === 'detalle' ? Ilus.detalle(p) : Ilus.prenda(p, { titulo: p.nombre })}</div>
          <div class="pdp-thumbs" role="group" aria-label="Vistas del producto">
            ${thumb('completa', Ilus.prenda(p), 'Vista completa')}
            ${thumb('detalle', Ilus.detalle(p), 'Detalle del estampado')}
          </div>
        </div>
        <div class="pdp-info">
          <p class="pdp-cat">${TIPOS[p.tipo]}, ${TEMAS[p.tema].toLowerCase()}</p>
          <h1>${p.nombre}</h1>
          <p class="pdp-price" data-req="RF2">${priceHTML(p)}</p>
          <p>${p.desc}</p>
          <dl class="attrs">
            <div><dt>Tema</dt><dd>${TEMAS[p.tema]}</dd></div>
            <div><dt>Intensidad</dt><dd>${cap(p.intensidad)}</dd></div>
            <div><dt>Material</dt><dd>${MATERIALES[p.tipo]}</dd></div>
          </dl>
          <fieldset class="tallas">
            <legend>Talla</legend>
            ${p.cat !== 'accesorios' ? '<button type="button" class="link guia-link" data-action="guia">Guía de tallas</button>' : ''}
            <div class="talla-opts">${TALLAS[p.cat].map(t => `<label class="talla"><input type="radio" name="talla" value="${t}" data-pdp-talla ${pdp.talla === t ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>
            <p class="error" id="talla-error" hidden>Elige una talla para agregar este producto al carrito.</p>
          </fieldset>
          <div class="buy-row">
            <div class="stepper" role="group" aria-label="Cantidad">
              <button type="button" data-action="pdp-qty" data-d="-1" aria-label="Quitar uno">${icon('minus')}</button>
              <output id="pdp-qty" aria-live="polite">${pdp.qty}</output>
              <button type="button" data-action="pdp-qty" data-d="1" aria-label="Agregar uno">${icon('plus')}</button>
            </div>
            <button class="btn primary grow" data-action="add" data-id="${p.id}">Agregar al carrito</button>
            <button class="round fav-lg ${fav ? 'on' : ''}" data-action="fav" data-id="${p.id}" aria-pressed="${fav}" aria-label="Guardar ${p.nombre} en favoritos">${icon('heart')}</button>
          </div>
          ${PERSONALIZABLES[p.tipo] ? `<a class="btn ghost block" href="#/personalizar?desde=${p.id}" data-req="RF1">Personalizar este diseño</a>` : ''}
          <div class="ship-box" data-req="RF2, RF3">
            <p>${icon('truck')}<span><strong>Despacho en la Región de Ñuble</strong>Chillán y Chillán Viejo ${fmt(ENVIO.local)}, otras comunas ${fmt(ENVIO.region)}. Gratis sobre ${fmt(ENVIO.gratisDesde)}. Llega en 2 a 4 días hábiles.</span></p>
            <p>${icon('pin')}<span><strong>Retiro en tienda gratis</strong>${TIENDA.direccion}</span></p>
          </div>
          <ul class="mini-pol">
            <li><a href="#/politicas?s=cambios">Cambios por talla hasta 3 meses</a></li>
            <li><a href="#/politicas?s=retracto">10 días de derecho a retracto</a></li>
            <li><a href="#/politicas?s=garantia">6 meses de garantía legal</a></li>
          </ul>
        </div>
      </div>
      <section class="seccion recs">
        <div class="block-head"><div><h2>También te puede gustar</h2><p class="why">Elegidos por parecido con este producto: tema, intensidad y tipo de prenda.</p></div></div>
        <div class="grid">${recomendar(p).map(r => card(r.p, `<p class="coincide">Coincide en: ${r.motivos.join(', ')}<span class="sim" data-req="Sección 8">Similitud ${Math.round(r.sim * 100)} %</span></p>`)).join('')}</div>
      </section>
    </div>`;
  }

  /* ----- personalización: la técnica incorporada ----- */
  const NOMBRE_PERSO = { polera: 'Polera personalizada', vestido: 'Vestido personalizado', falda: 'Falda personalizada', tote: 'Tote personalizado' };
  const UBIC_FRASE = { pecho: 'en el pecho', centro: 'al centro', manga: 'en la manga', ruedo: 'cerca del ruedo', esquina: 'en una esquina' };
  const TEMA_FRASE = { flores: 'flores', plantas: 'plantas', gamer: 'un diseño anime y gamer' };

  const persoPrenda = () => ({ tipo: perso.tipo, tema: perso.tema, intensidad: perso.intensidad, base: perso.base, ubicacion: perso.ubicacion, motivo: MOTIVO_POR_TEMA[perso.tema] });
  const precioPerso = () => { const base = PERSONALIZABLES[perso.tipo]; const recargo = Math.round(base * RECARGO_PERSONALIZACION); return { base, recargo, total: base + recargo }; };
  const colorNombre = () => (COLORES_BASE.find(c => c.hex === perso.base) || COLORES_BASE[0]).nombre;
  function normalizarPerso() {
    if (!Ilus.UBICACIONES[perso.tipo][perso.ubicacion]) perso.ubicacion = Ilus.POR_DEFECTO[perso.tipo];
  }

  const grupo = (legend, name, opts, extra = '') => `<fieldset class="grupo"><legend>${legend}</legend>
      <div class="chips">${opts.map(([v, t, sub]) => `<label class="opt"><input type="radio" name="${name}" value="${v}" id="${name}-${v}" ${perso[name] === v ? 'checked' : ''}><span>${t}${sub ? `<small>${sub}</small>` : ''}</span></label>`).join('')}</div>${extra}
    </fieldset>`;

  const precioBox = () => { const { base, recargo, total } = precioPerso(); return `<div class="price-box" data-req="RF2">
      <dl><div><dt>${TIPOS[perso.tipo]} base</dt><dd>${fmt(base)}</dd></div>
      <div><dt>Personalización (10 %)</dt><dd>${fmt(recargo)}</dd></div>
      <div class="total"><dt>Total</dt><dd>${fmt(total)}</dd></div></dl></div>`; };

  function viewPersonalizar(_, q) {
    const desde = byId(q.get('desde'));
    if (desde && PERSONALIZABLES[desde.tipo] && perso.desdeId !== desde.id) {
      Object.assign(perso, { desdeId: desde.id, tipo: desde.tipo, tema: desde.tema, intensidad: desde.intensidad, base: COLORES_BASE.some(c => c.hex === desde.base) ? desde.base : '#FBFAF6', ubicacion: Ilus.POR_DEFECTO[desde.tipo], paso: 'diseno' });
    }
    normalizarPerso();
    const pasos = ['Diseña', 'Asesoría y maqueta', 'Aprueba y paga'];
    const actual = perso.paso === 'diseno' ? 0 : 1;
    return `<div class="wrap">
      ${migas([['Inicio', '#/inicio'], ['Personaliza']])}
      <header class="page-head perso-head">
        <div><h1>Personaliza tu prenda</h1>
        <p>Eliges el diseño, te enviamos una maqueta y pagas solo cuando la apruebas.</p></div>
        <ol class="steps" aria-label="Pasos">${pasos.map((t, i) => `<li class="${i < actual ? 'done' : i === actual ? 'on' : ''}" ${i === actual ? 'aria-current="step"' : ''}><span class="n">${i + 1}</span>${t}</li>`).join('')}</ol>
      </header>
      ${perso.paso === 'diseno' ? persoDiseno() : persoMaqueta()}
    </div>`;
  }

  function persoDiseno() {
    const ubic = Object.keys(Ilus.UBICACIONES[perso.tipo]);
    return `<div class="perso" data-req="RF1">
      <div class="perso-preview">
        <div class="stage" style="background:${TINTES[perso.tema]}">${Ilus.prenda(persoPrenda(), { titulo: 'Vista previa de tu diseño' })}</div>
        <p class="caption">Vista previa referencial. La maqueta final te la enviamos por Instagram o videollamada.</p>
      </div>
      <form class="perso-form" data-form="perso">
        ${grupo('Prenda', 'tipo', Object.keys(PERSONALIZABLES).map(k => [k, TIPOS[k], 'Desde ' + fmt(PERSONALIZABLES[k])]))}
        ${grupo('Tema', 'tema', Object.entries(TEMAS).map(([k, t]) => [k, t]), '<p class="hint">Diseños propios. No estampamos personajes, logos ni marcas de terceros.</p>')}
        ${grupo('Intensidad', 'intensidad', [['sutil', 'Sutil', 'Un detalle pequeño'], ['intermedio', 'Intermedio', 'Estampado repartido']])}
        <fieldset class="grupo"><legend>Color base: <span class="legend-val">${colorNombre()}</span></legend>
          <div class="swatches">${COLORES_BASE.map(c => `<label class="sw" title="${c.nombre}"><input type="radio" name="base" value="${c.hex}" id="base-${c.nombre}" ${perso.base === c.hex ? 'checked' : ''}><span style="--c:${c.hex}"></span><span class="sr-only">${c.nombre}</span></label>`).join('')}</div>
        </fieldset>
        ${perso.intensidad === 'sutil' ? grupo('Ubicación del diseño', 'ubicacion', ubic.map(k => [k, UBICACIONES_TXT[k]])) : ''}
        ${perso.tipo !== 'tote' ? grupo('Talla', 'talla', TALLAS.prendas.map(t => [t, t]), '<button type="button" class="link" data-action="guia">Ver guía de tallas</button>') : ''}
        <label class="field"><span>Cuéntanos tu idea <small>(opcional)</small></span>
          <textarea name="idea" rows="3" placeholder="Ej.: un ramito pequeño de flores durazno, para usarla en un cumpleaños.">${esc(perso.idea)}</textarea></label>
        <label class="field"><span>Imagen de referencia <small>(opcional)</small></span>
          <input type="file" name="ref" accept="image/*">
          <small class="hint">Solo imágenes que tengas derecho a usar. Podemos rechazar imágenes protegidas.</small></label>
        ${grupo('¿Dónde prefieres la asesoría?', 'canal', [['instagram', 'Mensaje directo en Instagram'], ['video', 'Videollamada']])}
        ${precioBox()}
        ${avisoRetracto()}
        <p class="plazo" data-req="RNF2">${icon('clock')}Entrega en máximo 2 semanas desde que apruebas la maqueta.</p>
        <button class="btn primary block" type="submit">Solicitar asesoría y maqueta</button>
        <p class="fine">Aún no pagas nada: pagas cuando apruebas la maqueta.</p>
      </form>
    </div>`;
  }

  function persoMaqueta() {
    const desc = `${TIPOS[perso.tipo].toLowerCase()} color ${colorNombre().toLowerCase()} con ${TEMA_FRASE[perso.tema]} ${perso.intensidad === 'sutil' ? UBIC_FRASE[perso.ubicacion] : 'en estampado repartido'}`;
    const filas = [
      ['Prenda', TIPOS[perso.tipo]], ['Tema', TEMAS[perso.tema]], ['Intensidad', cap(perso.intensidad)], ['Color base', colorNombre()],
      ...(perso.intensidad === 'sutil' ? [['Ubicación', UBICACIONES_TXT[perso.ubicacion]]] : []),
      ...(perso.tipo !== 'tote' ? [['Talla', perso.talla]] : []),
    ];
    return `<div class="maqueta" data-req="RF1">
      <section class="chat" aria-label="Conversación de ejemplo con Chorify">
        <header class="chat-head"><span class="avatar">${Ilus.motivo('flores')}</span>
          <div><strong>Chorify</strong><span>${perso.canal === 'video' ? 'Videollamada agendada para mañana, 18:00' : 'Mensaje directo en Instagram'}</span></div>
          ${icon(perso.canal === 'video' ? 'video' : 'chat')}
        </header>
        <div class="chat-body">
          <p class="bubble them">¡Hola! Recibimos tu idea: ${desc}. Te preparamos una maqueta.</p>
          <p class="bubble me">${perso.idea ? esc(perso.idea) : '¡Gracias! La quiero sutil, para salir.'}</p>
          <p class="bubble them">Aquí va la maqueta v1. Revisa el tamaño y la ubicación, y nos cuentas.</p>
          <figure class="bubble them maqueta-card">
            <div class="stage small" style="background:${TINTES[perso.tema]}">${Ilus.prenda(persoPrenda(), { titulo: 'Maqueta v1' })}</div>
            <figcaption>Maqueta v1</figcaption>
          </figure>
        </div>
      </section>
      <aside class="maqueta-side">
        <h2>Revisa tu maqueta</h2>
        <dl class="resumen-perso">${filas.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
        ${precioBox()}
        ${avisoRetracto()}
        <p class="plazo" data-req="RNF2">${icon('clock')}Entrega en máximo 2 semanas desde hoy.</p>
        <button class="btn primary block" data-action="aprobar">Aprobar maqueta y agregar al carrito</button>
        <button class="btn ghost block" data-action="cambiar">Pedir un cambio</button>
        <p class="fine">En la tienda real la maqueta llega en 1 a 2 días hábiles. Aquí el paso está simulado.</p>
      </aside>
    </div>`;
  }

  function aprobarMaqueta() {
    const { total } = precioPerso();
    state.cart.push({ key: 'p' + Date.now(), custom: persoPrenda(), nombre: NOMBRE_PERSO[perso.tipo], talla: perso.tipo === 'tote' ? 'Única' : perso.talla, qty: 1, precio: total });
    save();
    perso.paso = 'diseno'; perso.idea = ''; perso.desdeId = null;
    toast('Maqueta aprobada. Tu prenda personalizada está en el carrito.');
    location.hash = '#/carrito';
  }

  /* ----- carrito, pago y confirmación ----- */
  function filaCarrito(i) {
    const p = itemImg(i);
    return `<tr>
      <td data-label="Producto"><div class="cart-prod">
        <span class="cart-thumb" style="background:${TINTES[p.tema]}">${Ilus.prenda(p)}</span>
        <div><strong>${i.custom ? i.nombre : `<a href="#/producto/${i.id}">${i.nombre}</a>`}</strong>
        <span class="muted">Talla ${i.talla}${i.custom ? ', maqueta aprobada' : ''}</span>
        ${i.custom ? '<span class="tag-perso">Personalizado</span>' : ''}</div>
      </div></td>
      <td data-label="Cantidad"><div class="stepper small" role="group" aria-label="Cantidad de ${i.nombre}">
        <button type="button" data-action="qty" data-key="${i.key}" data-d="-1" aria-label="Quitar uno">${icon('minus')}</button>
        <output>${i.qty}</output>
        <button type="button" data-action="qty" data-key="${i.key}" data-d="1" aria-label="Agregar uno" ${i.custom ? 'disabled' : ''}>${icon('plus')}</button>
      </div></td>
      <td data-label="Valor" class="num">${fmt(i.precio * i.qty)}${i.qty > 1 ? `<span class="muted">${fmt(i.precio)} c/u</span>` : ''}</td>
      <td class="td-del"><button class="round quiet" data-action="remove" data-key="${i.key}" aria-label="Quitar ${i.nombre} del carrito">${icon('trash')}</button></td>
    </tr>`;
  }

  const vacio = (txt, href, cta) => `<div class="empty">${Ilus.motivo('flores')}<p>${txt}</p><a class="btn primary" href="${href}">${cta}</a></div>`;

  function viewCarrito() {
    const head = `${migas([['Inicio', '#/inicio'], ['Carrito']])}<header class="page-head"><h1>Carrito</h1>`;
    if (!state.cart.length) return `<div class="wrap">${head}</header>${vacio('Tu carrito está vacío. Mira las prendas y agrega las que te gusten.', '#/categoria/prendas', 'Ver prendas')}</div>`;
    const n = state.cart.reduce((s, i) => s + i.qty, 0);
    const hayPerso = state.cart.some(i => i.custom);
    return `<div class="wrap">${head}<p>${n} ${n === 1 ? 'producto' : 'productos'}</p></header>
      <div class="cart">
        <div class="cart-main">
          <table class="cart-table">
            <thead><tr><th scope="col">Producto</th><th scope="col">Cantidad</th><th scope="col" class="num">Valor</th><th scope="col"><span class="sr-only">Quitar</span></th></tr></thead>
            <tbody>${state.cart.map(filaCarrito).join('')}</tbody>
          </table>
          <a class="link back" href="#/categoria/prendas">${icon('chevL')}Seguir comprando</a>
        </div>
        <aside class="summary" data-req="RF2">
          ${resumenHTML(totales(), { cupon: true })}
          <a class="btn primary block" href="#/pago">Continuar al pago</a>
          <p class="fine">Ves el total final antes de pagar, sin cargos sorpresa.</p>
          ${hayPerso ? '<p class="aviso-mini">Tu pedido incluye una prenda personalizada, que no tiene derecho a retracto.</p>' : ''}
        </aside>
      </div>
    </div>`;
  }

  const campo = (name, label, type, ac, ph = '') => `<label class="field"><span>${label}</span>
      <input name="${name}" id="f-${name}" type="${type}" autocomplete="${ac}" placeholder="${ph}" value="${esc(draft[name])}" aria-describedby="err-${name}">
      <span class="error" id="err-${name}" hidden></span></label>`;

  const radioCard = (name, v, t, sub, ic) => `<label class="rcard"><input type="radio" name="${name}" value="${v}" id="${name}-${v}" ${state[name] === v ? 'checked' : ''}>
      <span class="rcard-body">${icon(ic)}<strong>${t}</strong><small>${sub}</small></span></label>`;

  function viewPago() {
    const head = `${migas([['Carrito', '#/carrito'], ['Pago']])}`;
    if (!state.cart.length) return `<div class="wrap">${head}<header class="page-head"><h1>Finalizar compra</h1></header>${vacio('No hay productos para pagar todavía.', '#/categoria/prendas', 'Ver prendas')}</div>`;
    if (state.pago === 'contra' && state.entrega === 'retiro') state.pago = 'webpay';
    const t = totales();
    const hayPerso = state.cart.some(i => i.custom);
    const btn = state.pago === 'webpay' ? `Pagar ${fmt(t.total)} con Webpay` : 'Confirmar pedido';
    return `<div class="wrap">${head}
      <header class="page-head"><h1>Finalizar compra</h1>
        <p>Tres pasos y listo. <button type="button" class="link" data-action="demo-datos">Completar con datos de ejemplo</button></p></header>
      <form class="checkout" data-form="pago" novalidate>
        <div class="checkout-main">
          <fieldset class="step"><legend><span class="n">1</span>Tus datos</legend>
            ${campo('nombre', 'Nombre y apellido', 'text', 'name')}
            <div class="row2">${campo('correo', 'Correo', 'email', 'email', 'nombre@correo.cl')}${campo('telefono', 'Teléfono', 'tel', 'tel', '+56 9')}</div>
            <p class="hint">Solo pedimos lo necesario para enviarte el pedido, la boleta y el seguimiento.</p>
          </fieldset>
          <fieldset class="step" data-req="RF3"><legend><span class="n">2</span>Entrega</legend>
            <div class="cards">
              ${radioCard('entrega', 'despacho', 'Despacho a domicilio', `Solo Región de Ñuble. Gratis sobre ${fmt(ENVIO.gratisDesde)}.`, 'truck')}
              ${radioCard('entrega', 'retiro', 'Retiro en tienda', 'Gratis, en Chillán.', 'pin')}
            </div>
            ${state.entrega === 'despacho' ? `<div class="row2">
                <label class="field"><span>Comuna</span><select name="comuna" id="f-comuna">${COMUNAS_NUBLE.map(c => `<option ${c === state.comuna ? 'selected' : ''}>${c}</option>`).join('')}</select></label>
                ${campo('direccion', 'Dirección', 'text', 'street-address', 'Calle, número, depto.')}
              </div>
              <p class="hint">Envío a ${state.comuna}: ${t.envio === 0 ? 'gratis' : fmt(t.envio)}. Por ahora solo despachamos dentro de la Región de Ñuble.</p>`
              : `<p class="retiro-info">${icon('pin')}<span><strong>${TIENDA.direccion}</strong>${TIENDA.horario}. Te avisamos por correo cuando tu pedido esté listo.</span></p>`}
          </fieldset>
          <fieldset class="step" data-req="RF3, RNF1"><legend><span class="n">3</span>Pago</legend>
            <div class="cards">
              ${radioCard('pago', 'webpay', 'Webpay', 'Débito o crédito', 'card')}
              ${radioCard('pago', 'transferencia', 'Transferencia', 'Te enviamos los datos por correo', 'bank')}
              ${state.entrega === 'despacho' ? radioCard('pago', 'contra', 'Contra entrega', 'Pagas al recibir', 'cash') : ''}
            </div>
            <p class="secure">${icon('lock')}<span>Pago procesado por Webpay en un sitio seguro (HTTPS). Chorify no guarda los datos de tu tarjeta y nunca te los pedirá por mensaje.</span></p>
          </fieldset>
          <div class="consents" data-req="Ley 19.628 / 21.719">
            <label class="check"><input type="checkbox" name="terminos" id="f-terminos" ${draft.terminos ? 'checked' : ''} aria-describedby="err-terminos"><span>Acepto los <a href="#/politicas" target="_blank">términos y condiciones</a> y la <a href="#/politicas?s=privacidad" target="_blank">política de privacidad</a>.</span></label>
            <span class="error" id="err-terminos" hidden></span>
            <label class="check"><input type="checkbox" name="promos" ${draft.promos ? 'checked' : ''}><span>Quiero recibir novedades y promociones por correo. <small>Opcional: no es requisito para comprar.</small></span></label>
          </div>
        </div>
        <aside class="summary" data-req="RF2">
          ${resumenHTML(t, { items: true })}
          <button class="btn primary block" type="submit">${btn}</button>
          ${hayPerso ? '<p class="aviso-mini">Tu pedido incluye una prenda personalizada, que no tiene derecho a retracto.</p>' : ''}
          <p class="fine">Al confirmar te enviamos un correo con el detalle y las condiciones de tu compra.</p>
        </aside>
      </form>
    </div>`;
  }

  function enviarPago(form) {
    const f = new FormData(form);
    const errores = {};
    if (!String(f.get('nombre') || '').trim()) errores.nombre = 'Escribe tu nombre.';
    if (!/^\S+@\S+\.\S+$/.test(String(f.get('correo') || '').trim())) errores.correo = 'Escribe un correo válido, como nombre@correo.cl.';
    if (String(f.get('telefono') || '').replace(/\D/g, '').length < 8) errores.telefono = 'Escribe un teléfono para coordinar la entrega.';
    if (state.entrega === 'despacho' && !String(f.get('direccion') || '').trim()) errores.direccion = 'Escribe la dirección de despacho.';
    if (!f.get('terminos')) errores.terminos = 'Acepta los términos y la política de privacidad para continuar.';
    form.querySelectorAll('.error').forEach(e => { e.hidden = true; e.textContent = ''; });
    form.querySelectorAll('[aria-invalid]').forEach(e => e.removeAttribute('aria-invalid'));
    const claves = Object.keys(errores);
    if (claves.length) {
      claves.forEach(k => {
        const e = $('#err-' + k); if (e) { e.textContent = errores[k]; e.hidden = false; }
        const inp = $('#f-' + k); if (inp) inp.setAttribute('aria-invalid', 'true');
      });
      const primero = $('#f-' + claves[0]); if (primero) primero.focus();
      return;
    }
    const t = totales();
    state.pedido = {
      numero: 'CH-' + (1000 + Math.floor(Math.random() * 9000)),
      nombre: draft.nombre.trim().split(' ')[0], correo: draft.correo.trim(),
      items: state.cart, ...t, entrega: state.entrega, comuna: state.comuna, direccion: draft.direccion.trim(),
      pago: state.pago, hayPerso: state.cart.some(i => i.custom),
    };
    state.cart = []; state.cupon = null; save();
    if (state.pago === 'webpay') {
      const ov = $('#overlay'); $('#overlay-text').textContent = 'Te llevamos a Webpay para pagar de forma segura…'; ov.hidden = false;
      setTimeout(() => { $('#overlay-text').textContent = 'Pago aprobado'; }, 1300);
      setTimeout(() => { ov.hidden = true; location.hash = '#/confirmacion'; }, 1900);
    } else {
      location.hash = '#/confirmacion';
    }
  }

  const PEDIDO_EJEMPLO = {
    numero: 'CH-1042', nombre: 'Javiera', correo: 'javiera@ejemplo.cl',
    items: [{ id: 1, nombre: 'Polera Jardín de durazno', talla: 'M', qty: 1, precio: 15990 }],
    subtotal: 15990, descuento: 0, envio: 2490, total: 18480, entrega: 'despacho', comuna: 'Chillán', direccion: 'Av. Ejemplo 456', pago: 'webpay', hayPerso: false,
  };
  const PAGO_TXT = { webpay: 'Webpay (débito o crédito)', transferencia: 'Transferencia bancaria', contra: 'Pago contra entrega' };

  function viewConfirmacion() {
    const ejemplo = !state.pedido;
    const o = state.pedido || PEDIDO_EJEMPLO;
    const pasos = [
      ['Pedido confirmado', 'Hoy', true],
      ['Boleta electrónica enviada', 'A ' + o.correo, true],
      ['En preparación', o.hayPerso ? 'Personalizados: máximo 2 semanas' : '1 a 2 días hábiles', false],
      o.entrega === 'despacho' ? ['Despachado', 'Te enviamos el código de seguimiento por correo', false] : ['Listo para retirar', 'Te avisamos por correo', false],
      ['Entregado', '', false],
    ];
    return `<div class="wrap">
      ${ejemplo ? '<p class="nota-ejemplo">Vista de ejemplo: aún no completas una compra en este mockup.</p>' : ''}
      <section class="confirm">
        <div class="confirm-head">
          <span class="confirm-badge">${icon('check')}</span>
          <div><h1>¡Listo, ${esc(o.nombre)}! Tu pedido <span class="nowrap">${o.numero}</span> está confirmado.</h1>
          <p>Te enviamos un correo a ${esc(o.correo)} con el detalle, la boleta y las condiciones de tu compra.</p></div>
        </div>
        <ol class="timeline" data-req="RF5">${pasos.map(([t, s, ok]) => `<li class="${ok ? 'done' : ''}"><strong>${t}</strong>${s ? `<span>${esc(s)}</span>` : ''}</li>`).join('')}</ol>
        <div class="confirm-grid">
          <section class="panel"><h2>Tu pedido</h2>
            <ul class="mini-items">${o.items.map(i => { const p = itemImg(i); return `<li><span class="mini-thumb" style="background:${TINTES[p.tema]}">${Ilus.prenda(p)}</span><span><strong>${i.nombre}</strong><span class="muted">Talla ${i.talla}, ${i.qty} u.</span></span><span class="num">${fmt(i.precio * i.qty)}</span></li>`; }).join('')}</ul>
            <dl class="totales">${o.descuento ? `<div class="desc"><dt>Descuento</dt><dd>−${fmt(o.descuento)}</dd></div>` : ''}<div><dt>Envío</dt><dd>${o.envio ? fmt(o.envio) : 'Gratis'}</dd></div><div class="total"><dt>Total</dt><dd>${fmt(o.total)}</dd></div></dl>
            <p class="muted">Pago: ${PAGO_TXT[o.pago]}</p>
            ${o.pago === 'transferencia' ? '<p class="aviso-mini">Te enviamos los datos de transferencia por correo. Preparamos tu pedido cuando recibimos el pago.</p>' : ''}
          </section>
          <section class="panel" data-req="RF5"><h2>Entrega</h2>
            ${o.entrega === 'despacho'
              ? `<p>Despacho a ${esc(o.direccion || 'tu dirección')}, ${o.comuna}.</p><p class="tracking"><span class="muted">Código de seguimiento</span><strong>Te llega por correo al despachar</strong></p>`
              : `<p>Retiro en tienda: ${TIENDA.direccion}.</p><p class="muted">${TIENDA.horario}</p>`}
            <button class="btn ghost small" data-action="boleta">Ver boleta electrónica</button>
          </section>
          <section class="panel"><h2>¿Algo no te quedó bien?</h2>
            <p>Puedes cambiar la talla hasta 3 meses después de tu compra, o retractarte dentro de 10 días desde que la recibes${o.hayPerso ? ' (excepto prendas personalizadas)' : ''}.</p>
            <div class="row-btns"><a class="btn ghost small" href="#/politicas?s=cambios">Ver política de cambios</a><button class="btn ghost small" data-action="retracto">Formulario de retracto</button></div>
          </section>
        </div>
        <a class="btn primary" href="#/inicio">Volver a la tienda</a>
      </section>
    </div>`;
  }

  /* ----- otras pantallas ----- */
  function viewFavoritos() {
    const lista = PRODUCTOS.filter(p => state.favs.includes(p.id));
    return `<div class="wrap">${migas([['Inicio', '#/inicio'], ['Favoritos']])}
      <header class="page-head"><h1>Favoritos</h1><p>Las prendas que guardaste para después.</p></header>
      ${lista.length ? `<div class="grid">${lista.map(p => card(p)).join('')}</div>` : vacio('Aún no guardas favoritos. Toca el corazón de cualquier producto para verlo aquí.', '#/categoria/prendas', 'Ver prendas')}
    </div>`;
  }

  function viewOfertas() {
    return `<div class="wrap">${migas([['Inicio', '#/inicio'], ['Ofertas']])}
      <header class="page-head"><h1>Ofertas</h1><p>Rebajas de temporada y cupones para tu compra.</p></header>
      <div class="cupones">
        <article class="cupon-card"><p class="code">BIENVENIDA10</p><p>10 % de descuento en tu primera compra. Escríbelo en el carrito.</p><button class="btn small ghost" data-action="copiar" data-code="BIENVENIDA10">Copiar código</button></article>
        <article class="cupon-card"><p class="code">Envío gratis</p><p>En compras sobre ${fmt(ENVIO.gratisDesde)} dentro de la Región de Ñuble. Se aplica solo.</p></article>
      </div>
      <h2 class="sub-h">Productos rebajados</h2>
      <div class="grid">${PRODUCTOS.filter(p => p.oferta).map(p => card(p)).join('')}</div>
    </div>`;
  }

  const mapa = () => `<svg class="mapa-svg" viewBox="0 0 400 260" role="img" aria-label="Mapa referencial de la ubicación de la tienda en Chillán">
      <rect width="400" height="260" fill="#E6EDE3"/>
      <rect x="236" y="30" width="120" height="80" rx="10" fill="#CFE3D3"/>
      <g stroke="#FFFFFF" stroke-linecap="round"><path d="M0 150 L400 120" stroke-width="16"/><path d="M150 0 L190 260" stroke-width="14"/>
      <path d="M0 60 L400 40 M0 230 L400 200 M60 0 L90 260 M300 0 L330 260" stroke-width="7"/></g>
      <g transform="translate(176 118)"><path d="M0 0 C-14 -14 -18 -22 -18 -30 A18 18 0 0 1 18 -30 C18 -22 14 -14 0 0Z" fill="#A23E6B"/><circle cy="-30" r="6.5" fill="#FFFFFF"/></g>
      <text x="252" y="76" font-size="13" fill="#4F7F5C" font-family="Figtree, sans-serif">Plaza</text>
    </svg>`;

  function viewNosotros() {
    return `<div class="wrap">${migas([['Inicio', '#/inicio'], ['Quiénes somos']])}
      <section class="about">
        <div class="about-copy">
          <h1>¿Quiénes somos?</h1>
          <p class="lead">Chorify es un emprendimiento de Chillán que diseña ropa y accesorios con estampados de flores, plantas y estética anime y gamer, en tonos pastel.</p>
          <p>Partimos de una pregunta simple: ¿por qué la ropa con diseño tiene que ser llamativa? Nuestras clientas quieren prendas para salir con un detalle propio, que se note de cerca. Por eso nuestros diseños son sutiles o intermedios, y si buscas algo único, lo diseñamos contigo.</p>
          <p class="slogan">“Ofrecemos estilo, asegurando tu comodidad.”</p>
        </div>
        <div class="about-art" aria-hidden="true">
          <div class="a1" style="background:${TINTES.plantas}">${Ilus.prenda(byId(2))}</div>
          <div class="a2" style="background:${TINTES.flores}">${Ilus.prenda(byId(7))}</div>
        </div>
      </section>
      <section class="valores">
        <article><h2>Diseño propio</h2><p>Todos los estampados son originales. No usamos personajes, logos ni marcas de terceros.</p></article>
        <article><h2>Asesoría con personas</h2><p>Te atiende alguien del equipo por Instagram o videollamada, y apruebas la maqueta antes de pagar.</p></article>
        <article><h2>Cerca de ti</h2><p>Despachamos en toda la Región de Ñuble y puedes retirar en nuestra tienda de Chillán.</p></article>
      </section>
      <section class="ubicacion" id="ubicacion">
        <div>
          <h2>Dónde encontrarnos</h2>
          <p><strong>${TIENDA.direccion}</strong> <small class="muted">(dirección referencial)</small></p>
          <p>${TIENDA.horario}</p>
          <p>Aquí puedes retirar tus compras, cambiar tallas y hacer devoluciones.</p>
          <a class="btn ghost" href="#/politicas">Ver políticas y servicios</a>
        </div>
        <div class="mapa">${mapa()}</div>
      </section>
    </div>`;
  }

  const POLITICAS = [
    ['retracto', 'Derecho a retracto', `<p>Tienes <strong>10 días desde que recibes tu compra</strong> para retractarte, sin dar explicaciones (Ley 19.496 del Consumidor). Si no te enviamos la confirmación escrita de tu compra, el plazo sube a 90 días.</p>
      <p>Te devolvemos el dinero con el mismo medio de pago. Para ejercerlo, usa el formulario de retracto o escríbenos a ${TIENDA.correo}.</p>
      <p class="aviso-mini">Las prendas personalizadas se hacen según tus indicaciones y por eso no tienen derecho a retracto. Te lo avisamos antes de pagar.</p>
      <button class="btn ghost small" data-action="retracto">Abrir formulario de retracto</button>`],
    ['cambios', 'Cambios por talla', `<p>Si la talla no te queda, puedes cambiarla por otra del mismo producto <strong>hasta 3 meses después de la compra</strong>, con la prenda sin uso y con su etiqueta.</p>
      <p>Haz el cambio en la tienda de Chillán o pide el retiro a domicilio dentro de la Región de Ñuble. En prendas personalizadas confirmamos la talla contigo durante la asesoría.</p>`],
    ['garantia', 'Garantía legal', `<p>Todos nuestros productos, prendas y calzado, tienen <strong>6 meses de garantía legal</strong> desde que los recibes. Si llegan con una falla, eliges entre cambio, reparación o devolución del dinero.</p>`],
    ['devoluciones', 'Devoluciones y nota de crédito', `<p>Cuando devuelves un producto te devolvemos el dinero por el mismo medio de pago. Si lo prefieres, puedes pedir una nota de crédito para usarla en otra compra.</p>`],
    ['pagos', 'Medios de pago', `<p>Débito o crédito con Webpay, transferencia bancaria o pago contra entrega (solo despachos en la Región de Ñuble). Todas las compras incluyen boleta electrónica.</p>
      <p>Nunca te pediremos datos de tarjetas ni claves por mensaje directo.</p>`],
    ['envios', 'Envíos y retiro', `<p>Despachamos solo dentro de la Región de Ñuble: Chillán y Chillán Viejo ${fmt(ENVIO.local)}, otras comunas ${fmt(ENVIO.region)}, gratis sobre ${fmt(ENVIO.gratisDesde)}. El retiro en tienda es gratis.</p>
      <p>Productos en stock: 2 a 4 días hábiles. Personalizados: máximo 2 semanas desde que apruebas la maqueta. Te enviamos el código de seguimiento por correo.</p>`],
    ['privacidad', 'Privacidad y datos personales', `<p>Pedimos solo los datos necesarios para tu pedido y los usamos para enviarlo, emitir la boleta y darte seguimiento. Para enviarte promociones o publicar tu foto en una reseña te pedimos permiso por separado, y no es requisito para comprar.</p>
      <p>Puedes pedir acceso, corrección o eliminación de tus datos escribiendo a ${TIENDA.correo}. Cumplimos la Ley 19.628 y nos preparamos para la Ley 21.719. Las cookies de analítica se activan solo con tu permiso.</p>`],
    ['propiedad', 'Diseños originales', `<p>Nuestros estampados son propios, con estética floral, anime y gamer, sin personajes, logos ni ilustraciones de terceros. Si nos envías una imagen para personalizar, debes tener derecho a usarla; podemos rechazar imágenes protegidas.</p>`],
  ];

  function viewPoliticas() {
    return `<div class="wrap">${migas([['Inicio', '#/inicio'], ['Políticas y servicios']])}
      <header class="page-head"><h1>Políticas y servicios</h1><p>Cómo funcionan los cambios, el retracto, los pagos y los envíos en Chorify.</p></header>
      <div class="politicas">
        <nav class="pol-toc" aria-label="Secciones"><ol>${POLITICAS.map(([id, t]) => `<li><a href="#/politicas?s=${id}">${t}</a></li>`).join('')}</ol></nav>
        <div class="pol-body" data-req="Ley 19.496">${POLITICAS.map(([id, t, html], i) => `<section class="pol" id="${id}"><h2><span class="n">${i + 1}</span>${t}</h2>${html}</section>`).join('')}</div>
      </div>
    </div>`;
  }

  const FAQ = [
    ['¿Hacen envíos fuera de la Región de Ñuble?', 'Por ahora solo despachamos dentro de la Región de Ñuble. También puedes retirar gratis en nuestra tienda de Chillán.'],
    ['¿Cuánto demora un pedido personalizado?', 'Máximo 2 semanas desde que apruebas la maqueta. La maqueta te llega en 1 a 2 días hábiles.'],
    ['¿Cómo sé cuál es mi talla?', 'Revisa la guía de tallas con las medidas de cada prenda. Si tienes dudas, escríbenos por mensaje directo.'],
    ['¿Puedo cambiar la talla?', 'Sí, hasta 3 meses después de la compra, con la prenda sin uso y con etiqueta.'],
    ['¿Es seguro pagar en la web?', 'Sí. El sitio usa HTTPS y el pago lo procesa Webpay. Chorify no guarda los datos de tu tarjeta.'],
    ['¿Puedo enviar mi propio dibujo para personalizar?', 'Sí, si tienes derecho a usarlo. No estampamos personajes, logos ni marcas de terceros.'],
  ];

  const tablaTallas = () => `<table class="tabla"><caption class="sr-only">Medidas de prendas en centímetros</caption>
      <thead><tr><th scope="col">Talla</th><th scope="col">Busto</th><th scope="col">Cintura</th><th scope="col">Largo polera</th></tr></thead>
      <tbody><tr><th scope="row">S</th><td>86 a 90</td><td>66 a 70</td><td>62</td></tr><tr><th scope="row">M</th><td>90 a 96</td><td>70 a 76</td><td>64</td></tr>
      <tr><th scope="row">L</th><td>96 a 102</td><td>76 a 82</td><td>66</td></tr><tr><th scope="row">XL</th><td>102 a 108</td><td>82 a 88</td><td>68</td></tr></tbody></table>
    <table class="tabla"><caption class="sr-only">Largo del pie en centímetros</caption>
      <thead><tr><th scope="col">Calzado</th>${TALLAS.calzado.map(t => `<th scope="col">${t}</th>`).join('')}</tr></thead>
      <tbody><tr><th scope="row">Largo del pie</th><td>22,5</td><td>23</td><td>23,5</td><td>24,5</td><td>25</td><td>25,5</td></tr></tbody></table>`;

  function viewAyuda() {
    return `<div class="wrap">${migas([['Inicio', '#/inicio'], ['Ayuda y contacto']])}
      <header class="page-head"><h1>Ayuda y contacto</h1><p>Respuestas rápidas y formas de hablar con nosotras.</p></header>
      <div class="ayuda">
        <section class="faq"><h2>Preguntas frecuentes</h2>
          ${FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
          <h2 class="sub-h" id="tallas">Guía de tallas</h2>
          <p>Medidas de la prenda en centímetros. Si estás entre dos tallas, elige la mayor.</p>
          ${tablaTallas()}
        </section>
        <aside class="contacto">
          <h2>Contacto</h2>
          <a class="contact-row" href="#/instagram">${icon('chat')}<span><strong>Mensaje directo</strong>${TIENDA.instagram} en Instagram</span></a>
          <p class="contact-row">${icon('mail')}<span><strong>Correo</strong>${TIENDA.correo}</span></p>
          <p class="contact-row">${icon('clock')}<span><strong>Horario</strong>${TIENDA.horario}</span></p>
          <p class="contact-row">${icon('pin')}<span><strong>Tienda y devoluciones</strong>${TIENDA.direccion}</span></p>
          <div class="mapa small">${mapa()}</div>
        </aside>
      </div>
    </div>`;
  }

  function viewInstagram() {
    const posts = [1, 2, 3, 4, 11, 6, 9, 13, 7].map(byId);
    const destacados = [['Precios', 'flores'], ['Tallas', 'plantas'], ['Cambios', 'gamer'], ['Reseñas', 'flores']];
    return `<div class="wrap">${migas([['Inicio', '#/inicio'], ['Perfil de Instagram']])}
      <div class="ig-layout">
        <div class="phone" aria-label="Perfil de Instagram de ejemplo">
          <div class="phone-screen">
            <div class="ig-top"><strong>chorify</strong></div>
            <div class="ig-profile">
              <span class="ig-avatar">${Ilus.motivo('flores')}</span>
              <ul class="ig-stats"><li><strong>48</strong>publicaciones</li><li><strong>712</strong>seguidores</li><li><strong>180</strong>seguidos</li></ul>
            </div>
            <div class="ig-bio">
              <strong>Chorify | Moda y accesorios</strong>
              <span class="muted">Emprendimiento</span>
              <span>“Ofrecemos estilo, asegurando tu comodidad”</span>
              <span>Envíos a la Región de Ñuble</span>
              <span>Encuéntranos en Chillán</span>
              <a href="#/inicio">chorify.cl</a>
            </div>
            <div class="ig-buttons"><span>Seguir</span><span>Mensaje</span></div>
            <ul class="ig-highlights">${destacados.map(([t, tema]) => `<li><span class="hl" style="background:${TINTES[tema]}">${Ilus.motivo(tema)}</span>${t}</li>`).join('')}</ul>
            <div class="ig-tabs">${icon('grid')}${icon('play')}${icon('tagged')}</div>
            <div class="ig-grid">${posts.map(p => `<a href="#/producto/${p.id}" style="background:${TINTES[p.tema]}" aria-label="${p.nombre}">${Ilus.prenda(p)}</a>`).join('')}</div>
          </div>
        </div>
        <div class="ig-notes">
          <h1>Perfil de Instagram</h1>
          <p class="lead">Instagram es el canal obligatorio y la vitrina de Chorify. Desde aquí las clientas descubren la tienda, piden asesoría y llegan a la web para pagar.</p>
          <ul class="notes">
            <li><strong>Biografía</strong>Lema, cobertura de envíos en la Región de Ñuble y enlace a la tienda web.</li>
            <li><strong>Destacados</strong>Información permanente: precios, tallas, cambios y retracto, y reseñas de clientas.</li>
            <li><strong>Publicaciones y reels</strong>Combinaciones de prendas, detalle de los estampados y proceso de personalización.</li>
            <li><strong>Mensajes directos</strong>Asesoría de talla y diseño, y envío de la maqueta para aprobarla antes de pagar.</li>
          </ul>
          <a class="btn primary" href="#/inicio">Ir a la tienda web</a>
        </div>
      </div>
    </div>`;
  }

  function viewCuenta() {
    return `<div class="wrap">${migas([['Inicio', '#/inicio'], ['Mi cuenta']])}
      <div class="cuenta">
        <section class="panel"><h1>Mi cuenta</h1>
          <p>Ingresa con tu correo y te enviamos un enlace de acceso, sin contraseña.</p>
          <form data-form="cuenta"><label class="field"><span>Correo</span><input type="email" name="correo" autocomplete="email" placeholder="nombre@correo.cl"></label>
          <button class="btn primary block" type="submit">Enviar enlace de acceso</button></form>
          <p class="fine">También puedes comprar sin crear una cuenta.</p>
        </section>
        <section class="panel"><h2>Mis pedidos</h2>
          ${state.pedido ? `<p><strong>${state.pedido.numero}</strong>, ${fmt(state.pedido.total)}</p><a class="btn ghost small" href="#/confirmacion">Ver seguimiento</a>` : '<p class="muted">Aquí verás tus pedidos y su seguimiento.</p>'}
        </section>
      </div>
    </div>`;
  }

  function viewBuscar(_, q) {
    const term = (q.get('q') || '').trim();
    const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const t = norm(term);
    const lista = t ? PRODUCTOS.filter(p => norm([p.nombre, TEMAS[p.tema], TIPOS[p.tipo], p.desc].join(' ')).includes(t)) : [];
    return `<div class="wrap">${migas([['Inicio', '#/inicio'], ['Búsqueda']])}
      <header class="page-head"><h1>Resultados para “${esc(term)}”</h1><p>${lista.length} ${lista.length === 1 ? 'producto' : 'productos'}</p></header>
      ${lista.length ? `<div class="grid">${lista.map(p => card(p)).join('')}</div>` : vacio('No encontramos productos con esa búsqueda. Prueba con “polera”, “flores” o “aros”.', '#/categoria/prendas', 'Ver prendas')}
    </div>`;
  }

  function viewNoEncontrada() {
    return `<div class="wrap">${vacio('Esta página no existe en el mockup.', '#/inicio', 'Ir al inicio')}</div>`;
  }

  /* ---------- modales ---------- */
  const modal = $('#modal');
  function openModal(titulo, cuerpo) {
    modal.innerHTML = `<div class="modal-inner">
      <header class="modal-head"><h2 id="modal-title">${titulo}</h2><button class="round quiet" data-action="close-modal" aria-label="Cerrar">${icon('x')}</button></header>
      ${cuerpo}</div>`;
    modal.showModal();
  }
  const closeModal = () => modal.close();
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  const guiaTallas = () => openModal('Guía de tallas', `<p>Medidas de la prenda en centímetros. Si estás entre dos tallas, elige la mayor o pregúntanos por DM.</p>${tablaTallas()}`);

  const formRetracto = () => openModal('Formulario de retracto', `
    <form data-form="retracto" class="stack" novalidate>
      <p>Tienes 10 días desde que recibes tu compra. Te confirmamos la recepción por correo.</p>
      <label class="field"><span>Número de pedido</span><input name="pedido" placeholder="CH-1042" value="${state.pedido ? state.pedido.numero : ''}" required></label>
      <label class="field"><span>Correo de la compra</span><input name="correo" type="email" placeholder="nombre@correo.cl" required></label>
      <label class="field"><span>Productos que devuelves</span><textarea name="productos" rows="2" placeholder="Ej.: Polera Jardín de durazno, talla M"></textarea></label>
      <label class="field"><span>Motivo <small>(opcional, no es obligatorio decirlo)</small></span><input name="motivo"></label>
      <p class="error" id="err-retracto" hidden>Escribe el número de pedido y el correo de la compra.</p>
      <button class="btn primary block" type="submit">Enviar solicitud de retracto</button>
    </form>`);

  function verBoleta() {
    const o = state.pedido || PEDIDO_EJEMPLO;
    const neto = Math.round(o.total / 1.19);
    openModal('Boleta electrónica', `<div class="boleta">
      <p><strong>Chorify</strong><br><span class="muted">Documento de ejemplo para el mockup</span></p>
      <p>Boleta electrónica N.º 000${o.numero.slice(3)}<br>Fecha: ${new Date().toLocaleDateString('es-CL')}</p>
      <table class="tabla"><tbody>${o.items.map(i => `<tr><td>${i.nombre} (${i.talla}) x${i.qty}</td><td class="num">${fmt(i.precio * i.qty)}</td></tr>`).join('')}
      ${o.descuento ? `<tr><td>Descuento</td><td class="num">−${fmt(o.descuento)}</td></tr>` : ''}
      <tr><td>Envío</td><td class="num">${o.envio ? fmt(o.envio) : 'Gratis'}</td></tr>
      <tr><td>Neto</td><td class="num">${fmt(neto)}</td></tr><tr><td>IVA (19 %)</td><td class="num">${fmt(o.total - neto)}</td></tr>
      <tr class="total"><th scope="row">Total</th><td class="num">${fmt(o.total)}</td></tr></tbody></table>
      <p class="fine">En la tienda real la boleta se emite con el SII y llega a tu correo.</p></div>`);
  }

  /* ---------- toast, contadores, recorrido, cookies ---------- */
  let toastT;
  function toast(msg, link) {
    const el = $('#toast');
    el.innerHTML = `<span>${msg}</span>${link ? `<a href="${link[1]}">${link[0]}</a>` : ''}`;
    el.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(() => el.classList.remove('on'), 4000);
  }

  function updateBadges() {
    const n = state.cart.reduce((s, i) => s + i.qty, 0);
    const b = $('[data-badge="cart"]');
    if (b) { b.textContent = n; b.hidden = !n; b.parentElement.setAttribute('aria-label', `Carrito, ${n} ${n === 1 ? 'producto' : 'productos'}`); }
    const f = $('[data-badge="favs"]');
    if (f) { f.textContent = state.favs.length; f.hidden = !state.favs.length; }
  }

  function renderShell() {
    $('#header').innerHTML = `
      <div class="wrap bar">
        <a class="logo" href="#/inicio" aria-label="Chorify, ir al inicio">${Ilus.motivo('flores')}<span>Chorify</span></a>
        <form class="search" role="search" data-form="buscar">
          ${icon('search')}
          <input type="search" name="q" placeholder="Busca poleras, aros, flores…" aria-label="Buscar productos" autocomplete="off">
        </form>
        <nav class="head-icons" aria-label="Accesos rápidos">
          <a class="icon-btn" href="#/favoritos" aria-label="Favoritos">${icon('heart')}<span class="badge" data-badge="favs" hidden></span></a>
          <a class="icon-btn" href="#/cuenta" aria-label="Mi cuenta">${icon('user')}</a>
          <a class="icon-btn" href="#/carrito" aria-label="Carrito">${icon('bag')}<span class="badge" data-badge="cart" hidden></span></a>
        </nav>
      </div>
      <nav class="main-nav" aria-label="Principal"><ul class="wrap">${NAV.map(([h, t]) => `<li><a href="#/${h}" data-nav="${h}">${t}</a></li>`).join('')}</ul></nav>`;

    $('#footer').innerHTML = `
      <div class="wrap foot-grid">
        <div class="foot-brand">
          <p class="logo">${Ilus.motivo('flores')}<span>Chorify</span></p>
          <p>Moda y accesorios con diseños originales. Desde Chillán para toda la Región de Ñuble.</p>
          <a href="#/instagram">${TIENDA.instagram} en Instagram</a>
        </div>
        <nav aria-label="Tienda"><h2>Tienda</h2><ul>
          <li><a href="#/categoria/prendas">Prendas</a></li><li><a href="#/categoria/calzado">Calzado</a></li>
          <li><a href="#/categoria/accesorios">Accesorios</a></li><li><a href="#/ofertas">Ofertas</a></li><li><a href="#/personalizar">Personaliza</a></li></ul></nav>
        <nav aria-label="Ayuda" data-req="RF5"><h2>Ayuda</h2><ul>
          <li><a href="#/politicas">Políticas y servicios</a></li><li><a href="#/politicas?s=cambios">Cambios por talla</a></li>
          <li><a href="#/politicas?s=retracto">Derecho a retracto</a></li><li><button class="link" data-action="retracto">Formulario de retracto</button></li>
          <li><button class="link" data-action="guia">Guía de tallas</button></li><li><a href="#/ayuda">Preguntas frecuentes</a></li></ul></nav>
        <nav aria-label="Chorify"><h2>Chorify</h2><ul>
          <li><a href="#/nosotros">Quiénes somos</a></li><li><a href="#/nosotros?s=ubicacion">Ubicación</a></li>
          <li><a href="#/ayuda">Contacto</a></li><li><a href="#/cuenta">Mi cuenta</a></li></ul></nav>
      </div>
      <div class="wrap foot-legal" data-req="RNF1">
        <p>Envíos solo dentro de la Región de Ñuble. Sitio seguro con HTTPS y pagos procesados por Webpay: no guardamos datos de tarjetas.</p>
        <p>Mockup académico de E-Commerce, 2026. Productos, precios y reseñas son de ejemplo.</p>
      </div>`;

    $('#tour').innerHTML = `
      <button class="tour-toggle" data-action="tour" aria-expanded="${state.tourAbierto}" aria-controls="tour-panel">${icon('map')}<span>Recorrido del mockup</span></button>
      <div class="tour-panel" id="tour-panel" ${state.tourAbierto ? '' : 'hidden'}>
        <p class="tour-title">Flujo de compra</p>
        <ol class="tour-steps">${TOUR.map(([h, t], i) => `<li><a href="#/${h}" data-tour="${h}"><span class="n">${i + 1}</span>${t}</a></li>`).join('')}</ol>
        <p class="tour-title">Otras pantallas</p>
        <ul class="tour-extra">${EXTRA.map(([h, t]) => `<li><a href="#/${h}" data-tour="${h}">${t}</a></li>`).join('')}</ul>
        <label class="switch"><input type="checkbox" data-req-toggle ${state.verReq ? 'checked' : ''}><span>Mostrar requisitos del informe</span></label>
      </div>`;

    if (!state.cookies) {
      const c = $('#cookies');
      c.hidden = false;
      c.dataset.req = 'Ley 21.719';
      c.innerHTML = `<p>Usamos cookies necesarias para que la tienda funcione. Las de analítica, solo si nos das permiso. <a href="#/politicas?s=privacidad">Más información</a></p>
        <div class="cookie-actions"><button class="btn small ghost" data-action="cookies" data-v="necesarias">Solo necesarias</button><button class="btn small primary" data-action="cookies" data-v="todas">Aceptar analítica</button></div>`;
    }
    document.body.classList.toggle('show-req', state.verReq);
    updateBadges();
  }

  /* ---------- router ---------- */
  const RUTAS = {
    inicio: [viewInicio, 'Inicio'], categoria: [viewCategoria, 'Categoría'], producto: [viewProducto, 'Producto'],
    personalizar: [viewPersonalizar, 'Personaliza'], carrito: [viewCarrito, 'Carrito'], pago: [viewPago, 'Pago'],
    confirmacion: [viewConfirmacion, 'Pedido confirmado'], favoritos: [viewFavoritos, 'Favoritos'], ofertas: [viewOfertas, 'Ofertas'],
    nosotros: [viewNosotros, 'Quiénes somos'], politicas: [viewPoliticas, 'Políticas y servicios'], ayuda: [viewAyuda, 'Ayuda y contacto'],
    instagram: [viewInstagram, 'Instagram'], cuenta: [viewCuenta, 'Mi cuenta'], buscar: [viewBuscar, 'Búsqueda'],
  };

  const app = $('#app');
  function render(opc = {}) {
    const hash = location.hash.replace(/^#\/?/, '') || 'inicio';
    const [ruta, query] = hash.split('?');
    const [nombre, param] = ruta.split('/');
    const q = new URLSearchParams(query || '');
    const [vista, titulo] = RUTAS[nombre] || [viewNoEncontrada, 'No encontrada'];
    app.innerHTML = vista(param, q);
    app.dataset.ruta = nombre;
    document.title = `${titulo} | Chorify`;
    document.querySelectorAll('[data-nav]').forEach(a => {
      const on = a.dataset.nav === ruta || (a.dataset.nav === 'inicio' && nombre === 'inicio');
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.querySelectorAll('[data-tour]').forEach(a => {
      const t = a.dataset.tour;
      const on = t === ruta || (t.startsWith('producto') && nombre === 'producto') || (t.startsWith('categoria') && nombre === 'categoria');
      a.classList.toggle('on', on);
    });
    if (opc.keepScroll) return;
    const s = q.get('s') && document.getElementById(q.get('s'));
    if (s) s.scrollIntoView({ block: 'start' }); else window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }

  function renderKeepFocus() {
    const id = document.activeElement && document.activeElement.id;
    render({ keepScroll: true });
    if (id) { const el = document.getElementById(id); if (el) el.focus({ preventScroll: true }); }
  }

  /* ---------- eventos ---------- */
  function toggleFav(id) {
    const i = state.favs.indexOf(id);
    if (i >= 0) state.favs.splice(i, 1); else state.favs.push(id);
    save();
    const on = state.favs.includes(id);
    document.querySelectorAll(`[data-action="fav"][data-id="${id}"]`).forEach(b => { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    toast(on ? `Guardado en favoritos: ${byId(id).nombre}` : `Quitado de favoritos: ${byId(id).nombre}`, on ? ['Ver favoritos', '#/favoritos'] : null);
    if (app.dataset.ruta === 'favoritos') render({ keepScroll: true });
  }

  function agregarDesdeFicha(id) {
    const p = byId(id);
    if (!pdp.talla) { const e = $('#talla-error'); e.hidden = false; $('.talla input').focus(); return; }
    const key = p.id + '-' + pdp.talla;
    const ex = state.cart.find(i => i.key === key);
    if (ex) ex.qty += pdp.qty; else state.cart.push({ key, id: p.id, nombre: p.nombre, talla: pdp.talla, qty: pdp.qty, precio: precioDe(p) });
    save();
    toast(`Agregado al carrito: ${p.nombre}, talla ${pdp.talla}`, ['Ver carrito', '#/carrito']);
  }

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-action]');
    if (!t) return;
    const a = t.dataset.action;
    if (a === 'skip') { e.preventDefault(); app.focus(); return; }
    if (a === 'fav') return toggleFav(Number(t.dataset.id));
    if (a === 'add') return agregarDesdeFicha(Number(t.dataset.id));
    if (a === 'pdp-qty') { pdp.qty = Math.max(1, Math.min(9, pdp.qty + Number(t.dataset.d))); $('#pdp-qty').textContent = pdp.qty; return; }
    if (a === 'vista') { pdp.vista = t.dataset.v; return renderKeepFocus(); }
    if (a === 'qty') {
      const it = state.cart.find(i => i.key === t.dataset.key);
      if (it) { it.qty += Number(t.dataset.d); if (it.qty < 1) state.cart = state.cart.filter(i => i !== it); save(); renderKeepFocus(); }
      return;
    }
    if (a === 'remove') { const it = state.cart.find(i => i.key === t.dataset.key); state.cart = state.cart.filter(i => i !== it); save(); render({ keepScroll: true }); if (it) toast(`Quitaste ${it.nombre} del carrito.`); return; }
    if (a === 'guia') return guiaTallas();
    if (a === 'retracto') return formRetracto();
    if (a === 'boleta') return verBoleta();
    if (a === 'close-modal') return closeModal();
    if (a === 'scroll-cats') { $('#cats').scrollBy({ left: Number(t.dataset.d) * 260, behavior: 'smooth' }); return; }
    if (a === 'aprobar') return aprobarMaqueta();
    if (a === 'cambiar') { perso.paso = 'diseno'; render(); toast('Cambia lo que quieras y vuelve a pedir la maqueta.'); return; }
    if (a === 'cookies') { state.cookies = t.dataset.v; save(); $('#cookies').hidden = true; return; }
    if (a === 'tour') {
      state.tourAbierto = !state.tourAbierto; save();
      $('#tour-panel').hidden = !state.tourAbierto; t.setAttribute('aria-expanded', state.tourAbierto);
      return;
    }
    if (a === 'copiar') {
      const code = t.dataset.code;
      if (navigator.clipboard) navigator.clipboard.writeText(code).catch(() => {});
      toast(`Código copiado: ${code}. Pégalo en el carrito.`);
      return;
    }
    if (a === 'demo-datos') {
      Object.assign(draft, { nombre: 'Javiera Soto', correo: 'javiera@ejemplo.cl', telefono: '+56 9 1234 5678', direccion: 'Av. Ejemplo 456', terminos: true });
      renderKeepFocus();
    }
  });

  document.addEventListener('change', e => {
    const t = e.target;
    if (t.matches('[data-req-toggle]')) { state.verReq = t.checked; document.body.classList.toggle('show-req', t.checked); save(); return; }
    if (t.matches('[data-pdp-talla]')) { pdp.talla = t.value; const er = $('#talla-error'); if (er) er.hidden = true; return; }
    if (t.matches('[data-orden]')) {
      const q = new URLSearchParams(location.hash.split('?')[1] || '');
      if (t.value === 'destacados') q.delete('orden'); else q.set('orden', t.value);
      location.hash = `#/categoria/${t.dataset.orden}${q.toString() ? '?' + q : ''}`;
      return;
    }
    if (t.matches('[data-envio]')) {
      if (t.value === 'retiro') state.entrega = 'retiro'; else { state.entrega = 'despacho'; state.comuna = t.value; }
      save(); renderKeepFocus(); return;
    }
    const form = t.closest('form');
    if (form && form.dataset.form === 'perso' && t.type === 'radio') {
      perso[t.name] = t.value; normalizarPerso(); renderKeepFocus(); return;
    }
    if (form && form.dataset.form === 'pago') {
      if (t.name === 'entrega' || t.name === 'pago') { state[t.name] = t.value; save(); renderKeepFocus(); return; }
      if (t.name === 'comuna') { state.comuna = t.value; save(); renderKeepFocus(); return; }
      if (t.type === 'checkbox') { draft[t.name] = t.checked; }
    }
  });

  document.addEventListener('input', e => {
    const t = e.target, form = t.closest('form');
    if (!form) return;
    if (form.dataset.form === 'pago' && t.name in draft && t.type !== 'checkbox') draft[t.name] = t.value;
    if (form.dataset.form === 'perso' && t.name === 'idea') perso.idea = t.value;
  });

  document.addEventListener('submit', e => {
    const form = e.target;
    const tipo = form.dataset.form;
    if (!tipo) return;
    e.preventDefault();
    if (tipo === 'buscar') { const q = form.q.value.trim(); if (q) location.hash = '#/buscar?q=' + encodeURIComponent(q); return; }
    if (tipo === 'perso') { perso.paso = 'maqueta'; render(); return; }
    if (tipo === 'pago') return enviarPago(form);
    if (tipo === 'cupon') {
      const code = form.codigo.value.trim().toUpperCase();
      if (!code) { state.cupon = null; save(); renderKeepFocus(); return; }
      if (CUPONES[code]) { state.cupon = code; save(); renderKeepFocus(); toast(`Cupón ${code} aplicado.`); }
      else { const m = $('#cupon-msg'); m.textContent = `El cupón ${code} no existe o ya venció. Revisa cómo lo escribiste.`; m.className = 'cupon-msg bad'; }
      return;
    }
    if (tipo === 'retracto') {
      if (!form.pedido.value.trim() || !/^\S+@\S+\.\S+$/.test(form.correo.value.trim())) { $('#err-retracto').hidden = false; return; }
      closeModal(); toast('Recibimos tu solicitud de retracto. Te confirmamos por correo.'); return;
    }
    if (tipo === 'cuenta') { toast('Te enviamos un enlace de acceso a tu correo (simulado).'); }
  });

  window.addEventListener('hashchange', () => render());
  renderShell();
  render();
})();
