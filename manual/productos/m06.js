import { manta, mover, herrajes, paso as P_, textos, marca, MATS, cil, caja, regaton, esparrago, allen, idsAllen, REG } from './_estimado.js?v=5d7dc0b4e4';

const W = 667.7, D = 299, E = 15, H = 1670, R_CANO = 14.5;
const P = { fi: [315, 125], fd: [-315, 125], ti: [315, -125], td: [-315, -125] }, K = Object.keys(P), ATRAS = ['ti', 'td'], ADEL = ['fi', 'fd'];
const Z1 = REG + 60, Z2 = Z1 + E + 151, Z3 = Z2 + E + 151, ZJ = Z3 + E + 673, ZTOP = ZJ + 2.5 + 536;   // ganchos a ≈109 cm
const tabla = (id, z) => ({ ...caja(id, -W / 2, W / 2, -D / 2, D / 2, z, E, 'madera'), huecos: K.map((k) => ({ x: P[k][0], y: P[k][1], w: 8.5, d: 8.5, r: 4.25 })) });
const reg = () => K.map((k) => regaton('reg.' + k, P[k]));
const pies = () => K.map((k) => cil('pie.' + k, [...P[k], REG], Z1 - REG, R_CANO));
const esp = (pre, ks, z) => ks.map((k) => esparrago(`${pre}.${k}`, P[k], z));
const canos = (pre, ks, z0, z1) => ks.map((k) => cil(`${pre}.${k}`, [...P[k], z0], z1 - z0, R_CANO));
const gancho = (k) => {
  const [x, y] = P[k], s = Math.sign(x), xt = x + s * 60;
  return [
    caja(`gancho.${k}.base`, Math.min(x, xt), Math.max(x, xt), y - 9, y + 9, ZJ, 2.5),
    caja(`gancho.${k}.punta`, Math.min(xt, xt + s * 3), Math.max(xt, xt + s * 3), y - 8, y + 8, ZJ, 24),
  ];
};
const TY = -125 + R_CANO, ZT0 = H - 80;
const tablaArriba = () => [
  { id: 'percha.tabla', tipo: 'perfil', puntos: [[-W / 2, 0], [W / 2, 0], [W / 2, 80], [-W / 2, 80]], pos: [0, TY + E, ZT0], z0: 0, z1: E, mat: 'madera', rotacion: [90, 0, 0] },
];
const XP = [220, 0, -220];
const perillas = () => XP.map((x, i) => cil('perilla.' + i, [x, TY + E, ZT0 + 40], 60, R_CANO, 'negro', { eje: [0, 1, 0] }));
const tornPerillas = () => XP.flatMap((x, i) => [cil(`A.p${i}.cana`, [x, TY, ZT0 + 40], 30, 3, 'zinc', { eje: [0, 1, 0], seg: 14 }), cil(`A.p${i}.cabeza`, [x, TY, ZT0 + 40], 3, 7, 'negro', { eje: [0, -1, 0], seg: 24 })]);
const chapasL = () => ATRAS.flatMap((k) => { const x = P[k][0]; return [
  caja(`ele.${k}.alta`, x - 14, x + 14, TY - 2.5, TY, ZTOP, 34, 'zinc'), { ...caja(`ele.${k}.apoyo`, x - 14, x + 14, TY - 30, TY, ZTOP, 2.5, 'zinc'), huecos: [{ x, y: P[k][1], w: 7, d: 7, r: 3.5 }] }]; });
const tornL = () => ATRAS.flatMap((k) => [-7, 7].flatMap((dx, j) => [cil(`E.${k}${j}.cana`, [P[k][0] + dx, TY - 2.5, ZTOP + 22], 13, 1.8, 'zinc', { eje: [0, 1, 0], seg: 12 }), cil(`E.${k}${j}.cabeza`, [P[k][0] + dx, TY - 2.5, ZTOP + 22], 2, 4, 'zinc', { eje: [0, -1, 0], seg: 16 })]));
const tornCol = () => ATRAS.flatMap((k) => allen('A.c' + k, P[k], ZTOP + 2.5));
const IDS_P = XP.flatMap((_, i) => [`A.p${i}.cana`, `A.p${i}.cabeza`]), IDS_E = ATRAS.flatMap((k) => [0, 1].flatMap((j) => [`E.${k}${j}.cana`, `E.${k}${j}.cabeza`]));
const cabezal = () => [...tablaArriba(), ...perillas(), ...tornPerillas(), ...chapasL(), ...tornL()];

const s1 = () => [...reg(), ...pies(), ...esp('esp1', K, Z1)];
const s2 = () => [...s1(), tabla('est1', Z1)];
const s3 = () => [...s2(), ...canos('c1', K, Z1 + E, Z2), ...esp('esp2', K, Z2)];
const s4 = () => [...s3(), tabla('est2', Z2)];
const s5 = () => [...s4(), ...canos('c2', K, Z2 + E, Z3), ...esp('esp3', ATRAS, Z3)];
const s6 = () => [...s5(), tabla('est3', Z3), ...ADEL.flatMap((k) => allen('A.' + k, P[k], Z3 + E))];
const s7 = () => [...s6(), ...canos('col1', ATRAS, Z3 + E, ZJ), ...esp('esp4', ATRAS, ZJ), ...ATRAS.flatMap(gancho), ...canos('col2', ATRAS, ZJ + 2.5, ZTOP)];
const perchero = () => [...s7(), ...cabezal(), ...tornCol()];
const IDS_C = idsAllen(ATRAS.map((k) => 'A.c' + k)), IDS_A = idsAllen(ADEL.map((k) => 'A.' + k));

const NA = 11, paso = P_(NA, { yaw: -26, pitch: 18 });
const acostado = (id, x, y, largo) => cil(id, [x, y, R_CANO], largo, R_CANO, 'chapa', { eje: [1, 0, 0] });
const ordenPiezas = () => [
  manta(1500, 1000),
  ...[0, 1, 2].map((i) => ({ ...caja('pz.1.' + i, -W / 2, W / 2, -D / 2, D / 2, 0, E, 'madera'), pos: [-330, 230, i * (E + .5)] })),
  { id: 'rotulo.1', tipo: 'texto', txt: '1 · ESTANTES ×3', pos: [-330, 430, .3], alto: 26 },
  { ...caja('pz.2', -W / 2, W / 2, -35, 35, 0, E, 'madera'), pos: [-330, -40, 0] },
  ...[0, 1, 2].map((i) => acostado('pz.7.' + i, 40 - i * 90, -120, 60)),
  { id: 'rotulo.2', tipo: 'texto', txt: '2 · TABLA DE ARRIBA', pos: [-420, -110, .3], alto: 22 },
  { id: 'rotulo.7', tipo: 'texto', txt: '7 · PERILLAS ×3', pos: [20, -170, .3], alto: 22 },
  ...[0, 1, 2, 3].map((i) => acostado('pz.3.' + i, 200, 380 - i * 40, Z1 - REG)),
  ...[0, 1, 2, 3].map((i) => acostado('pz.4.' + i, 200, 200 - i * 40, Z2 - Z1 - E)),
  ...[0, 1, 2, 3].map((i) => acostado('pz.5.' + i, 200, 30 - i * 40, Z3 - Z2 - E)),
  ...[0, 1, 2, 3].map((i) => acostado('pz.6.' + i, -650, -200 - i * 45, i < 2 ? ZJ - Z3 - E : ZTOP - ZJ)),
  { id: 'rotulo.3', tipo: 'texto', txt: '3 · CAÑOS CORTOS', pos: [320, 440, .3], alto: 20 },
  { id: 'rotulo.6', tipo: 'texto', txt: '6 · CAÑOS LARGOS ×4', pos: [-350, -400, .3], alto: 22 },
];

export default {
  id: 'm06', version: 1, pasosManual: NA,
  marca: marca('https://dege.com.ar/productos/perchero-industrial-m06/', ['#C8995B', '#1d1d1b', '#ffffff', '#e9e4d6']),
  materiales: MATS('#232323', { madera: { color: '#C99A5E' } }),
  inventario: [{ id: 'C', n: 4, label: 'C · Regatones' }, { id: 'B', n: 12, label: 'B · Espárragos' }, { id: 'A', n: 7, label: 'A · Tornillos Allen' }, { id: 'D', n: 2, label: 'D · Chapitas gancho' }, { id: 'F', n: 2, label: 'F · Chapitas en L' }, { id: 'E', n: 4, label: 'E · Tornillos cortos' }],
  textos: textos({
    nombre: 'Perchero industrial', codigo: 'M06', cabecera: 'Perchero industrial M06', sust: 'perchero', art: 'el',
    ladoCuerpo: 'Tres estantes para el calzado, dos columnas de caño con ganchos y una tabla con perillas arriba. Seguí los pasos y girá el modelo.',
    datos: [['layers', '23 piezas', '+ 31 herrajes'], ['steps', `${NA} pasos`, 'llave y destornillador'], ['box', '68 × 30 × 167', 'cm · ancho, fondo y alto']],
    momTitulo: 'Tu perchero,<br><em>de abajo hacia arriba</em>', momCuerpo: 'Primero los tres estantes, después las columnas y al final la tabla de arriba. La llave viene en la caja; también vas a usar un destornillador Phillips.',
    tips: [['space', 'Hacé lugar', 'Una manta o el cartón de la caja: mide 1,67 m'], ['kids', 'Separá los caños', 'Hay cuatro largos distintos: agrupalos antes de empezar'], ['time', 'Sin apuro', 'Seguí los pasos en orden'], ['music', 'Y poné música', 'La que te acompañe mientras armás']],
    finCuerpo: 'Abrigos en las perillas, mochilas en los ganchos y el calzado en los tres estantes.',
    finTip: 'Apoyalo contra la pared y repartí el peso. Cada tanto, repasá los tornillos. ¡Mandanos una foto cuando lo tengas armado!',
  }),
  cotas: { w: 68, d: 30, h: 167, unidad: 'cm', caja: [-W / 2, W / 2, -D / 2, D / 2, 0, H], lineas: [
    [[W / 2, D / 2, 0], [-W / 2, D / 2, 0], [0, 80, 0], 68],
    [[-W / 2, D / 2, 0], [-W / 2, -D / 2, 0], [-70, 0, 0], 30],
    [[W / 2, -D / 2, 0], [W / 2, -D / 2, H], [80, 0, 0], 167],
  ] },
  escenas: [
    { id: 'portada', grupo: 'Portada', vista: { yaw: -24, pitch: 12 }, piezas: perchero(), mueven: [] },
    {
      id: 'orden', grupo: 'Antes de empezar', titulo: 'Ordená las piezas', titular: 'Revisá que estén todas',
      subs: { a: ['Sacá todo de la caja: 3 estantes, la tabla de arriba, sus 3 perillas y 16 caños.', 'Agrupá los caños por largo.'], b: [], tip: 'Los caños miden 6, 15,1, 53,6 y 67,3 cm.' },
      usa: ['1 · Estantes ×3', '2 · Tabla de arriba', '3 · Patas ×4', '4 y 5 · Caños entre estantes ×8', '6 · Caños largos ×4', '7 · Perillas ×3'],
      elegir: [{ m: ['pz.1'], t: 'Los 3 estantes, iguales.' }, { m: ['pz.2'], t: 'La tabla de arriba, la más angosta.' }, { m: ['pz.7'], t: 'Las 3 perillas: van en la tabla de arriba.' }, { m: ['pz.3', 'pz.4', 'pz.5'], t: 'Los caños cortos: patas y entre estantes.' }, { m: ['pz.6'], t: 'Los 4 caños largos: 2 de 67,3 cm (van abajo) y 2 de 53,6 cm (arriba).' }],
      cuenta: { fijo: '23 piezas' }, encuadrarTodo: true, vista: { yaw: -6, pitch: 64 }, piezas: ordenPiezas(), resaltar: ['pz.2'], mueven: [mover('pz.2', 60)],
    },
    {
      id: 'herrajes', grupo: 'Antes de empezar', titulo: 'Contá los herrajes', titular: 'Contá antes de armar',
      subs: { a: ['Separá los herrajes por tipo.', 'Tocá cada grupo a medida que lo contás.'], b: [], tip: 'Las chapitas en L (F) tienen un doblez recto; las de gancho (D), la punta levantada.' },
      usa: ['Llave Allen incluida', 'Destornillador Phillips (no viene)'], check: [[12, 'B · Espárragos'], [7, 'A · Tornillos Allen'], [4, 'E · Tornillos cortos'], [2, 'F · Chapitas en L'], [2, 'D · Chapitas gancho'], [4, 'C · Regatones'], [1, 'Llave Allen']],
      cuenta: { fijo: '31 herrajes · 1 llave' }, encuadrarTodo: true, vista: { yaw: -6, pitch: 56 },
      piezas: herrajes([{ letra: 'B', n: 12, tipo: 'esparrago' }, { letra: 'A', n: 7, tipo: 'allen' }, { letra: 'E', n: 4, tipo: 'tornillo' }, { letra: 'F', n: 2, conCantidad: 1, piezas: (cx, y) => [20, -20].flatMap((d, i) => [caja(`h.F.${i}.a`, cx + d - 14, cx + d + 14, y - 30, y, 0, 2.5, 'zinc'), caja(`h.F.${i}.b`, cx + d - 14, cx + d + 14, y - 32, y - 30, 0, 34, 'zinc')]) }, { letra: 'D', n: 2, conCantidad: 1, piezas: (cx, y) => [20, -20].flatMap((d, i) => [caja(`h.D.${i}.a`, cx + d - 9, cx + d + 9, y - 56, y, 0, 2.5, 'negro'), caja(`h.D.${i}.b`, cx + d - 9, cx + d + 9, y - 58, y - 56, 0, 20, 'negro')]) }, { letra: 'C', n: 4, tipo: 'regaton' }]), resaltar: ['llave'], mueven: [mover('llave', 90)],
    },
    paso(1, 'patas', 'Las patas', ['Enroscá un regatón C en una punta de cada pata y un espárrago B en la otra.'], [manta(), ...s1()], {
      usa: ['3 · Patas ×4', 'C · Regatones ×4', 'B · Espárragos ×4'], hw: { C: 4, B: 4 }, titular: 'Regatón abajo, espárrago arriba', resaltar: ['reg', 'esp1'], unir: ['pie'],
      subs: { a: ['Enroscá un regatón C en una punta de cada pata y un espárrago B en la otra, hasta la mitad.'], b: [], tip: 'Si el regatón ya viene puesto, seguí con el espárrago.' },
      mueven: [mover('reg', 40, [0, 0, -1], 0), mover('esp1', 70, [0, 0, 1], .5)], vista: { yaw: -24, pitch: 30 },
    }),
    paso(2, 'est1', 'El primer estante', ['Apoyá un estante haciendo coincidir cada espárrago con su agujero.'], [manta(), ...s2()], {
      usa: ['1 · Estante'], titular: 'Cada espárrago, en su agujero', resaltar: ['est1'], unir: ['pie', 'esp1'], mueven: [mover('est1', 120, [0, 0, 1], 0)], vista: { yaw: -24, pitch: 26 },
    }),
    paso(3, 'c1', 'Caños y espárragos', ['Enroscá 4 caños en los espárragos.', 'Arriba de cada uno, enroscá otro espárrago.'], [manta(), ...s3()], {
      usa: ['4 · Caños ×4', 'B · Espárragos ×4'], hw: { B: 4 }, titular: 'Caño y espárrago', resaltar: ['c1', 'esp2'], unir: ['est1'],
      mueven: [mover('c1', 130, [0, 0, 1], 0), mover('esp2', 70, [0, 0, 1], .7)], vista: { yaw: -24, pitch: 22 },
    }),
    paso(4, 'est2', 'El segundo estante', ['Apoyá otro estante sobre los 4 espárragos.'], [manta(), ...s4()], {
      usa: ['1 · Estante'], titular: 'Igual que el primero', resaltar: ['est2'], unir: ['c1', 'esp2'], mueven: [mover('est2', 120, [0, 0, 1], 0)], vista: { yaw: -24, pitch: 22 },
    }),
    paso(5, 'c2', 'Caños y dos espárragos', ['Enroscá los 4 caños siguientes.', 'Solo en los 2 de atrás, enroscá un espárrago arriba.'], [manta(), ...s5()], {
      usa: ['5 · Caños ×4', 'B · Espárragos ×2'], hw: { B: 2 }, titular: 'Los espárragos, solo atrás', resaltar: ['c2', 'esp3'], unir: ['est2'],
      subs: { a: ['Enroscá los 4 caños siguientes.', 'Solo en los 2 de atrás, enroscá un espárrago arriba.'], b: [], tip: 'Los de atrás siguen hacia arriba; los de adelante terminan en el tercer estante.' },
      mueven: [mover('c2', 130, [0, 0, 1], 0), mover('esp3', 70, [0, 0, 1], .7)], vista: { yaw: -24, pitch: 22 },
    }),
    paso(6, 'est3', 'El tercer estante', ['Apoyá el último estante: los espárragos de atrás pasan por sus agujeros.'], [manta(), ...s6()], {
      usa: ['1 · Estante', 'A · Tornillos Allen ×2', 'Llave'], hw: { A: 2 }, titular: 'Adelante, un tornillo en cada caño', resaltar: ['est3', 'A'], unir: ['c2', 'esp3'],
      subs: { a: ['Apoyá el último estante: los espárragos de atrás pasan por sus agujeros.'], b: ['En los dos agujeros de adelante, poné un tornillo Allen A.', 'Ajustalos con la llave.'], tip: '' },
      mueven: [mover('est3', 120, [0, 0, 1], 0), mover('A', 60, [0, 0, 1], .6)],
      fases: { pieza: ['est3'], hw: IDS_A, retener: ['A'], ocultarEnA: IDS_A, ref: 'A.fi', vistaB: { yaw: -24, pitch: 52 }, titularB: 'Un tornillo en cada caño de adelante', herramienta: { tipo: 'allen', pos: [...P.fi, Z3 + E + 3] } },
      vista: { yaw: -24, pitch: 22 },
    }),
    paso(7, 'columnas', 'Las columnas y los ganchos', [
      'Enroscá un caño de 67,3 cm en cada espárrago de atrás.',
      'Arriba, un espárrago y un gancho D con la punta hacia afuera; después, el caño de 53,6 cm.',
    ], [manta(), ...s7()], {
      usa: ['6 · Caños largos ×4', 'B · Espárragos ×2', 'D · Ganchos ×2'], hw: { B: 2, D: 2 }, titular: 'El gancho, apretado entre los dos caños', resaltar: ['col1', 'esp4', 'gancho', 'col2'], unir: ['est3'],
      subs: { a: ['Enroscá un caño de 67,3 cm en cada espárrago de atrás.', 'Arriba, un espárrago y un gancho D con la punta hacia afuera; después, el caño de 53,6 cm.'], b: [], tip: 'El gancho queda apretado entre los dos caños: antes de ajustar, giralo hacia donde lo quieras.' },
      mueven: [mover('col1', 200, [0, 0, 1], 0), mover('esp4', 70, [0, 0, 1], .5), mover('gancho', 80, [0, 0, 1], .8), mover('col2', 220, [0, 0, 1], 1.1)],
      vista: { yaw: -28, pitch: 12 },
    }),
    paso(8, 'perillas', 'Las perillas', ['Apoyá cada perilla en su agujero, del lado de adelante de la tabla.'], [...tablaArriba(), ...perillas(), ...tornPerillas()], {
      usa: ['2 · Tabla de arriba', '7 · Perillas ×3', 'A · Tornillos Allen ×3', 'Llave Allen'], hw: { A: 3 }, titular: 'Las 3 perillas, del mismo lado', resaltar: ['perilla', 'A'], unir: ['percha'], sinFantasma: true, encuadrarTodo: true,
      subs: { a: ['Apoyá cada perilla en su agujero, del lado de adelante de la tabla.'], b: ['Desde atrás, poné un tornillo Allen A en cada una.', 'Ajustalos con la llave.'], tip: 'Hacelo en la mesa, antes de subir la tabla: después queda contra la pared.' },
      mueven: [mover('perilla', 90, [0, 1, 0], 0), mover('A', 50, [0, -1, 0], .6)],
      fases: { pieza: ['perilla'], hw: IDS_P, retener: ['A'], ocultarEnA: IDS_P, ref: 'A.p1', vistaB: { yaw: 160, pitch: 20 }, titularB: 'Desde atrás, uno por perilla', herramienta: { tipo: 'allen', pos: [XP[1], TY - 3, ZT0 + 40], eje: [0, -1, 0] } },
      vista: { yaw: -26, pitch: 18 },
    }),
    paso(9, 'eles', 'Las chapitas en L', ['Del lado de atrás de la tabla, apoyá una chapita F en cada punta.'], [...tablaArriba(), ...perillas(), ...tornPerillas(), ...chapasL(), ...tornL()], {
      usa: ['F · Chapitas en L ×2', 'E · Tornillos cortos ×4', 'Destornillador Phillips'], hw: { F: 2, E: 4 }, titular: 'El doblez, hacia atrás', resaltar: ['ele', 'E'], unir: ['percha'], sinFantasma: true, encuadrarTodo: true,
      subs: { a: ['Del lado de atrás de la tabla, apoyá una chapita F en cada punta.', 'Hacé coincidir sus agujeros con los de la madera.'], b: ['Fijá cada una con 2 tornillos cortos E y el destornillador Phillips.'], tip: 'El ala con un solo agujero queda hacia atrás: es la que apoya sobre la columna.' },
      mueven: [mover('ele', 80, [0, -1, 0], 0), mover('E', 50, [0, -1, 0], .6)],
      fases: { pieza: ['ele'], hw: IDS_E, retener: ['E'], ocultarEnA: IDS_E, ref: 'E.td0', vistaB: { yaw: 160, pitch: 24 }, titularB: 'Dos tornillos en cada chapita', herramienta: { tipo: 'phillips', pos: [P.td[0] - 7, TY - 4.5, ZTOP + 22], eje: [0, -1, 0] } },
      vista: { yaw: 160, pitch: 20 },
    }),
    paso(10, 'tabla', 'La tabla de arriba', ['Apoyá la tabla delante de las columnas: cada chapita en L queda sobre la punta de su caño.'], [manta(), ...perchero()], {
      usa: ['2 · Tabla armada', 'A · Tornillos Allen ×2', 'Llave Allen'], hw: { A: 2 }, titular: 'Cada chapita, sobre su columna', resaltar: ['percha', 'perilla', 'ele', 'A.cti', 'A.ctd'], unir: ['col2', 'A.p0', 'A.p1', 'A.p2', 'E'],
      subs: { a: ['Apoyá la tabla delante de las columnas: cada chapita en L queda sobre la punta de su caño.'], b: ['Desde arriba, pasá un tornillo Allen A por cada chapita y enroscalo en el caño.', 'Ajustalos con la llave.'], tip: 'Es más fácil entre dos, o con un banquito firme.' },
      mueven: [mover(['percha', 'perilla', 'ele', 'A.p0', 'A.p1', 'A.p2', 'E'], 140, [0, 0, 1], 0), mover(['A.cti', 'A.ctd'], 50, [0, 0, 1], .6)],
      fases: { pieza: ['percha'], hw: IDS_C, retener: ['A.cti+A.ctd'], ocultarEnA: IDS_C, ref: 'A.cti', vistaB: { yaw: 150, pitch: 34 }, titularB: 'Un tornillo en cada columna', herramienta: { tipo: 'allen', pos: [...P.ti, ZTOP + 5.5] } },
      vista: { yaw: -26, pitch: 14 },
    }),
    paso(11, 'revisar', 'Revisá que esté firme', ['Repasá los tornillos con la llave.', 'Si algo se mueve, ajustalo un poco más.'], [manta(), ...perchero()], {
      usa: ['Llave Allen'], titular: 'Que no se mueva nada', sinFantasma: true, resaltar: ['A.fi', 'A.fd', 'A.cti', 'A.ctd'], vista: { yaw: -34, pitch: 12 },
    }),
    { id: 'fin', grupo: 'Listo', vista: { yaw: -24, pitch: 12 }, piezas: perchero(), mueven: [] },
  ],
};
