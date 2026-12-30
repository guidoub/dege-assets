import { manta, mover, herrajes, paso as P_, textos, marca, MATS, cil, caja, perfil, regaton, esparrago, allen, idsAllen, REG } from './_estimado.js?v=7c353f878d';

const D = 299, E = 15, R = 11, YC = 114.5;                       // tabla, espesor, caño y distancia de las columnas al centro
const E33 = 330, E15 = 155, ZB = REG + 60, Z2 = ZB + E + E33;    // largos con sus tapas: 33 y 15,5 cm (los de la bolsa)
const YF = D / 2 - 27.5;                                          // frente de los laterales del módulo; las puertas van por delante

const allenAbajo = (id, [x, y], z) => [cil(id + '.cana', [x, y, z], 24, 3, 'zinc', { seg: 12, vida: 1 }), cil(id + '.cabeza', [x, y, z], 3, 7, 'negro', { eje: [0, 0, -1], seg: 20 })];
const allenArriba = (id, xy, z) => allen(id, xy, z).map((p) => (p.id.endsWith('.cabeza') ? p : { ...p, vida: 1 }));
const esp = (id, xy, z, vida = 3) => ({ ...esparrago(id, xy, z), vida });
const phillips = (id, [x, y, z], eje, r = 4) => [cil(id + '.cabeza', [x, y, z], 1.6, r, 'zinc', { eje, seg: 16 })];

const PLACA = [[-100, 100], [-78, 100], [-45, 62], [45, 62], [78, 100], [100, 100], [100, 78], [66, 42], [66, -42], [100, -78], [100, -100], [78, -100], [45, -62], [-45, -62], [-78, -100], [-100, -100], [-100, -78], [-66, -42], [-66, 42], [-100, 78]];
const EXT = [[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([sx, sy]) => { const c = Math.SQRT1_2, a = 75, b = 260, w = 13, p = (l, t) => [sx * (l * c - t * c), sy * (l * c + t * c)]; const q = [p(a, -w), p(b, -w), p(b, w), p(a, w)]; return sx * sy > 0 ? q : q.reverse(); });
const BUL_P = [[-22, 38], [22, 38], [-22, -38], [22, -38]], BUL_E = [[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([a, b]) => [a * 78, b * 78]);

export function industrial(c) {
  const { id, codigo, W, cols, mods, tipo } = c, NM = mods.length, X = (u) => W / 2 - u;
  const nombres = cols.map((_, i) => i), xy = (i, a) => [X(cols[i]), a ? YC : -YC];
  const pts = (is = nombres) => is.flatMap((i) => [1, 0].map((a) => ({ k: `${i}${a ? 'f' : 't'}`, p: xy(i, a), i })));
  const hueco = ([x, y], d = 9) => ({ x, y, w: d, d, r: d / 2 });
  const tabla = (pid, u0, u1, z, agujeros) => ({ ...caja(pid, X(u1), X(u0), -D / 2, D / 2, z, E, 'madera'), huecos: agujeros.map((p) => hueco(p)) });
  const cano = (pre, q, z, l, r = R) => cil(`${pre}.${q.k}`, [...q.p, z], l, r);
  const cm = (i) => X((cols[mods[i]] + cols[mods[i] + 1]) / 2);

  const LX = 278.5, YL = YF - 251, HZ = [52, 275];
  const tarugos = (pre, z) => mods.flatMap((_, m) => [[LX, YF - 7.5], [LX, YL + 28], [-LX, YF - 7.5], [-LX, YL + 28], [256.5, YL - 7.5], [-256.5, YL - 7.5]].map(([dx, y], i) => cil(`${pre}.${m}.${i}`, [cm(m) + dx, y, z - 11], 24, 3.5, 'tarugo', { seg: 12, vida: 2 })));
  const laterales = () => mods.flatMap((_, m) => [1, -1].flatMap((s) => { const x = cm(m) + s * LX, l = `lateral.${m}.${s > 0 ? 'i' : 'd'}`, xi = x - s * 7.5;
    return [caja(l, x - 7.5, x + 7.5, YL, YF, ZB + E, E33, 'madera'), ...HZ.flatMap((h, j) => [{ ...caja(`base.${m}${s > 0 ? 'i' : 'd'}${j}.placa`, Math.min(xi, xi - s * 9), Math.max(xi, xi - s * 9), YF - 60, YF - 14, ZB + E + h - 9, 18, 'zinc'), hasta: 'puertas' }, { ...caja(`base.${m}${s > 0 ? 'i' : 'd'}${j}.ala`, Math.min(xi, xi - s * 2.5), Math.max(xi, xi - s * 2.5), YF - 45, YF - 29, ZB + E + h - 26, 52, 'zinc'), hasta: 'puertas' }])]; }));
  const fondos = () => mods.map((_, m) => caja(`fondo.${m}`, cm(m) - 285, cm(m) + 285, YL - E, YL, ZB + E, E33, 'madera'));
  const topes = () => mods.flatMap((_, m) => [caja(`tope.${m}.base`, cm(m) - 9, cm(m) + 9, YF - 32, YF - 2, ZB + E, 1.8, 'zinc'), caja(`tope.${m}.lengua`, cm(m) - 9, cm(m) + 9, YF - 2, YF, ZB + E, 14, 'zinc')].map((p) => ({ ...p, hasta: 'cerrar' })));
  const tornTope = () => mods.flatMap((_, m) => phillips(`H.${m}`, [cm(m), YF - 18, ZB + E + 1.8], [0, 0, 1], 4.5).map((p) => ({ ...p, hasta: 'cerrar' })));
  const puertasAbiertas = () => mods.flatMap((_, m) => [1, -1].flatMap((s) => { const x = cm(m) + s * 283, k = `${m}${s > 0 ? 'i' : 'd'}`, xi = x - s * E, z = ZB + E + 2;
    return [caja(`puerta.${k}.tabla`, Math.min(x, xi), Math.max(x, xi), YF + 3, YF + 286, z, 326, 'madera'), cil(`puerta.${k}.manija`, [xi, YF + 240, z + 278], 1.2, 12, 'negro', { eje: [-s, 0, 0], seg: 24 }),
      ...HZ.flatMap((h, j) => [cil(`puerta.${k}.taza${j}`, [xi, YF + 26, ZB + E + h], 2.5, 17, 'zinc', { eje: [-s, 0, 0], seg: 24 }), caja(`puerta.${k}.brazo${j}`, Math.min(xi, xi - s * 12), Math.max(xi, xi - s * 12), YF - 50, YF + 26, ZB + E + h - 6, 12, 'zinc')])]; }).map((p) => ({ ...p, vida: 1 })));
  const puertas = () => mods.flatMap((_, m) => [1, -1].flatMap((s) => { const x0 = cm(m) + s * 283, x1 = cm(m) + s * 1, k = `${m}${s > 0 ? 'i' : 'd'}`, z = ZB + E + 2;
    return [caja(`puerta.${k}.tabla`, Math.min(x0, x1), Math.max(x0, x1), YF + .5, YF + .5 + E, z, 326, 'madera'), cil(`puerta.${k}.manija`, [cm(m) + s * 45, YF + .5 + E, z + 278], 1.2, 12, 'negro', { eje: [0, 1, 0], seg: 24 })]; }));

  const tele = (conExt = true) => { const x = X(c.uTv), z0 = c.zTv, zc = z0 + c.hTv / 2, vert = (pid, pp, y, e, mat) => ({ ...perfil(pid, pp, 0, e, mat), pos: [x, y + e, zc], rotacion: [90, 0, 0] });
    return [cil('tv.cano', [x, 0, z0], c.hTv, 14.5, 'chapa'), vert('tv.chapa', [[-32, -65], [32, -65], [32, 65], [-32, 65]], 13, 4, 'chapa'), vert('tv.placa', PLACA, 17.5, 3, 'placa'), ...(conExt ? EXT.map((q, i) => vert('tv.ext.' + i, q, 21, 3, 'placa')) : [])]; };
  const teleAcostada = (n) => { const h = Math.min(c.hTv, 850), pl = (pid, pp, z, e, mat) => ({ ...perfil(pid, pp.map(([a, b]) => [b, a]), 0, e, mat), pos: [0, 0, z] });
    return [cil('tv.cano', [-h / 2, 0, 40], h, 14.5, 'chapa', { eje: [1, 0, 0] }), pl('tv.chapa', [[-32, -65], [-32, 65], [32, 65], [32, -65]], 53, 4, 'chapa'), pl('tv.placa', [...PLACA].reverse(), 57.5, 3, 'placa'),
      ...BUL_P.flatMap(([a, b], i) => [cil(`JP.${i}.cabeza`, [b, a, 60.5], 3, 6.5, 'zinc', { seg: 20 }), cil(`JP.${i}.tuerca`, [b, a, 53], 6, 7, 'zinc', { eje: [0, 0, -1], seg: 6 })]),
      ...(n ? [...EXT.map((q, i) => pl('tv.ext.' + i, [...q].reverse(), 61, 3, 'placa')), ...BUL_E.flatMap(([a, b], i) => [cil(`JE.${i}.cabeza`, [b, a, 64], 3, 6.5, 'zinc', { seg: 20 }), cil(`JE.${i}.tuerca`, [b, a, 57], 6, 7, 'zinc', { eje: [0, 0, -1], seg: 6 })])] : [])]; };

  const F = [], fase = (o) => F.push(o);
  const todas = pts(), dowel = mods.flatMap((_, m) => [[LX, YF - 7.5], [LX, YL + 28], [-LX, YF - 7.5], [-LX, YL + 28], [256.5, YL - 7.5], [-256.5, YL - 7.5]].map(([dx, y]) => [cm(m) + dx, y]));
  const nP = todas.length, plural = NM > 1;
  const HW = { A: 0, B: 0, C: nP, D: 12 * NM, E: 4 * NM, F: 16 * NM, G: NM, H: NM };
  const V = c.vista || { yaw: -24, pitch: 16 };
  const refAd = `${Math.floor((cols.length - 1) / 2)}f`;

  fase({ id: 'patas', t: 'Las patas', a: ['En una punta de cada pata, enroscá un regatón C.', 'En la otra, enroscá un espárrago B hasta la mitad.'], tip: 'Si el regatón ya viene puesto, seguí con el espárrago.', tit: 'Regatón abajo, espárrago arriba', usa: [`${c.n.pata} · Patas ×${nP}`, `C · Regatones ×${nP}`, `B · Espárragos ×${nP}`, 'A mano'], hw: { C: nP, B: nP },
    p: [...todas.map((q) => regaton('reg.' + q.k, q.p)), ...todas.map((q) => cil('pie.' + q.k, [...q.p, REG], 60, R)), ...todas.map((q) => esp('esp1.' + q.k, q.p, ZB, 6))], res: ['reg', 'esp1'], unir: ['pie'], mov: [mover('reg', 40, [0, 0, -1], 0), mover('esp1', 70, [0, 0, 1], .5)], vista: { yaw: -24, pitch: 28 } });
  fase({ id: 'base', t: 'La tabla de abajo', a: [`Agarrá una de las 2 tablas con más agujeros (la ${c.n.base}).`, 'Apoyala sobre las patas, con los agujeros chicos mirando hacia arriba.'], tip: 'Los agujeros que atraviesan la tabla son para los espárragos. Los chicos, para los tarugos.', tit: 'Agujeros chicos, hacia arriba', usa: [`${c.n.base} · Tabla con más agujeros`],
    p: [{ ...tabla('t1', 0, W, ZB, [...todas.map((q) => q.p), ...dowel]), agujerosHasta: 6 }], res: ['t1'], unir: ['pie', 'esp1'], mov: [mover('t1', 130, [0, 0, 1], 0)], vista: { yaw: -24, pitch: 34 } });
  fase({ id: 'bisagras', aparte: 1, t: 'Las bisagras', num: 1, a: ['En cada puerta, encastrá 2 bisagras en los huecos redondos.'], b: ['Atornillá cada una con 2 tornillos F y el destornillador Phillips.', 'En cada lateral, atornillá 2 bases de bisagra, también con 2 tornillos cada una.'], tip: plural ? `Este dibujo es un módulo. Repetí lo mismo en los ${NM}.` : 'Los tornillos entran solos en la madera: hacé presión mientras girás.', tit: plural ? `Un módulo; repetilo en los ${NM}` : 'Dos en cada puerta, dos bases en cada lateral', titB: 'Dos tornillos en cada una',
    usa: [`${c.n.puerta} · Puertas ×${2 * NM}`, `${c.n.lat} · Laterales ×${2 * NM}`, `E · Bisagras ×${4 * NM}`, `F · Tornillos cortos ×${16 * NM}`, 'Destornillador Phillips'], hw: { E: 4 * NM, F: 16 * NM } });
  fase({ id: 'modulos', t: plural ? 'Los módulos' : 'El módulo', a: [`Poné ${plural ? `6 tarugos D por módulo` : '6 tarugos D'} en los agujeros chicos de la tabla.`, 'Encastrá los 2 laterales, con las bases de las bisagras hacia adentro y adelante.', 'Atrás, encastrá el fondo.'], tip: 'Empujá parejo con la mano hasta que cada pieza haga tope. No hace falta pegamento.', tit: 'Todo encastra en los tarugos', usa: [`D · Tarugos ×${6 * NM}`, `${c.n.lat} · Laterales ×${2 * NM}`, `${c.n.fondo} · ${plural ? `Fondos ×${NM}` : 'Fondo'}`, 'A mano'], hw: { D: 6 * NM },
    p: [...tarugos('tar1', ZB + E), ...laterales(), ...fondos()], res: ['tar1', 'lateral', 'fondo'], unir: ['t1', 'base'], mov: [mover('tar1', 60, [0, 0, 1], 0), mover(['lateral', 'base'], 230, [0, 0, 1], .5), mover('fondo', 260, [0, 0, 1], 1)], vista: { yaw: -28, pitch: 34 } });
  fase({ id: 'topes', t: plural ? 'Los topes de las puertas' : 'El tope de las puertas', a: [`Apoyá una chapita G en el centro ${plural ? 'de cada módulo' : 'del módulo'}, sobre su agujero, con la lengüeta hacia adelante.`], b: ['Fijala con un tornillo H y el destornillador Phillips.'], tip: 'La lengüeta queda a 2,2 cm del borde de adelante: ahí frenan las puertas.', tit: 'La lengüeta, hacia adelante', titB: 'Un tornillo en cada chapita', usa: [`G · ${plural ? `Chapitas tope ×${NM}` : 'Chapita tope'}`, `H · ${plural ? `Tornillos ×${NM}` : 'Tornillo'}`, 'Destornillador Phillips'], hw: { G: NM, H: NM },
    p: [...topes(), ...tornTope()], res: ['tope', 'H'], unir: ['t1'], mov: [mover('tope', 80, [0, 0, 1], 0), mover('H', 50, [0, 0, 1], .5)], fases: { pieza: ['tope.0'], hw: mods.map((_, m) => `H.${m}.cabeza`), retener: ['H'], ocultarEnA: ['H'], ref: 'H.0', vistaB: { yaw: -10, pitch: 40 }, herramienta: { tipo: 'phillips', pos: [cm(0), YF - 18, ZB + E + 3.4] } }, vista: { yaw: -14, pitch: 42 } });
  fase({ id: 'canos1', t: 'Los caños de abajo', a: [`Enroscá un caño de 33 cm en cada uno de los ${nP} espárragos que asoman.`, 'Arriba de cada caño, enroscá un espárrago B hasta la mitad.'], tip: 'Todo a mano, hasta que haga tope. La tabla queda apretada entre la pata y el caño.', tit: 'Caño y espárrago', usa: [`${c.n.c33} · Caños de 33 cm ×${nP}`, `B · Espárragos ×${nP}`, 'A mano'], hw: { B: nP },
    p: [...todas.map((q) => cano('c1', q, ZB + E, E33)), ...todas.map((q) => esp('esp2.' + q.k, q.p, Z2))], res: ['c1', 'esp2'], unir: ['t1'], mov: [mover('c1', 220, [0, 0, 1], 0), mover('esp2', 70, [0, 0, 1], .7)] });
  fase({ id: 'tabla2', t: 'La segunda tabla', a: [`Poné ${plural ? `los otros ${6 * NM} tarugos` : 'los otros 6 tarugos'} D en la parte de arriba ${plural ? 'de los módulos' : 'del módulo'}.`, `Apoyá la otra tabla ${c.n.base}, ahora con los agujeros chicos hacia abajo.`], tip: 'Bajala de a poco entre dos: primero los espárragos, después los tarugos. Empujá hasta que haga tope.', tit: 'Agujeros chicos, hacia abajo', usa: [`${c.n.base} · Tabla con más agujeros`, `D · Tarugos ×${6 * NM}`, 'A mano'], hw: { D: 6 * NM },
    p: [...tarugos('tar2', Z2), tabla('t2', 0, W, Z2, todas.map((q) => q.p))], res: ['tar2', 't2'], unir: ['c1', 'lateral', 'fondo', 'esp2'], mov: [mover('tar2', 50, [0, 0, 1], 0), mover('t2', 240, [0, 0, 1], .5)], vista: { yaw: -24, pitch: 22 } });

  const Zt = Z2 + E; let zTop;
  const tapaFinal = (z, extra = {}) => { const ids = todas.map((q) => 'A.top' + q.k);
    fase({ id: 'tapa', t: 'La tabla de arriba', a: [`Apoyá la tabla ${c.n.tapa} haciendo coincidir cada agujero con un caño.`], b: ['Poné un tornillo Allen A en cada agujero.', 'Ajustalos de a poco, alternando las puntas, hasta que quede firme.'], tip: 'Ajustá sin forzar: la melamina se puede marcar.', tit: 'Cada agujero, sobre su caño', titB: `${nP} tornillos, uno por caño`, usa: [`${c.n.tapa} · Tabla de arriba`, `A · Tornillos Allen ×${nP}`, 'Llave Allen'], hw: { A: nP },
      p: [tabla('tapa', 0, W, z, todas.map((q) => q.p)), ...todas.flatMap((q) => allenArriba('A.top' + q.k, q.p, z + E))], res: ['tapa', ...ids], unir: [extra.unir || 'c9'], mov: [mover('tapa', 160, [0, 0, 1], 0), mover(ids, 60, [0, 0, 1], .6)],
      fases: { pieza: ['tapa'], hw: idsAllen(ids), retener: [ids.join('+')], ocultarEnA: ids, ref: 'A.top' + refAd, vistaB: { yaw: -24, pitch: 50 }, herramienta: { tipo: 'allen', pos: [...todas.find((q) => q.k === refAd).p, z + E + 3] } }, vista: { yaw: -24, pitch: 24 } });
    zTop = z + E; };

  if (tipo === 'biblioteca') {
    const nivel = (n, z, conEsp) => [...todas.map((q) => cano('c' + n, q, z, E33)), ...(conEsp ? todas.map((q) => esp(`esp${n}.` + q.k, q.p, z + E33)) : []), ...(conEsp ? [tabla('t' + n, 0, W, z + E33, todas.map((q) => q.p))] : [])];
    const alto = E33 + E;
    fase({ id: 'nivel3', t: 'El primer estante', a: [`Enroscá ${nP} caños de 33 cm en los espárragos.`, 'Arriba de cada uno, otro espárrago B.', `Apoyá una tabla ${c.n.tapa}.`], tip: 'Desde acá se repite siempre igual: caños, espárragos, tabla.', tit: 'Caños, espárragos y tabla', usa: [`${c.n.c33} · Caños de 33 cm ×${nP}`, `B · Espárragos ×${nP}`, `${c.n.tapa} · Tabla`, 'A mano'], hw: { B: nP },
      p: nivel(3, Zt, true), res: ['c3', 'esp3', 't3'], unir: ['t2'], mov: [mover('c3', 200, [0, 0, 1], 0), mover('esp3', 70, [0, 0, 1], .5), mover('t3', 160, [0, 0, 1], .9)] });
    fase({ id: 'nivel45', t: 'Dos estantes más', a: ['Repetí dos veces lo mismo: caños, espárragos y tabla.'], tip: 'Antes de seguir subiendo, fijate que cada caño haya hecho tope.', tit: 'Lo mismo, dos veces más', usa: [`${c.n.c33} · Caños de 33 cm ×${2 * nP}`, `B · Espárragos ×${2 * nP}`, `${c.n.tapa} · Tablas ×2`, 'A mano'], hw: { B: 2 * nP },
      p: [...nivel(4, Zt + alto, true), ...nivel(5, Zt + 2 * alto, true)], res: ['c4', 'esp4', 't4', 'c5', 'esp5', 't5'], unir: ['t3'], mov: [mover('c4', 200, [0, 0, 1], 0), mover(['esp4', 't4'], 180, [0, 0, 1], .5), mover('c5', 260, [0, 0, 1], 1.1), mover(['esp5', 't5'], 260, [0, 0, 1], 1.6)] });
    fase({ id: 'canos9', t: 'Los últimos caños', a: [`Enroscá los ${nP} caños que quedan. Estos no llevan espárrago arriba.`], tip: 'Con esta altura conviene hacerlo entre dos: uno sostiene y el otro enrosca.', tit: 'Sin espárrago arriba', usa: [`${c.n.c33} · Caños de 33 cm ×${nP}`, 'A mano'], p: todas.map((q) => cano('c9', q, Zt + 3 * alto, E33)), res: ['c9'], unir: ['t5'], mov: [mover('c9', 200, [0, 0, 1], 0)] });
    tapaFinal(Zt + 3 * alto + E33);
  } else if (tipo === 'rack') {
    fase({ id: 'canos9', t: 'Los caños cortos', a: [`Enroscá los ${nP} caños de 15 cm en los espárragos que asoman.`], tip: 'Estos no llevan espárrago arriba: ahí va el tornillo.', tit: 'Uno en cada espárrago', usa: [`${c.n.c15} · Caños de 15 cm ×${nP}`, 'A mano'], p: todas.map((q) => cano('c9', q, Zt, E15)), res: ['c9'], unir: ['t2'], mov: [mover('c9', 160, [0, 0, 1], 0)] });
    tapaFinal(Zt + E15);
  } else {
    const Zm = Zt + E15, ZmT = Zm + E;                         // tabla que apoya la tele: abajo y arriba
    const S = tipo === 'S' ? c.S : null, ZH = Zt + 3 * E33 + 2 * E;   // tabla larga de arriba de la tele
    const ZU = tipo === 'S' ? ZH : ZmT + 3 * E33 + 2 * E, ZUt = ZU + E, tvxy = [X(c.uTv), 0];
    c.zTv = ZmT; c.hTv = ZU - ZmT;
    const medio = pts(c.medio), finales = tipo === 'S' ? pts([S.fuera]) : [];
    if (tipo === 'S') {
      const e = pts([S.ext]), cc = pts([S.comp]), quince = pts(cols.map((_, i) => i).filter((i) => i !== S.ext));
      fase({ id: 'sobre2', t: 'Los caños sobre la segunda tabla', a: [`En la punta ${c.lado}, enroscá 2 caños de 33 cm, uno atrás del otro.`, 'En los otros 6 espárragos, enroscá caños de 15 cm.', 'Poné un espárrago B arriba de los 2 largos y de los 4 cortos de los costados.'], tip: `Los 2 caños cortos del medio van sin espárrago: ahí va un tornillo.`, tit: `Los 2 largos, a la ${S.ext ? 'derecha' : 'izquierda'}`, usa: [`${c.n.c33} · Caños de 33 cm ×2`, `${c.n.c15} · Caños de 15 cm ×6`, 'B · Espárragos ×6', 'A mano'], hw: { B: 6 },
        p: [...e.map((q) => cano('c3', q, Zt, E33)), ...quince.map((q) => cano('c3', q, Zt, E15)), ...e.map((q) => esp('esp3.' + q.k, q.p, Zt + E33, 6)), ...[...cc, ...finales].map((q) => esp('esp3.' + q.k, q.p, Zm, 6))], res: ['c3', 'esp3'], unir: ['t2'], mov: [mover('c3', 200, [0, 0, 1], 0), mover('esp3', 70, [0, 0, 1], .7)] });
    } else {
      const ex = pts([0, cols.length - 1]);
      fase({ id: 'sobre2', t: 'Los caños cortos', a: [`Enroscá los ${nP} caños de 15 cm en los espárragos que asoman.`, 'Arriba de los 4 de las puntas, poné un espárrago B.'], tip: 'Los 4 del medio van sin espárrago: ahí va un tornillo.', tit: 'Espárrago solo en las puntas', usa: [`${c.n.c15} · Caños de 15 cm ×${nP}`, 'B · Espárragos ×4', 'A mano'], hw: { B: 4 },
        p: [...todas.map((q) => cano('c3', q, Zt, E15)), ...ex.map((q) => esp('esp3.' + q.k, q.p, Zm, 6))], res: ['c3', 'esp3'], unir: ['t2'], mov: [mover('c3', 160, [0, 0, 1], 0), mover('esp3', 70, [0, 0, 1], .7)] });
    }
    const u0 = tipo === 'S' ? S.u0 : 0, u1 = tipo === 'S' ? S.u1 : W, inn = tipo === 'S' ? [] : [1, 0].flatMap((a) => [[c.inn, a], [W - c.inn, a]]).map(([u, a]) => ({ k: `${u < W / 2 ? 'i' : 'd'}${a ? 'f' : 't'}`, p: [X(u), a ? YC : -YC], u }));
    const colsMesa = tipo === 'S' ? [S.comp, ...c.medio, S.fuera] : nombres, idsM = medio.map((q) => 'A.med' + q.k), r0 = medio[0];
    fase({ id: 'mesa', t: 'La tabla donde va la tele', a: [`Apoyá la tabla ${c.n.mesa} sobre los caños de 15 cm.`], b: [`En los ${medio.length} caños del medio, poné un tornillo Allen A y ajustalo con la llave.`], tip: tipo === 'S' ? 'El agujero del centro queda libre: es para el caño de la tele.' : 'Los agujeros que quedan libres son para el caño de la tele y los caños de los costados.', tit: tipo === 'S' ? 'La de 7 agujeros' : 'Una de las 2 de 13 agujeros', titB: 'Tornillo solo en los caños del medio', usa: [`${c.n.mesa} · Tabla de ${tipo === 'S' ? '7' : '13'} agujeros`, `A · Tornillos Allen ×${medio.length}`, 'Llave Allen'], hw: { A: medio.length },
      p: [tabla('mesa', u0, u1, Zm, [...pts(colsMesa).map((q) => q.p), ...inn.map((q) => q.p), tvxy]), ...medio.flatMap((q) => allenArriba('A.med' + q.k, q.p, ZmT))].map((x) => (x.id === 'mesa' ? { ...x, agujerosHasta: 5 } : x)), res: ['mesa', ...idsM], unir: ['c3', 'esp3'], mov: [mover('mesa', 150, [0, 0, 1], 0), mover(idsM, 60, [0, 0, 1], .6)],
      fases: { pieza: ['mesa'], hw: idsAllen(idsM), retener: [idsM.join('+')], ocultarEnA: idsM, ref: idsM[0], vistaB: { yaw: -24, pitch: 48 }, herramienta: { tipo: 'allen', pos: [...r0.p, ZmT + 3] } }, vista: { yaw: -24, pitch: 24 } });
    fase({ id: 'placa', aparte: 2, t: 'El soporte de la tele', a: ['Acostá el caño de la tele con la chapa soldada hacia arriba.', 'Apoyá la placa haciendo coincidir los agujeros.', 'Pasá 4 bulones J desde el lado de la placa. Del otro lado van la arandela y la tuerca.', 'Ajustá con la llave fija.'], tip: 'La placa se puede fijar 4 cm más arriba o más abajo, según dónde quieras la tele.', tit: 'Bulón de un lado, arandela y tuerca del otro', usa: [`${c.n.tv} · Caño de la tele`, `${c.n.placa} · Placa`, 'J · Bulones con arandela y tuerca ×4', 'Llave fija'], hw: { J: 4 } });
    fase({ id: 'ext', aparte: 3, t: 'Los extensores', a: ['Medí la distancia entre los agujeros de atrás de tu tele.', 'Si no llegan a la placa, sumá los 4 extensores con un bulón J, arandela y tuerca cada uno.'], tip: 'Si los agujeros de tu tele coinciden con la placa, salteá este paso.', tit: 'Solo si tu tele es más grande que la placa', usa: [`${c.n.ext} · Extensores ×4`, 'J · Bulones con arandela y tuerca ×4', 'Llave fija'], hw: { J: 4 } });
    const teleP = () => tele(true).map((p) => p), aTV = () => allenAbajo('A.tv', tvxy, Zm);
    if (tipo === 'S') {
      fase({ id: 'canotv', t: 'El caño de la tele y los dos largos', a: ['Pará el caño de la tele en el agujero del centro, con la placa hacia adelante.', `En la punta ${S.ext ? 'izquierda' : 'derecha'}, enroscá los 2 caños de 84 cm en sus espárragos.`], b: ['Desde abajo de la tabla, fijá el caño de la tele con un tornillo Allen A.', 'Arriba de cada caño de 84 cm, poné un espárrago B.'], tip: 'Uno sostiene el caño y el otro atornilla. No lo ajustes a fondo hasta tener la tabla de arriba puesta.', tit: 'La placa, hacia adelante', titB: 'El tornillo entra desde abajo', usa: [`${c.n.tv} · Caño de la tele`, `${c.n.c84} · Caños de 84 cm ×2`, 'A · Tornillo Allen', 'B · Espárragos ×2', 'Llave Allen'], hw: { A: 1, B: 2 },
        p: [...teleP(), ...aTV(), ...finales.map((q) => cano('c84', q, ZmT, ZU - ZmT)), ...finales.map((q) => esp('esp84.' + q.k, q.p, ZU, 4))], res: ['tv', 'c84', 'A.tv', 'esp84'], unir: ['mesa'], mov: [mover('tv', 200, [0, 0, 1], 0), mover('c84', 220, [0, 0, 1], .4), mover('A.tv', 60, [0, 0, -1], .8), mover('esp84', 70, [0, 0, 1], .9)],
        fases: { pieza: ['tv', 'c84'], hw: ['A.tv.cana', 'A.tv.cabeza'], retener: ['A.tv'], ocultarEnA: ['A.tv', 'esp84'], ref: 'A.tv', vistaB: { yaw: -24, pitch: -28 }, herramienta: { tipo: 'allen', pos: [...tvxy, Zm - 3], eje: [0, 0, -1] } }, vista: { yaw: -24, pitch: 14 } });
      const e = pts([S.ext]), cc = pts([S.comp]), cuatro = [...e, ...cc], z1 = Zt + E33, z2 = z1 + E + E33, est = (n, z) => tabla('e' + n, S.e0, S.e1, z, cuatro.map((q) => q.p));
      fase({ id: 'estantes', t: 'Los dos estantes chicos', a: [`Sobre la tabla de la tele, enroscá los 2 caños de 15 cm que quedan, con un espárrago B arriba.`, `Apoyá un estante ${c.n.chico}. Encima, 4 caños de 33 cm con sus espárragos.`, 'Repetí: el otro estante y 4 caños de 33 cm con sus espárragos.'], tip: 'Mirá que cada estante quede derecho antes de seguir.', tit: 'Estante, caños, estante, caños', usa: [`${c.n.c15} · Caños de 15 cm ×2`, `${c.n.chico} · Estantes chicos ×2`, `${c.n.c33} · Caños de 33 cm ×8`, 'B · Espárragos ×10', 'A mano'], hw: { B: 10 },
        p: [...cc.map((q) => cano('c4', q, ZmT, z1 - ZmT)), ...cc.map((q) => esp('esp4.' + q.k, q.p, z1, 1)), est(1, z1), ...cuatro.map((q) => cano('c5', q, z1 + E, E33)), ...cuatro.map((q) => esp('esp5.' + q.k, q.p, z2, 1)), est(2, z2), ...cuatro.map((q) => cano('c6', q, z2 + E, E33)), ...cuatro.map((q) => esp('esp6.' + q.k, q.p, ZU))],
        res: ['c4', 'esp4', 'e1', 'c5', 'esp5', 'e2', 'c6', 'esp6'], unir: ['mesa', 'c3'], mov: [mover(['c4', 'esp4'], 140, [0, 0, 1], 0), mover('e1', 180, [0, 0, 1], .5), mover(['c5', 'esp5'], 220, [0, 0, 1], .9), mover('e2', 260, [0, 0, 1], 1.4), mover(['c6', 'esp6'], 300, [0, 0, 1], 1.8)], vista: { yaw: S.ext ? -34 : 26, pitch: 14 } });
    } else {
      const idsI = inn.map((q) => 'A.in' + q.k), ex = pts([0, cols.length - 1]).map((q) => ({ ...q, u: cols[q.i] })), ocho = [...ex, ...inn], z1 = ZmT + E33, z2 = z1 + E + E33;
      fase({ id: 'canotv', t: 'El caño de la tele', a: ['Pará el caño de la tele en el agujero del centro, con la placa hacia adelante.'], b: ['Desde abajo de la tabla, fijalo con un tornillo Allen A.'], tip: 'Uno sostiene el caño y el otro atornilla. No lo ajustes a fondo hasta tener la tabla de arriba puesta.', tit: 'La placa, hacia adelante', titB: 'El tornillo entra desde abajo', usa: [`${c.n.tv} · Caño de la tele`, 'A · Tornillo Allen', 'Llave Allen'], hw: { A: 1 },
        p: [...teleP(), ...aTV()], res: ['tv', 'A.tv'], unir: ['mesa'], mov: [mover('tv', 200, [0, 0, 1], 0), mover('A.tv', 60, [0, 0, -1], .6)], fases: { pieza: ['tv'], hw: ['A.tv.cana', 'A.tv.cabeza'], retener: ['A.tv'], ocultarEnA: ['A.tv'], ref: 'A.tv', vistaB: { yaw: -24, pitch: -28 }, herramienta: { tipo: 'allen', pos: [...tvxy, Zm - 3], eje: [0, 0, -1] } }, vista: { yaw: -24, pitch: 14 } });
      const est = (n, z) => ['i', 'd'].map((s) => ({ ...tabla(`e${n}.${s}`, s === 'i' ? 0 : W - 230, s === 'i' ? 230 : W, z, ocho.filter((q) => (q.u < W / 2) === (s === 'i')).map((q) => q.p)) }));
      fase({ id: 'torres', t: 'Los caños de los costados', a: ['En cada costado, enroscá 2 caños de 33 cm en los espárragos de la punta.', 'Los otros 2 van hacia el centro, sobre los agujeros libres.', 'Arriba de los 8, poné un espárrago B.'], b: ['Los 4 de adentro no tienen espárrago abajo: fijalos desde abajo de la tabla con un tornillo Allen A.'], tip: 'Son 4 caños por lado: 2 adelante y 2 atrás.', tit: 'Cuatro caños en cada costado', titB: 'Desde abajo, un tornillo en cada uno de adentro', usa: [`${c.n.c33} · Caños de 33 cm ×8`, 'A · Tornillos Allen ×4', 'B · Espárragos ×8', 'Llave Allen'], hw: { A: 4, B: 8 },
        p: [...ocho.map((q) => cano('c4', q, ZmT, E33)), ...inn.flatMap((q) => allenAbajo('A.in' + q.k, q.p, Zm)), ...ocho.map((q) => esp('esp4.' + q.k, q.p, z1))], res: ['c4', 'esp4', ...idsI], unir: ['mesa'], mov: [mover('c4', 200, [0, 0, 1], 0), mover('esp4', 70, [0, 0, 1], .5), mover(idsI, 60, [0, 0, -1], .8)],
        fases: { pieza: ['c4'], hw: idsI.flatMap((i) => [i + '.cana', i + '.cabeza']), retener: [idsI.join('+')], ocultarEnA: idsI, ref: 'A.inif', vistaB: { yaw: -24, pitch: -28 }, herramienta: { tipo: 'allen', pos: [...inn.find((q) => q.k === 'if').p, Zm - 3], eje: [0, 0, -1] } }, vista: { yaw: -24, pitch: 14 } });
      fase({ id: 'estantes', t: 'Los estantes de los costados', a: [`En cada costado, apoyá un estante ${c.n.chico}. Encima, 4 caños de 33 cm con un espárrago B arriba.`, 'Repetí: otro estante y otros 4 caños de 33 cm.', 'En estos últimos, poné espárrago solo en los 2 de la punta.'], tip: 'Los caños de adentro del último tramo se atornillan desde arriba en el paso que sigue.', tit: 'Estante, caños, estante, caños', usa: [`${c.n.chico} · Estantes chicos ×4`, `${c.n.c33} · Caños de 33 cm ×16`, 'B · Espárragos ×12', 'A mano'], hw: { B: 12 },
        p: [...est(1, z1), ...ocho.map((q) => cano('c5', q, z1 + E, E33)), ...ocho.map((q) => esp('esp5.' + q.k, q.p, z2, 1)), ...est(2, z2), ...ocho.map((q) => cano('c6', q, z2 + E, E33)), ...ex.map((q) => esp('esp6.' + q.k, q.p, ZU))], res: ['e1', 'c5', 'esp5', 'e2', 'c6', 'esp6'], unir: ['c4'], mov: [mover('e1', 160, [0, 0, 1], 0), mover(['c5', 'esp5'], 200, [0, 0, 1], .5), mover('e2', 240, [0, 0, 1], 1), mover(['c6', 'esp6'], 280, [0, 0, 1], 1.5)] });
    }
    const arr = [...inn.map((q) => ({ k: 'ar' + q.k, p: q.p })), { k: 'artv', p: tvxy }], idsR = arr.map((q) => 'A.' + q.k);
    fase({ id: 'larga', t: 'La tabla larga de arriba', a: [`Entre dos, apoyá la tabla ${c.n.larga}: cada espárrago pasa por su agujero y el caño de la tele queda debajo del agujero del centro.`], b: [arr.length > 1 ? 'Desde arriba, poné un tornillo Allen A en el caño de la tele y en los 4 caños de adentro.' : 'Desde arriba, poné un tornillo Allen A en el caño de la tele.', 'Ahora sí, ajustá también el tornillo de abajo del caño de la tele.'], tip: 'Los agujeros del medio quedan libres: ahí van los próximos caños.', tit: tipo === 'S' ? 'La de 9 agujeros' : 'La otra tabla de 13 agujeros', titB: arr.length > 1 ? 'La tele y los 4 de adentro' : 'El tornillo de la tele', usa: [`${c.n.larga} · Tabla de ${tipo === 'S' ? '9' : '13'} agujeros`, arr.length > 1 ? `A · Tornillos Allen ×${arr.length}` : 'A · Tornillo Allen', 'Llave Allen'], hw: { A: arr.length },
      p: [tabla('larga', 0, W, ZU, [...todas.map((q) => q.p), ...arr.map((q) => q.p)]), ...arr.flatMap((q) => allenArriba('A.' + q.k, q.p, ZUt))], res: ['larga', ...idsR], unir: ['c6', 'esp6', 'tv', ...(tipo === 'S' ? ['esp84'] : [])], mov: [mover('larga', 200, [0, 0, 1], 0), mover(idsR, 60, [0, 0, 1], .6)],
      fases: { pieza: ['larga'], hw: idsAllen(idsR), retener: [idsR.join('+')], ocultarEnA: idsR, ref: 'A.artv', vistaB: { yaw: -24, pitch: 44 }, herramienta: { tipo: 'allen', pos: [...tvxy, ZUt + 3] } }, vista: { yaw: -24, pitch: 18 } });
    const idsB = medio.map((q) => 'A.sub' + q.k), otros = todas.filter((q) => !medio.some((m) => m.k === q.k));
    fase({ id: 'canos9', t: 'Los últimos caños', a: [`Enroscá un caño de 33 cm en cada uno de los ${otros.length} espárragos que asoman.`, `Pará los otros ${medio.length} sobre los agujeros del medio.`], b: [`Esos ${medio.length} se fijan desde abajo de la tabla, con un tornillo Allen A cada uno.`], tip: 'Uno sostiene el caño arriba y el otro atornilla desde abajo.', tit: 'Ninguno lleva espárrago arriba', titB: 'Los del medio, desde abajo', usa: [`${c.n.c33} · Caños de 33 cm ×${nP}`, `A · Tornillos Allen ×${medio.length}`, 'Llave Allen'], hw: { A: medio.length },
      p: [...todas.map((q) => cano('c9', q, ZUt, E33)), ...medio.flatMap((q) => allenAbajo('A.sub' + q.k, q.p, ZU))], res: ['c9', ...idsB], unir: ['larga'], mov: [mover('c9', 200, [0, 0, 1], 0), mover(idsB, 60, [0, 0, -1], .6)],
      fases: { pieza: ['c9'], hw: idsB.flatMap((i) => [i + '.cana', i + '.cabeza']), retener: [idsB.join('+')], ocultarEnA: idsB, ref: idsB[0], vistaB: { yaw: -24, pitch: -28 }, herramienta: { tipo: 'allen', pos: [...medio[0].p, ZU - 3], eje: [0, 0, -1] } }, vista: { yaw: -24, pitch: 16 } });
    tapaFinal(ZUt + E33);
  }
  fase({ id: 'puertas', t: 'Las puertas', a: ['Presentá cada puerta abierta delante de su lateral, con la manija arriba y hacia el centro.', 'Encastrá cada bisagra en su base hasta que trabe.'], tip: 'Hay una puerta izquierda y una derecha: las dos manijas quedan juntas en el centro.', tit: 'Cada bisagra, en su base', usa: [`${c.n.puerta} · Puertas ×${2 * NM}`, 'A mano'],
    p: puertasAbiertas(), res: ['puerta'], unir: ['base', 'lateral'], mov: [mover('puerta', 170, [0, 1, 0], 0)], zoom: .75, vista: { yaw: -30, pitch: 26 } });
  fase({ id: 'cerrar', t: 'Regulá las puertas', a: ['Cerrá las puertas y mirá que queden derechas y a la misma altura.', 'Si una roza o queda torcida, abrila y girá de a poco los tornillos de la bisagra con el destornillador.'], tip: 'Media vuelta alcanza: probá, cerrá y volvé a mirar.', tit: 'Derechas y sin rozar', usa: ['Destornillador Phillips'], p: puertas(), res: ['puerta'], unir: ['lateral'], mov: [mover('puerta', 60, [0, 1, 0], 0)], zoom: .8, vista: { yaw: -18, pitch: 12 } });
  fase({ id: 'revisar', t: tipo === 'biblioteca' ? 'Revisá que esté firme' : tipo === 'rack' ? 'Revisá que esté firme' : 'Revisá y colgá la tele', a: ['Repasá todos los tornillos Allen con la llave.', ...(c.uTv ? ['Con todo firme, colgá la tele en la placa entre dos.'] : ['Movelo apenas con la mano: si algo se mueve, ajustalo un poco más.'])], tip: c.uTv ? 'Los tornillos que van a la tele no vienen con el mueble: usá los de tu tele o los que indique su manual.' : tipo === 'biblioteca' ? 'Lo más pesado, en los estantes de abajo.' : 'Fijate que el pie de tu tele entre en los 30 cm de fondo.', tit: 'Que no se mueva nada', usa: ['Llave Allen'], p: [], res: c.uTv ? ['tv', 'A'] : ['A'], unir: [], mov: [], sinFantasma: true, vista: { yaw: -32, pitch: 14 } });

  const NA = F.length, paso = P_(NA, V), num = (n) => F.findIndex((f) => f.id === n);
  const hasta = (k, detalle = true) => F.slice(0, k + 1).flatMap((f, i) => (f.p || []).filter((p) => (!p.vida || k - i < p.vida) && (!p.hasta || k <= num(p.hasta)))
    .map(({ vida, hasta: h, agujerosHasta, ...p }) => (p.huecos && k - i >= (agujerosHasta || 2) ? { ...p, huecos: undefined } : p)));
  const mueble = hasta(NA - 1);

  const modSuelto = () => { const o = []; [1, -1].forEach((s, i) => { const x = s * 330, k = i ? 'd' : 'i';
    o.push(caja(`pta.${k}`, x - 141.5, x + 141.5, -10, 316, 0, E, 'madera'), caja(`ptl.${k}`, x - 125.5, x + 125.5, -380, -50, 0, E, 'madera'));
    HZ.forEach((h, j) => { const xc = x + s * 119, y = -10 + h, yl = -380 + h, xb = x + s * 88;
      o.push(cil(`E.${k}${j}.taza`, [xc, y, E], 2, 17.5, 'zinc', { seg: 28 }), caja(`E.${k}${j}.ala`, xc - 6, xc + 6, y - 26, y + 26, E + 2, 1.5, 'zinc'), caja(`E.${k}${j}.brazo`, Math.min(xc, xc + s * 52), Math.max(xc, xc + s * 52), y - 6, y + 6, E + 3.5, 9, 'zinc'));
      [-20, 20].forEach((d, q) => o.push(...phillips(`F.${k}${j}${q}`, [xc, y + d, E + 3.5], [0, 0, 1], 4)));
      o.push(caja(`L.${k}${j}.placa`, xb - 23, xb + 23, yl - 8, yl + 8, E, 9, 'zinc'), caja(`L.${k}${j}.ala`, xb - 8, xb + 8, yl - 26, yl + 26, E, 2.5, 'zinc'));
      [-20, 20].forEach((d, q) => o.push(...phillips(`F.L${k}${j}${q}`, [xb, yl + d, E + 2.5], [0, 0, 1], 4))); }); });
    return [manta(1080, 800), ...o, { id: 'rotulo.p', tipo: 'texto', txt: 'PUERTAS', pos: [0, 355, .3], alto: 24 }, { id: 'rotulo.l', tipo: 'texto', txt: 'LATERALES', pos: [0, -215, .3], alto: 24 }]; };
  const escPaso = F.map((f, i) => {
    let piezas = f.aparte === 1 ? modSuelto() : f.aparte === 2 ? [manta(1000, 620), ...teleAcostada(0)] : f.aparte === 3 ? [manta(1000, 620), ...teleAcostada(1)] : [manta(W + 260, 760), ...hasta(i)];
    const ex = { usa: f.usa, hw: f.hw || {}, titular: f.tit, resaltar: f.res, unir: f.unir, mueven: f.mov, vista: f.vista || V, subs: { a: f.a, b: f.b || [], tip: f.tip || '' }, sinFantasma: f.sinFantasma, zoom: f.zoom };
    if (f.fases) ex.fases = { ...f.fases, titularB: f.titB };
    if (f.aparte === 1) { const hwF = piezas.filter((p) => /^F\./.test(p.id)).map((p) => p.id);
      Object.assign(ex, { resaltar: ['E', 'L', 'F'], unir: ['pta', 'ptl'], mueven: [mover('E', 90, [0, 0, 1], 0), mover('L', 90, [0, 0, 1], .4), mover('F', 60, [0, 0, 1], .6)], vista: { yaw: -14, pitch: 52 },
        fases: { pieza: ['E'], hw: hwF, retener: ['F'], ocultarEnA: ['F', 'L'], ref: 'F.i01', vistaB: { yaw: -20, pitch: 46 }, titularB: f.titB, herramienta: { tipo: 'phillips', pos: [449, 62, E + 5.1] } } }); }
    if (f.aparte === 2) Object.assign(ex, { resaltar: ['tv.placa', 'JP'], unir: ['tv.cano', 'tv.chapa'], mueven: [mover('tv.placa', 110, [0, 0, 1], 0), mover(BUL_P.map((_, q) => `JP.${q}.cabeza`), 90, [0, 0, 1], .6), mover(BUL_P.map((_, q) => `JP.${q}.tuerca`), 40, [0, 0, -1], .9)], vista: { yaw: -20, pitch: 44 }, zoom: .9 });
    if (f.aparte === 3) Object.assign(ex, { resaltar: ['tv.ext', 'JE'], unir: ['tv.placa'], mueven: [mover('tv.ext', 110, [0, 0, 1], 0), mover(BUL_E.map((_, q) => `JE.${q}.cabeza`), 90, [0, 0, 1], .6), mover(BUL_E.map((_, q) => `JE.${q}.tuerca`), 30, [0, 0, -1], .9)], vista: { yaw: -20, pitch: 48 }, zoom: .9 });
    return paso(i + 1, f.id, f.t, f.a, piezas, ex);
  });
  for (const f of F) for (const [k, n] of Object.entries(f.hw || {})) if (k === 'A' || k === 'B' || k === 'J') HW[k] = (HW[k] || 0) + n;

  const orden = (lista) => { const bl = lista.map((p) => { if (p.w) return { p, w: p.w, h: p.d || 299 }; const r = p.r || R, pf = Math.min(7, Math.ceil(p.n / (p.n > 7 ? 2 : 1))); return { p, w: p.l, h: pf * (2 * r + 6), pf, r }; });
    const probar = (A) => { const filas = [[]]; let u = 0; bl.forEach((q) => { if (u && u + q.w > A) { filas.push([]); u = 0; } filas.at(-1).push(q); u += q.w + 70; }); const an = Math.max(...filas.map((f) => f.reduce((t, q) => t + q.w + 70, -70))), al = filas.reduce((t, f) => t + Math.max(...f.map((q) => q.h)) + 110, 0); return { filas, an, al, e: Math.max(an / 1.7, al) }; };
    const m = [...Array(24)].map((_, i) => probar(Math.max(...bl.map((q) => q.w)) + i * 160)).sort((x, y) => x.e - y.e)[0], o = []; let y = m.al / 2;
    m.filas.forEach((f) => { const H = Math.max(...f.map((q) => q.h)); let x = m.an / 2; f.forEach(({ p, w, h, pf, r }) => { const cx = x - w / 2, y1 = y - 95;
      for (let i = 0; i < p.n; i++) o.push(p.w ? { ...caja(`pz.${p.k}.${i}`, -w / 2, w / 2, -h / 2, h / 2, 0, p.metal ? 3 : E, p.metal ? 'placa' : 'madera'), pos: [cx, y1 - h / 2, i * ((p.metal ? 3 : E) + .5)] } : cil(`pz.${p.k}.${i}`, [x - w, y1 - r - (i % pf) * (2 * r + 6), r + Math.floor(i / pf) * 2 * r], w, r, 'chapa', { eje: [1, 0, 0], seg: 16 }));
      o.push({ id: 'rotulo.' + p.k, tipo: 'texto', txt: `${p.k} · ${p.t}`, pos: [cx, y1 + 42, .3], alto: 24 }); x -= w + 70; }); y -= H + 110; });
    return [manta(m.an + 140, m.al + 60), ...o]; };
  const escOrden = (idE, titulo, lista, a, tip) => ({ id: idE, grupo: 'Antes de empezar', titulo, titular: 'Revisá que estén todas', subs: { a, b: [], tip }, usa: lista.map((p) => `${p.k} · ${p.t.charAt(0) + p.t.slice(1).toLowerCase()}`),
    elegir: lista.map((p) => ({ m: ['pz.' + p.k], t: p.d2 })), cuenta: { fijo: `${lista.reduce((t, p) => t + p.n, 0)} piezas · ${lista.length} tipos` }, encuadrarTodo: true, vista: { yaw: -4, pitch: 66 }, piezas: orden(lista), resaltar: ['pz.' + lista[0].k], mueven: [mover('pz.' + lista[0].k, 60)] });
  const tablas = c.piezas.filter((p) => p.w && !p.metal), canosL = c.piezas.filter((p) => p.l || p.metal);

  const nPz = c.piezas.reduce((a, p) => a + p.n, 0), H = zTop;
  const inv = [['A', 'Tornillos Allen'], ['B', 'Espárragos'], ['C', 'Regatones'], ['D', 'Tarugos de madera'], ['E', 'Bisagras con su base'], ['F', 'Tornillos cortos'], ['G', 'Chapitas tope'], ['H', 'Tornillos de los topes'], ['J', 'Bulones con arandela y tuerca']].filter(([k]) => HW[k]).map(([k, t]) => ({ id: k, n: HW[k], label: `${k} · ${t}` }));
  const nHw = inv.reduce((a, i) => a + i.n, 0);
  const bis = (cx, y) => [cil('h.E.taza', [cx - 14, y - 20, 0], 9, 17.5, 'zinc', { seg: 28 }), caja('h.E.ala', cx - 20, cx - 8, y - 46, y + 6, 9, 1.5, 'zinc'), caja('h.E.brazo', cx - 14, cx + 32, y - 26, y - 14, 10.5, 8, 'zinc')];
  const tope = (cx, y) => [caja('h.G.base', cx - 9, cx + 9, y - 30, y, 0, 1.8, 'zinc'), caja('h.G.lengua', cx - 9, cx + 9, y - 2, y, 0, 14, 'zinc')];
  const bulon = (cx, y) => [cil('h.J.cana', [cx + 24, y - 10, 0], 16, 3.5, 'zinc', { seg: 14 }), cil('h.J.cabeza', [cx + 24, y - 10, 16], 4, 8, 'zinc', { seg: 24 }), cil('h.J.arandela', [cx, y - 10, 0], 1.6, 9, 'zinc', { seg: 24 }), cil('h.J.luz', [cx, y - 10, 1.7], .2, 4, 'oscuro', { seg: 16, sinContorno: true, sinAristas: true }), cil('h.J.tuerca', [cx - 24, y - 10, 0], 6, 8, 'zinc', { seg: 6 })];
  const tray = inv.map(({ id: k, n }) => ({ letra: k, n, ...({ A: { tipo: 'allen' }, B: { tipo: 'esparrago' }, C: { tipo: 'regaton' }, D: { tipo: 'tarugo' }, E: { piezas: bis }, F: { tipo: 'tornillo' }, G: { piezas: tope }, H: { tipo: 'fresado' }, J: { piezas: bulon } })[k], ...(n > 6 && !'EGJ'.includes(k) ? { muestra: 6 } : { conCantidad: 1 }) }));
  const tv = !!c.uTv;
  const escHerr = (idE, titulo, li, llaves, txt, tip) => { const n = li.reduce((t, i) => t + i.n, 0); return { id: idE, grupo: 'Antes de empezar', titulo, titular: 'Contá antes de armar', subs: { a: [llaves ? 'Separá los herrajes por tipo.' : 'Son los de las bisagras, los topes y los tarugos de los módulos.', txt], b: [], tip }, usa: llaves ? ['Llave Allen incluida', ...(tv ? ['Llave fija incluida'] : [])] : ['Destornillador Phillips (no viene)'],
    check: [...li.map((i) => [i.n, i.label]), ...(llaves ? [[1, 'Llave Allen'], ...(tv ? [[1, 'Llave fija']] : [])] : [])], cuenta: { fijo: `${n} herrajes${llaves ? (tv ? ' · 2 llaves' : ' · 1 llave') : ''}` }, encuadrarTodo: true, vista: { yaw: -6, pitch: 58 },
    piezas: herrajes(tray.filter((g) => li.some((i) => i.id === g.letra)), llaves, llaves && tv ? { fija: 'LLAVE FIJA', rotuloLlave: 'ALLEN' } : {}), resaltar: llaves ? ['llave'] : ['h.E'], mueven: [mover(llaves ? 'llave' : 'h.E', 70)] }; };
  return {
    id, codigo, version: 1, pasosManual: NA,
    marca: marca(c.tienda, ['#C8995B', '#1d1d1b', '#ffffff', '#e9e4d6']),
    materiales: MATS('#232323', { madera: { color: '#C99A5E' }, placa: { color: '#5a5d60' } }), inventario: inv,
    textos: textos({ nombre: c.nombre, codigo, cabecera: c.cabecera, sust: c.sust, art: c.art, ladoCuerpo: c.lado2, datos: [['layers', `${nPz} piezas`, `+ ${nHw} herrajes`], ['steps', `${NA} pasos`, 'llaves incluidas'], ['box', c.medidas, 'cm · ancho, fondo y alto']],
      momTitulo: `Tu ${c.sust},<br><em>de abajo hacia arriba</em>`, momCuerpo: `Primero ${plural ? 'los módulos' : 'el módulo'} con puertas y después los niveles de arriba. Tené a mano un destornillador Phillips: la llave Allen viene en la caja.`,
      tips: [['space', 'Hacé lugar', `Armalo cerca de donde va a quedar: mide ${c.medidas} cm`], ['kids', 'Mejor entre dos', 'Para apoyar las tablas largas y sostener los caños'], ['time', 'Separá los caños por largo', 'Así no los buscás en cada paso'], ['music', 'Y poné música', 'La que te acompañe mientras armás']], finCuerpo: c.fin, finTip: 'Guardá la llave: cada tanto, repasá los tornillos. ¡Mandanos una foto cuando lo tengas armado!' }),
    cotas: { w: Math.round(W / 10), d: 30, h: Math.round(H / 10), unidad: 'cm', llenar: c.llenar || .72, caja: [-W / 2, W / 2, -D / 2, D / 2, 0, H], lineas: [[[W / 2, D / 2, 0], [-W / 2, D / 2, 0], [0, 90, 0], c.ancho], [[-W / 2, D / 2, 0], [-W / 2, -D / 2, 0], [-90, 0, 0], 30], [[W / 2, D / 2, 0], [W / 2, D / 2, H], [100, 0, 0], c.alto]] },
    escenas: [
      { id: 'portada', grupo: 'Portada', vista: { yaw: -22, pitch: 11 }, piezas: mueble, mueven: [] },
      escOrden('orden', 'Ordená las tablas', tablas, ['Sacá todo de las cajas y agrupá las tablas iguales.', 'El número es el que vas a ver en cada paso.'], c.tipOrden),
      escOrden('orden2', tv ? 'Ordená los caños y el soporte' : 'Ordená los caños', canosL, ['Agrupá los caños por largo.'], tv ? 'El caño de la tele es el más grueso: no lo confundas con los otros.' : 'Medí uno de cada grupo si tenés dudas: así no los mezclás.'),
      escHerr('herrajes', 'Contá los herrajes', inv.filter((i) => 'ABCJ'.includes(i.id)), true, 'Tocá cada grupo a medida que lo contás.', tv ? 'Los bulones y la llave fija vienen con el soporte de la tele.' : ''),
      escHerr('herrajes2', 'Contá los herrajes de las puertas', inv.filter((i) => 'DEFGH'.includes(i.id)), false, 'Para esta parte necesitás un destornillador Phillips, que no viene en la caja.', plural ? `Vienen repartidos en los ${NM} módulos: juntalos antes de empezar.` : ''),
      ...escPaso,
      { id: 'fin', grupo: 'Listo', vista: { yaw: -22, pitch: 11 }, piezas: mueble, mueven: [] },
    ],
  };
}

export const modulo = (k, nm) => [
  { k: k, t: nm > 1 ? `FONDOS ×${nm}` : 'FONDO', w: 570, d: 330, n: nm, d2: nm > 1 ? `Los ${nm} fondos de los módulos, de 57 × 33 cm.` : 'El fondo del módulo, de 57 × 33 cm.' },
  { k: k + 1, t: `LATERALES ×${2 * nm}`, w: 251, d: 330, n: 2 * nm, d2: `Los ${2 * nm} laterales, de 25 × 33 cm.` },
  { k: k + 2, t: `PUERTAS ×${2 * nm}`, w: 283, d: 326, n: 2 * nm, d2: `Las ${2 * nm} puertas, con la manija puesta.` },
];
