
export const cil = (id, pos, largo, r, mat = 'chapa', extra = {}) => ({ id, tipo: 'cilindro', pos, s0: 0, s1: largo, r, mat, seg: 24, ...extra });
export const caja = (id, x0, x1, y0, y1, z0, alto, mat = 'chapa') => ({ id, tipo: 'perfil', puntos: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], pos: [0, 0, z0], z0: 0, z1: alto, mat });
export const perfil = (id, puntos, z0, alto, mat = 'chapa', extra = {}) => ({ id, tipo: 'perfil', puntos, pos: [0, 0, z0], z0: 0, z1: alto, mat, ...extra });
export const manta = (w = 900, d = 760, extra = {}) => ({ id: 'manta', tipo: 'manta', w, d, r: 22, mat: 'carton', ...extra });
export const mover = (p, recorrido = 120, dir = [0, 0, 1], demora = 0) => ({ nombre: [].concat(p).join('+'), p, recorrido, dir, demora });
export const agujero = (x, y, d = 8.5) => ({ x, y, w: d, d, r: d / 2 });

export const volcar = (piezas, h, baja = 0) => piezas.map((p) => {
  const [px, py, pz = 0] = p.pos || [0, 0, 0];
  if (p.tipo === 'cilindro') { const e = p.eje || [0, 0, 1]; return { ...p, pos: [-px, py, h - pz - baja], eje: [-e[0], e[1], -e[2]] }; }
  const parado = !!p.rotacion, sv = parado ? -1 : 1;   // perfil parado [90,0,0]: el dibujo está en XZ
  return { ...p, puntos: p.puntos.map(([u, v]) => [-u, sv * v]), huecos: (p.huecos || []).map((q) => ({ ...q, x: -q.x, y: sv * q.y })), pos: [-px, py, parado ? h - pz - baja : h - pz - p.z1 - p.z0 - baja] };
});

export function barra(id, a, b, r, mat = 'chapa') {
  const v = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...v);
  return cil(id, a, L, r, mat, { eje: v.map((n) => n / L) });
}

export function circulo(r, cx = 0, cy = 0, n = 72) { return Array.from({ length: n }, (_, k) => { const a = 2 * Math.PI * k / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }); }
export function estadio(w, d, n = 24) {   // óvalo de lados rectos (w a lo largo de X)
  const r = d / 2, a = w / 2 - r, pts = [];
  for (let k = 0; k <= n; k++) { const t = -Math.PI / 2 + Math.PI * k / n; pts.push([a + r * Math.cos(t), r * Math.sin(t)]); }
  for (let k = 0; k <= n; k++) { const t = Math.PI / 2 + Math.PI * k / n; pts.push([-a + r * Math.cos(t), r * Math.sin(t)]); }
  return pts;
}
export function gota(w, d, n = 96) {      // tapa orgánica: más ancha del lado +X, se afina hacia −X
  const raw = Array.from({ length: n }, (_, k) => { const t = 2 * Math.PI * k / n; return [Math.cos(t), Math.sin(t) * (1 + 0.28 * Math.cos(t)) + 0.06 * Math.sin(2 * t)]; });
  const ys = raw.map((p) => p[1]), sy = d / (Math.max(...ys) - Math.min(...ys)), cy = (Math.max(...ys) + Math.min(...ys)) / 2;
  return raw.map(([x, y]) => [x * w / 2, (y - cy) * sy]);
}
export function dentroDe(pts, x, y) {      // punto dentro de un contorno (para chequear patas)
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; }
  return c;
}

export const REG = 12, R_CANO = 11;
export const regaton = (id, [x, y], z = 0) => cil(id, [x, y, z], REG, 9.5, 'negro');
export const esparrago = (id, [x, y], z) => cil(id, [x, y, z - 20], 44, 4, 'zinc', { seg: 14 });
export const allen = (id, [x, y], z) => [
  cil(`${id}.cana`, [x, y, z], 22, 3, 'zinc', { eje: [0, 0, -1], seg: 14 }),
  cil(`${id}.cabeza`, [x, y, z], 3, 7, 'negro', { seg: 24 }),
  cil(`${id}.hex`, [x, y, z + 3], .2, 2.5, 'oscuro', { seg: 6, sinContorno: true, sinAristas: true }),
];
export const idsAllen = (ids) => ids.flatMap((id) => [`${id}.cana`, `${id}.cabeza`, `${id}.hex`]);
export const lateral = (id, pos, dir) => [
  cil(`${id}.cana`, pos, 16, 2.5, 'zinc', { eje: dir.map((n) => -n), seg: 12 }),
  cil(`${id}.cabeza`, pos, 2.6, 5.5, 'negro', { eje: dir, seg: 20 }),
];
export const llave = (x, y) => [
  cil('llave.corto', [x, y, 3], 26, 3, 'zinc', { eje: [-1, 0, 0], seg: 12 }),
  cil('llave.largo', [x, y, 3], 82, 3, 'zinc', { eje: [0, 1, 0], seg: 12 }),
];

export function herrajes(grupos, conLlave = true, extra = {}) {
  const porFila = (n) => (n > 9 ? 5 : 3);
  const items = [...grupos.map((g) => ({ g, filas: g.piezas ? 1 : Math.ceil((g.muestra || g.n) / porFila(g.muestra || g.n)) })), ...(conLlave ? [{ llave: 1, filas: 2 }] : []), ...(extra.fija ? [{ fija: 1, filas: 3 }] : []), ...(extra.destornillador ? [{ destor: 1, filas: 3 }] : [])];
  const nk = items.length, cols = nk >= 6 ? Math.ceil(nk / 2) : nk, sep = nk < 3 ? 105 : 125;
  const hileras = [items.slice(0, cols), items.slice(cols)].filter((h) => h.length);
  const alto = hileras.map((h) => Math.max(...h.map((it) => it.filas)) * 50 + 95), total = alto.reduce((a, b) => a + b, 0), D = Math.max(250, total + 30), out = [];
  let yFin = -total / 2;
  hileras.forEach((h, k) => {
    yFin += alto[k];
    const yR = yFin - 30, y0 = yR - 60;   // rótulo y primera fila (la de adelante)
    h.forEach((it, c) => {
      const cx = ((h.length - 1) * sep) / 2 - c * sep, rot = (id, txt, a = 30) => out.push({ id: 'rotulo.' + id, tipo: 'texto', txt, pos: [cx, yR, .3], alto: txt.length > 2 ? 22 : a });
      if (it.llave) { out.push(...llave(cx + 10, y0 - 62)); return rot('llave', extra.rotuloLlave || 'LLAVE'); }
      if (it.destor) { out.push(cil('destor.vastago', [cx, y0 - 140, 10], 80, 2.6, 'acero', { eje: [0, 1, 0], seg: 14 }), cil('destor.mango', [cx, y0 - 60, 10], 85, 10, 'mango', { eje: [0, 1, 0], seg: 20 })); return rot('destor', extra.destornillador); }
      if (it.fija) { const a = y0 - 105; out.push(caja('fija.mango', cx - 6, cx + 6, a, a + 100, 0, 3, 'zinc'), caja('fija.cabeza', cx - 12, cx + 12, a + 100, a + 114, 0, 3, 'zinc'), caja('fija.boca.0', cx - 12, cx - 6, a + 114, a + 128, 0, 3, 'zinc'), caja('fija.boca.1', cx + 6, cx + 12, a + 114, a + 128, 0, 3, 'zinc')); return rot('fija', extra.fija); }
      const { letra, tipo, largo, piezas, muestra } = it.g, n = muestra || it.g.n;   // muestra: dibuja unos pocos y escribe «F ×48» (bolsas con muchos iguales)
      if (piezas) out.push(...piezas(cx, y0));
      else for (let i = 0; i < n; i++) {
        const pf = porFila(n), fila = Math.floor(i / pf), ult = Math.min(pf, n - fila * pf), x = cx + ((ult - 1) / 2 - (i % pf)) * (pf > 3 ? 22 : 36), y = y0 - fila * 50, id = `h.${letra}.${i}`;
        if (tipo === 'esparrago') out.push(cil(id, [x, y - 20, 4], 40, 4, 'zinc', { eje: [0, 1, 0], seg: 14 }));
        else if (tipo === 'regaton') out.push(cil(id, [x, y, 0], REG, 9.5, 'negro'));
        else if (tipo === 'tuerca') out.push(cil(id, [x, y, 0], 5, 7.5, 'zinc', { seg: 6 }), cil(id + '.luz', [x, y, 5.1], .2, 3.4, 'oscuro', { seg: 16, sinContorno: true, sinAristas: true }));
        else if (tipo === 'felpa') out.push(cil(id, [x, y, 0], 3, 9, 'fieltro'));
        else if (tipo === 'fresado') out.push(cil(id + '.cana', [x, y, 0], 16, 2.8, 'zinc', { seg: 14 }), cil(id + '.cabeza', [x, y, 16], 1.5, 5.8, 'zinc', { seg: 24 }),
          ...[[7, 1.4], [1.4, 7]].map(([w, d], k2) => ({ ...caja(id + '.cruz.' + k2, x - w / 2, x + w / 2, y - d / 2, y + d / 2, 17.5, .25, 'oscuro'), sinContorno: true, sinAristas: true })));
        else if (tipo === 'tarugo') out.push(cil(id, [x, y - 15, 3.6], 30, 3.6, 'tarugo', { eje: [0, 1, 0] }));
        else {   // tornillos acostados, con la cabeza hacia atrás: se reconocen por la forma y el largo
          const fino = tipo === 'tornillo', l = largo || (fino ? 20 : 26), rc = fino ? 5.5 : 7;
          out.push(cil(id + '.cana', [x, y - l / 2, rc], l, fino ? 2.5 : 3.2, 'zinc', { eje: [0, 1, 0], seg: 14 }), cil(id + '.cabeza', [x, y - l / 2, rc], fino ? 3 : 5, rc, 'negro', { eje: [0, -1, 0], seg: 24 }));
        }
      }
      rot(letra, muestra || it.g.conCantidad ? `${letra} ×${it.g.n}` : letra);
    });
  });
  return [manta(nk < 3 ? 280 : Math.max(420, sep * cols + 60), D, { lineas: 0 }), ...out];
}

export function paso(NA, vistaBase) {
  return (num, id, titulo, a, piezas, extra = {}) => ({
    num, id, grupo: 'Armado', titulo: `${num}. ${titulo}`, titular: titulo,
    subs: { a, b: [], tip: '' }, usa: [], cuenta: { fijo: `Paso ${num} de ${NA}` },
    vista: vistaBase, piezas, mueven: [], resaltar: [], encuadrarTodo: false, ...extra,
  });
}

export function textos(cfg) {
  const A = cfg.art === 'la' ? 'a' : 'o';
  return {
    titulo: `Armá tu ${cfg.nombre} ${cfg.codigo} · DEGË Muebles`, cabecera: cfg.cabecera,
    ladoTitulo: `Tu ${cfg.sust}, <em>paso a paso</em>`, ladoCuerpo: cfg.ladoCuerpo,
    ladoNota: 'Abrilo desde el celu y tenelo al lado mientras armás.',
    teclaSig: 'Siguiente paso', teclaAnt: 'Paso anterior', teclaGirar: `Arrastrá ${cfg.art} ${cfg.sust} para girarl${A}`, girar: `Arrastrá para girar ${cfg.art} ${cfg.sust}`,
    portadaKicker: 'Manual de armado', portadaTitulo: `Armá tu <em>${cfg.sust}</em>, paso a paso`,
    datos: cfg.datos, retomarA: '¿Ya habías empezado?', retomarB: 'Seguí en el paso',
    momKicker: 'Antes de arrancar', momTitulo: cfg.momTitulo, momCuerpo: cfg.momCuerpo,
    momTips: cfg.tips || [
      ['space', 'Hacé lugar', 'Una manta o el cartón de la caja en el piso'],
      ['kids', 'Separá las piezas', 'Agrupá caños, tablas y herrajes antes de empezar'],
      ['time', 'Sin apuro', 'Seguí los pasos en orden'],
      ['music', 'Y poné música', 'La que te acompañe mientras armás'],
    ],
    momCta: 'Empezar a armar',
    finTitulo: `¡Tu ${cfg.sust} <em>está list${A}</em>! 🎉`, finCuerpo: cfg.finCuerpo,
    finTip: cfg.finTip || 'Guardá la llave: cada tanto, repasá los tornillos. ¡Mandanos una foto cuando lo tengas armado!',
    waTexto: `¡Hola DEGË! Estoy armando ${cfg.art} ${cfg.nombre} ${cfg.codigo} y tengo una duda 😊`,
    pie: 'DEGË Muebles · Muebles de chapa y caño, de Rosario a todo el país.',
    rvEjemplos: ['Lo armé en minutos 🙌', 'Re claro el paso a paso', 'Quedó firme y prolijo', 'El color, tal cual la foto'],
  };
}
export const marca = (tienda, confeti) => ({ nombre: 'DEGË Muebles', logo: 'assets/logo-dege.png', whatsapp: '5493413349022', tienda, instagram: 'https://instagram.com/dege.muebles', confeti });
export const MATS = (chapa, extra = {}) => ({
  chapa: { color: chapa }, zinc: { color: '#c9ced3' }, negro: { color: '#1f1f1f' }, oscuro: { color: '#0d0d0d' },
  tarugo: { color: '#ece6d6' }, pared: { color: '#efede8' }, marca: { color: '#4a4a4a' },
  carton: { color: '#e8d3b2' }, bolsa: { color: '#eef5f6', opacidad: .92 }, ...extra,
});
