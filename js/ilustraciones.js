/* Ilustraciones SVG de las prendas: placeholders originales para el mockup (no usan fotos ni marcas). */

const Ilus = (() => {
  let uid = 0;
  const TRAZO = 'rgba(59,37,65,.30)';

  const FORMAS = {
    polera: 'M62 32 L84 22 Q100 36 116 22 L138 32 L176 62 L156 88 L140 78 L140 186 L60 186 L60 78 L44 88 L24 62 Z',
    vestido: 'M80 18 L88 18 Q100 34 112 18 L120 18 L126 72 L118 80 L162 186 L38 186 L82 80 L74 72 Z',
    falda: 'M66 46 L134 46 L136 60 L168 184 L32 184 L64 60 Z',
    zapatilla: 'M18 148 L18 128 Q20 104 46 100 L78 96 Q90 76 112 84 L150 112 Q182 120 184 140 L184 148 Z',
    tote: 'M48 72 L152 72 L160 186 L40 186 Z',
  };

  const DETALLES = {
    polera: '<path d="M84 22 Q100 40 116 22"/><path d="M60 78 Q66 56 62 32"/><path d="M140 78 Q134 56 138 32"/>',
    vestido: '<path d="M88 18 Q100 36 112 18"/><path d="M82 80 Q100 86 118 80"/>',
    falda: '<path d="M64 60 L136 60"/><path d="M90 60 L80 184"/><path d="M110 60 L120 184"/>',
    zapatilla: '<path d="M86 94 l12 10 M94 89 l12 10 M102 85 l11 9"/><path d="M150 112 Q158 138 184 140"/><path d="M18 128 Q34 126 40 112"/>',
    tote: '<path d="M48 86 L152 86"/>',
  };

  const UBICACIONES = {
    polera: { pecho: [121, 62, 0.85], centro: [100, 108, 1.9], manga: [45, 64, 0.6] },
    vestido: { pecho: [100, 50, 0.75], centro: [100, 136, 1.8], ruedo: [66, 166, 0.9] },
    falda: { centro: [100, 112, 1.7], ruedo: [62, 160, 1] },
    zapatilla: { lado: [118, 124, 1] },
    tote: { centro: [100, 132, 1.9], esquina: [132, 160, 0.9] },
  };
  const POR_DEFECTO = { polera: 'pecho', vestido: 'pecho', falda: 'ruedo', zapatilla: 'lado', tote: 'centro' };

  /* Motivos de ~22 unidades de ancho, centrados en 0,0 */
  const CORAZON = ['.XX.XX.', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...'];
  const corazonPath = (() => {
    let d = '';
    CORAZON.forEach((fila, y) => [...fila].forEach((c, x) => {
      if (c === 'X') d += `M${(x * 2.6 - 9.1).toFixed(1)} ${(y * 2.6 - 7.8).toFixed(1)}h2.6v2.6h-2.6z`;
    }));
    return d;
  })();
  const DESTELLO = 'M0 -8 Q1 -1 8 0 Q1 1 0 8 Q-1 1 -8 0 Q-1 -1 0 -8Z';

  const MOTIVOS = {
    flores: (a, b) => {
      let p = '';
      for (let i = 0; i < 5; i++) {
        const ang = (i * 72 - 90) * Math.PI / 180;
        p += `<circle cx="${(Math.cos(ang) * 6).toFixed(1)}" cy="${(Math.sin(ang) * 6).toFixed(1)}" r="5" fill="${a}"/>`;
      }
      return p + `<circle r="3.4" fill="${b}"/>`;
    },
    plantas: (a, b) => `
      <path d="M0 12 Q1 0 0 -11" stroke="${b}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <ellipse cx="-5" cy="-3" rx="6" ry="2.8" transform="rotate(-30 -5 -3)" fill="${a}"/>
      <ellipse cx="5" cy="1" rx="6" ry="2.8" transform="rotate(30 5 1)" fill="${a}"/>
      <ellipse cx="-5" cy="6" rx="5" ry="2.4" transform="rotate(-30 -5 6)" fill="${a}"/>
      <ellipse cx="0" cy="-11" rx="2.6" ry="4" fill="${a}"/>`,
    gamer: (a, b) => `<path d="${corazonPath}" fill="${a}"/><path d="${DESTELLO}" transform="translate(10 -9) scale(.55)" fill="${b}"/>`,
  };

  const ramito = (tema, a, b) => {
    const m = MOTIVOS[tema];
    return `<g>${m(a, b)}</g>
      <g transform="translate(-15 11) scale(.62) rotate(-14)">${m(a, b)}</g>
      <g transform="translate(14 13) scale(.5) rotate(16)">${m(a, b)}</g>`;
  };

  const patron = (id, tema, a, b) => `
    <pattern id="${id}" width="44" height="44" patternUnits="userSpaceOnUse">
      <g transform="translate(11 11) scale(.62)">${MOTIVOS[tema](a, b)}</g>
      <g transform="translate(33 33) scale(.5) rotate(18)">${MOTIVOS[tema](a, b)}</g>
    </pattern>`;

  const envolver = (contenido, titulo, clase) =>
    `<svg class="ilus ${clase || ''}" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" ${titulo ? `role="img" aria-label="${titulo}"` : 'aria-hidden="true"'}>${contenido}</svg>`;

  function aros(p, titulo, clase) {
    const [a, b] = p.motivo || MOTIVO_POR_TEMA[p.tema];
    const metal = p.base;
    const uno = x => `
      <path d="M${x} 50 C${x} 32 ${x + 12} 30 ${x + 12} 42" fill="none" stroke="${metal}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="${x}" cy="76" r="26" fill="none" stroke="${metal}" stroke-width="5"/>
      <path d="M${x} 102 L${x} 112" stroke="${metal}" stroke-width="2.5"/>
      <g transform="translate(${x} 126) scale(1.45)">${MOTIVOS[p.tema](a, b)}</g>`;
    return envolver(uno(66) + uno(134), titulo, clase);
  }

  /* p: { tipo, tema, base, motivo, intensidad, ubicacion } */
  function prenda(p, opciones = {}) {
    const titulo = opciones.titulo || '';
    if (p.tipo === 'aros') return aros(p, titulo, opciones.clase);
    const id = 'ilus' + (++uid);
    const d = FORMAS[p.tipo];
    const [a, b] = p.motivo || MOTIVO_POR_TEMA[p.tema];
    let estampado;
    if (p.intensidad === 'intermedio') {
      estampado = `<rect width="200" height="200" fill="url(#${id}p)"/>`;
    } else {
      const lugares = UBICACIONES[p.tipo];
      const [x, y, s] = lugares[p.ubicacion] || lugares[POR_DEFECTO[p.tipo]];
      estampado = `<g transform="translate(${x} ${y}) scale(${s})">${ramito(p.tema, a, b)}</g>`;
    }
    let antes = '', despues = '';
    if (p.tipo === 'tote') {
      antes = `<path d="M74 72 Q74 30 100 30 Q126 30 126 72" fill="none" stroke="${TRAZO}" stroke-width="9" stroke-linecap="round"/>
               <path d="M74 72 Q74 30 100 30 Q126 30 126 72" fill="none" stroke="${p.base}" stroke-width="6" stroke-linecap="round"/>`;
    }
    if (p.tipo === 'zapatilla') {
      despues = `<path d="M14 148 L188 148 L187 160 Q100 168 15 160 Z" fill="#FFFFFF" stroke="${TRAZO}" stroke-width="1.6" stroke-linejoin="round"/>`;
    }
    return envolver(`
      <defs><clipPath id="${id}c"><path d="${d}"/></clipPath>${p.intensidad === 'intermedio' ? patron(id + 'p', p.tema, a, b) : ''}</defs>
      ${antes}
      <path d="${d}" fill="${p.base}"/>
      <g clip-path="url(#${id}c)">${estampado}</g>
      <g fill="none" stroke="${TRAZO}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/>${DETALLES[p.tipo]}</g>
      ${despues}`, titulo, opciones.clase);
  }

  /* Detalle ampliado del estampado (para la galería de la ficha) */
  function detalle(p) {
    if (p.tipo === 'aros') return aros(p, 'Detalle del colgante', 'zoom');
    const svg = prenda(p, { titulo: 'Detalle del estampado' });
    const lugares = UBICACIONES[p.tipo];
    let vb = '50 50 100 100';
    if (p.intensidad !== 'intermedio') {
      const [x, y, s] = lugares[p.ubicacion] || lugares[POR_DEFECTO[p.tipo]];
      const w = Math.max(56, 64 * s);
      vb = `${x - w / 2} ${y - w / 2 + 4} ${w} ${w}`;
    }
    return svg.replace('viewBox="0 0 200 200"', `viewBox="${vb}"`);
  }

  function motivo(tema, colores) {
    const [a, b] = colores || MOTIVO_POR_TEMA[tema];
    return `<svg class="motivo" viewBox="-14 -14 28 28" aria-hidden="true">${MOTIVOS[tema](a, b)}</svg>`;
  }

  return { prenda, detalle, motivo, UBICACIONES, POR_DEFECTO };
})();
