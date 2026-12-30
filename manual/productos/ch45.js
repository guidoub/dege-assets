import { manta, mover, herrajes, textos, marca, MATS, cil, caja, perfil } from './_estimado.js?v=a878e7cd8f';
import { rigido, prefijo, punto, Rx, Rz } from './_rigido.js?v=a878e7cd8f';

const T = 2, PANEL = 260, PATA = 306, AN = 34.7 * Math.PI / 180, SA = Math.sin(AN), CA = Math.cos(AN);
const ZD = T + PATA * CA, ALTO = ZD + PANEL;       // doblez a 253,6 · alto 513,6
const IDENT = Rz(0);
const agu = (x, y) => ({ x, y, w: 6, d: 6, r: 3 });
const TAPA = (() => { const p = [[-200, 0], [200, 0]], n = 24; for (let i = 0; i <= n; i++) { const a = Math.PI / 2 * i / n; p.push([80 + 120 * Math.cos(a), 80 + 120 * Math.sin(a)]); } for (let i = 0; i <= n; i++) { const a = Math.PI / 2 + Math.PI / 2 * i / n; p.push([-80 + 120 * Math.cos(a), 80 + 120 * Math.sin(a)]); } return p; })();
const xr = (u) => 178.5 - 25 * u / PATA;
const PATAC = (() => { const p = [[-178.5, 0], [178.5, 0]], n = 12, L = PATA, R = 60, Q = (a, b, c) => { for (let i = 0; i <= n; i++) { const t = i / n, m = 1 - t; p.push([m * m * a[0] + 2 * m * t * b[0] + t * t * c[0], m * m * a[1] + 2 * m * t * b[1] + t * t * c[1]]); } };
  Q([xr(L - R), L - R], [xr(L), L], [xr(L) - R, L]); Q([-xr(L) + R, L], [-xr(L), L], [-xr(L - R), L - R]); return p; })();
const ROT_PATA = [-(90 - 34.7), 0, 0];
const mitad = () => [
  perfil('tapa', TAPA, ALTO - T, T),
  { id: 'panel', tipo: 'perfil', puntos: [[-178.5, 0], [178.5, 0], [200, PANEL - T], [-200, PANEL - T]], pos: [0, T, ZD], z0: 0, z1: T, mat: 'chapa', rotacion: [90, 0, 0],
    huecos: [agu(-170, PANEL - 16), agu(170, PANEL - 16), agu(-160, 12), agu(160, 12)] },
  { id: 'pata', tipo: 'perfil', puntos: PATAC, pos: [0, 0, ZD], z0: 0, z1: T, mat: 'chapa', rotacion: ROT_PATA, huecos: [agu(0, 148)] },
  caja('pestana', -125, 125, PATA * SA - 2, PATA * SA + 13, 0, T),
];
const F = () => prefijo(mitad(), 'f.'), TR = () => prefijo(rigido(mitad(), Rz(180)), 't.');
const UNION = { a: [-170, ALTO - 16], b: [170, ALTO - 16], c: [-160, ZD + 12], d: [160, ZD + 12] }, U = Object.keys(UNION);
const union = () => U.flatMap((k) => { const [x, z] = UNION[k]; return [
  cil(`A.${k}.cana`, [x, T, z], 13, 2, 'zinc', { eje: [0, -1, 0], seg: 12 }), cil(`A.${k}.cabeza`, [x, T, z], 2.6, 5.5, 'negro', { eje: [0, 1, 0], seg: 20 }),
  cil(`B.${k}`, [x, -T, z], 4, 5, 'zinc', { eje: [0, -1, 0], seg: 6 })]; });
const HP = [0, 148 * SA, ZD - 148 * CA], N = [0, CA, SA];   // centro del agujero de la pata y normal hacia afuera
const punta = (id) => ({ id, tipo: 'perfil', puntos: [[-10, 132], [10, 132], [10, 156], [6, 160], [-6, 160], [-10, 156]], pos: [0, 0, ZD], z0: -2, z1: 0, mat: 'chapa', rotacion: ROT_PATA, huecos: [agu(0, 148)] });
const nervio = () => { const y = 132 * SA - 1, z = ZD - 132 * CA; return [caja('nervio.tira', -10, 10, -y, y, z - 2, 2), punta('nervio.f'), ...rigido([punta('nervio.t')], Rz(180))]; };
const tornNervio = (s) => { const base = [cil(`A.n${s}.cana`, [HP[0], HP[1] + N[1] * T, HP[2] + N[2] * T], 13, 2, 'zinc', { eje: N.map((n) => -n), seg: 12 }), cil(`A.n${s}.cabeza`, [HP[0], HP[1] + N[1] * T, HP[2] + N[2] * T], 2.6, 5.5, 'negro', { eje: N, seg: 20 }),
  cil(`B.n${s}`, [HP[0], HP[1] - N[1] * 2, HP[2] - N[2] * 2], 4, 5, 'zinc', { eje: N.map((n) => -n), seg: 6 })]; return s === 'f' ? base : rigido(base, Rz(180)); };
const juntas = () => [...F(), ...TR(), ...union()];
const mesa = () => [...juntas(), ...nervio(), ...tornNervio('f'), ...tornNervio('t')];
const abajo = (ps) => rigido(ps, Rx(180), [0, 0, ALTO]);    // boca abajo: las tapas apoyan en la manta
const cabezaN = punto([HP[0], HP[1] + N[1] * 4.6, HP[2] + N[2] * 4.6], Rx(180), [0, 0, ALTO]), ejeN = punto(N, Rx(180));

const DX = 330, DZ = 600 - ALTO, LADOS = [['i', DX], ['d', -DX]];
const col = (ps, x) => rigido(ps, IDENT, [x, 0, DZ]);
const colgadas = () => LADOS.flatMap(([l, x]) => prefijo(col(mitad(), x), `m.${l}.`));
const pared = () => ({ id: 'pared', tipo: 'perfil', puntos: [[-640, 0], [640, 0], [640, 860], [-640, 860]], pos: [0, 0, 0], z0: 0, z1: 14, mat: 'pared', rotacion: [90, 0, 0] });
const PTS = LADOS.flatMap(([l, x]) => [-1, 1].map((s) => [`${l}${s < 0 ? 0 : 1}`, x + s * 170, ALTO - 16 + DZ]));
const marcas = () => PTS.map(([k, x, z]) => cil('marca.' + k, [x, 0, z], .5, 5, 'lapiz', { eje: [0, 1, 0], seg: 20, sinContorno: true }));
const hoyos = () => PTS.map(([k, x, z]) => cil('hoyo.' + k, [x, 0, z], .6, 3.6, 'oscuro', { eje: [0, 1, 0], seg: 20, sinContorno: true, sinAristas: true }));
const tarugos = () => PTS.map(([k, x, z]) => cil('E.' + k, [x, .8, z], 30, 3.4, 'tarugo', { eje: [0, -1, 0] }));
const tornD = () => PTS.flatMap(([k, x, z]) => [cil(`D.${k}.cana`, [x, T, z], 32, 2, 'zinc', { eje: [0, -1, 0], seg: 12 }), cil(`D.${k}.cabeza`, [x, T, z], 3, 5.5, 'negro', { eje: [0, 1, 0], seg: 20 })]);
const IDS_D = PTS.flatMap(([k]) => [`D.${k}.cana`, `D.${k}.cabeza`]), IDS_U = U.flatMap((k) => [`A.${k}.cana`, `A.${k}.cabeza`, `B.${k}`]);

const ordenPiezas = () => [
  manta(1200, 900),
  ...prefijo(rigido(mitad(), Rx(-90), [-300, -230, 0]), 'pz.1.0.').map((p) => ({ ...p, pos: [p.pos[0], p.pos[1], p.pos[2] + PATA * SA + 14] })),
  ...prefijo(rigido(mitad(), Rx(-90), [160, -230, 0]), 'pz.1.1.').map((p) => ({ ...p, pos: [p.pos[0], p.pos[1], p.pos[2] + PATA * SA + 14] })),
  { id: 'rotulo.1', tipo: 'texto', txt: '1 · LATERALES ×2', pos: [-70, 400, .3], alto: 34 },
  ...rigido(nervio(), Rz(0), [470, 0, -100]).map((p) => ({ ...p, id: 'pz.2.' + p.id })), { id: 'rotulo.2', tipo: 'texto', txt: '2 · NERVIO', pos: [470, 160, .3], alto: 30 },
];
const G1 = 'Opción 1 · Juntas', G2 = 'Opción 2 · En la pared';
const paso = (op, num, id, titulo, a, piezas, extra = {}) => ({ num, id: `op${op}-${id}`, grupo: op === 1 ? G1 : G2, titulo: `${num}. ${titulo}`, titular: titulo, subs: { a, b: [], tip: '' }, usa: [], encabezado: `Opción ${op} · Paso ${num} de ${op === 1 ? 3 : 5}`, cuenta: { fijo: `Opción ${op} · Paso ${num} de ${op === 1 ? 3 : 5}` }, vista: { yaw: -30, pitch: 18 }, piezas, mueven: [], resaltar: [], encuadrarTodo: false, ...extra });
const PARED = { vista: { yaw: -26, pitch: 14 }, encuadrarTodo: true };

export default {
  id: 'ch45', version: 1,
  marca: marca('https://dege.com.ar/productos/mesita-de-luz-divisible/', ['#7e1f2a', '#77773F', '#ffffff', '#e9e4d6']),
  materiales: MATS('#7e1f2a', { lapiz: { color: '#ff6a3d' } }),
  inventario: [{ id: 'A', n: 6, label: 'A · Tornillos' }, { id: 'B', n: 6, label: 'B · Tuercas' }, { id: 'D', n: 4, label: 'D · Tornillos para pared' }, { id: 'E', n: 4, label: 'E · Tarugos n.º 6' }],
  textos: textos({
    nombre: 'Mesa auxiliar y de luz 2 en 1', codigo: 'CH45', cabecera: 'Mesa 2 en 1 CH45', sust: 'mesa', art: 'la',
    ladoCuerpo: 'Juntas son una mesa auxiliar; separadas, dos mesitas de luz en la pared. Elegí una opción en el índice y seguí sus pasos.',
    datos: [['layers', '3 piezas', '2 laterales y un nervio'], ['steps', '2 opciones', '3 o 5 pasos'], ['box', '40 × 40 × 51', 'cm · juntas']],
    momTitulo: 'Una mesa<br><em>o dos mesitas</em>', momCuerpo: 'Elegí cómo la vas a usar. Siempre podés desarmarla y pasar de una opción a la otra.',
    tips: [['space', 'Hacé lugar', 'Una manta o el cartón de la caja en el piso'], ['kids', 'Buscá el destornillador', 'Phillips (cruz): no viene incluido'], ['time', 'Para la pared', 'Taladro con mecha n.º 6, lápiz y nivel'], ['music', 'Y poné música', 'La que te acompañe mientras armás']],
    finCuerpo: 'Juntas, al lado del sillón. Separadas, una a cada lado de la cama.',
    finTip: 'Guardá los herrajes que no usaste: sirven para pasar a la otra opción. ¡Mandanos una foto!',
  }),
  cotas: { w: 40, d: 40, h: 51, unidad: 'cm', caja: [-200, 200, -200, 200, 0, ALTO], lineas: [
    [[200, 200, 0], [-200, 200, 0], [0, 70, 0], 40], [[-200, 200, 0], [-200, -200, 0], [-70, 0, 0], 40], [[200, -200, 0], [200, -200, ALTO], [60, 0, 0], 51],
  ] },
  escenas: [
    { id: 'portada', grupo: 'Portada', vista: { yaw: -32, pitch: 18 }, piezas: mesa(), mueven: [] },
    { id: 'orden', grupo: 'Antes de empezar', encabezado: 'Antes de empezar', titulo: 'Ordená las piezas', titular: 'Revisá que estén todas',
      subs: { a: ['Sacá todo de la caja: 2 laterales y el nervio.', 'Elegí: juntas (opción 1, 3 pasos) o en la pared (opción 2, 5 pasos).'], b: [], tip: 'En el índice de arriba podés ir directo a la opción 2.' },
      usa: ['1 · Laterales ×2', '2 · Nervio'], elegir: [{ m: ['pz.1'], t: 'Los 2 laterales, iguales: cada uno es una sola chapa plegada.' }, { m: ['pz.2'], t: 'El nervio: la tira que une las dos patas. Solo se usa en la opción 1.' }],
      cuenta: { fijo: '3 piezas' }, encuadrarTodo: true, vista: { yaw: -10, pitch: 46 }, piezas: ordenPiezas(), resaltar: ['pz.2'], mueven: [mover('pz.2', 60)] },
    { id: 'herrajes', grupo: 'Antes de empezar', encabezado: 'Antes de empezar', titulo: 'Contá los herrajes', titular: 'Contá antes de armar',
      subs: { a: ['Para armarla junta: 6 tornillos A y 6 tuercas B, con la llave C.', 'Para la pared: 4 tornillos D y 4 tarugos E.'], b: [], tip: 'La lista del manual de papel dice otras cantidades: estas son las que usan los pasos.' },
      usa: ['C · Llave hexagonal incluida', 'Destornillador Phillips'], check: [[6, 'A · Tornillos'], [6, 'B · Tuercas'], [1, 'C · Llave hexagonal'], [4, 'D · Tornillos para pared'], [4, 'E · Tarugos n.º 6']],
      cuenta: { fijo: '20 herrajes · 1 llave' }, encuadrarTodo: true, vista: { yaw: -6, pitch: 56 },
      piezas: herrajes([{ letra: 'A', n: 6, tipo: 'tornillo' }, { letra: 'B', n: 6, tipo: 'tuerca' }, { letra: 'D', n: 4, tipo: 'allen' }, { letra: 'E', n: 4, tipo: 'tarugo' }], false, { fija: 'C · LLAVE' }), resaltar: ['fija'], mueven: [mover('fija', 90)] },
    paso(1, 1, 'union', 'Uní los dos laterales', ['Apoyá los dos laterales 1 boca abajo, espalda con espalda.', 'Hacé coincidir los 4 agujeros de los paneles.'], [manta(800, 700), ...abajo(juntas())], {
      usa: ['1 · Laterales ×2', 'A · Tornillos ×4', 'B · Tuercas ×4', 'C · Llave', 'Destornillador'], hw: { A: 4, B: 4 }, titular: 'Boca abajo, espalda con espalda', resaltar: ['f', 't', ...U.map((k) => 'A.' + k), ...U.map((k) => 'B.' + k)],
      subs: { a: ['Apoyá los dos laterales 1 boca abajo, espalda con espalda.', 'Hacé coincidir los 4 agujeros de los paneles.'], b: ['Pasá un tornillo A por cada agujero y poné una tuerca B del otro lado.', 'Sostené la tuerca con la llave C y ajustá con el destornillador.'], tip: 'Poné los cuatro tornillos antes de ajustar el primero.' },
      mueven: [mover('f', 90, [0, -1, 0], 0), mover('t', 90, [0, 1, 0], 0), mover(U.map((k) => 'A.' + k), 70, [0, -1, 0], .6), mover(U.map((k) => 'B.' + k), 70, [0, 1, 0], .6)],
      fases: { pieza: ['f', 't'], hw: IDS_U, retener: [...U.map((k) => 'A.' + k), ...U.map((k) => 'B.' + k)], ocultarEnA: IDS_U, ref: 'A.d', vistaB: { yaw: 150, pitch: 18 }, titularB: 'Tornillo de un lado, tuerca del otro', herramienta: { tipo: 'phillips', pos: [160, -T - 2.6, ALTO - ZD - 12], eje: [0, -1, 0] } },
      vista: { yaw: -40, pitch: 20 } }),
    paso(1, 2, 'nervio', 'El nervio', ['Poné el nervio 2 entre las dos patas, con sus agujeros sobre los de las patas.'], [manta(800, 700), ...abajo(mesa())], {
      usa: ['2 · Nervio', 'A · Tornillos ×2', 'B · Tuercas ×2', 'C · Llave', 'Destornillador'], hw: { A: 2, B: 2 }, titular: 'Une las dos patas por adentro', resaltar: ['nervio', 'A.nf', 'A.nt', 'B.nf', 'B.nt'], unir: ['f.pata', 't.pata'],
      subs: { a: ['Poné el nervio 2 entre las dos patas, con sus agujeros sobre los de las patas.'], b: ['Fijá cada punta con un tornillo A desde afuera y una tuerca B desde adentro.', 'Ajustá con el destornillador y la llave C.'], tip: '' },
      mueven: [mover('nervio', 140, [0, 0, 1], 0), mover('A.nf', 60, ejeN, .6), mover('A.nt', 60, [0, -ejeN[1], ejeN[2]], .6), mover('B.nf', 50, ejeN.map((n) => -n), .6), mover('B.nt', 50, [0, ejeN[1], -ejeN[2]], .6)],
      fases: { pieza: ['nervio'], hw: ['f', 't'].flatMap((s) => [`A.n${s}.cana`, `A.n${s}.cabeza`, `B.n${s}`]), retener: ['A.nf', 'A.nt', 'B.nf', 'B.nt'], ocultarEnA: ['f', 't'].flatMap((s) => [`A.n${s}.cana`, `A.n${s}.cabeza`, `B.n${s}`]), ref: 'A.nt', vistaB: { yaw: -30, pitch: 24 }, titularB: 'Un tornillo en cada pata', herramienta: { tipo: 'phillips', pos: [cabezaN[0], -cabezaN[1], cabezaN[2]], eje: [0, -ejeN[1], ejeN[2]] } },
      vista: { yaw: -40, pitch: 38 } }),
    paso(1, 3, 'revisar', 'Dala vuelta y listo', ['Dá vuelta la mesa.', 'Verificá que todo esté bien ajustado.'], [manta(800, 700), ...mesa()], {
      usa: ['C · Llave', 'Destornillador'], titular: 'Lista para usar', sinFantasma: true, resaltar: ['A'], vista: { yaw: -32, pitch: 16 },
      subs: { a: ['Dá vuelta la mesa.', 'Verificá que todo esté bien ajustado.'], b: [], tip: '¿Querías la opción 1? Ya terminaste. Los pasos que siguen son para colgarlas en la pared.' } }),
    paso(2, 1, 'marcar', 'Presentá y marcá', ['Presentá cada lateral 1 en su lugar, con el panel contra la pared.', 'Marcá los puntos por las dos perforaciones de arriba.'], [pared(), ...colgadas(), ...marcas()], {
      ...PARED, usa: ['1 · Laterales ×2', 'Lápiz', 'Nivel'], titular: 'Dos puntos por mesita', resaltar: ['m', 'marca'], sinFantasma: true,
      subs: { a: ['Presentá cada lateral 1 en su lugar, con el panel contra la pared.', 'Marcá los puntos por las dos perforaciones de arriba.'], b: [], tip: 'Una referencia: la tapa a la altura del colchón. Usá un nivel.' }, mueven: [mover('m', 120, [0, 1, 0]), mover('marca', 40, [0, 1, 0], .8)] }),
    paso(2, 2, 'agujerear', 'Agujereá', ['Hacé un agujero en cada marca, con una mecha n.º 6.'], [pared(), ...hoyos()], {
      ...PARED, usa: ['Taladro', 'Mecha n.º 6'], titular: 'Mecha n.º 6', resaltar: ['hoyo'], sinFantasma: true, subs: { a: ['Hacé un agujero en cada marca, con una mecha n.º 6.'], b: [], tip: 'Antes de agujerear, fijate que no pasen caños ni cables.' } }),
    paso(2, 3, 'tarugos', 'Los tarugos', ['Meté un tarugo E en cada agujero, hasta que quede al ras de la pared.'], [pared(), ...hoyos(), ...tarugos()], {
      ...PARED, usa: ['E · Tarugos n.º 6 ×4'], hw: { E: 4 }, titular: 'Al ras de la pared', resaltar: ['E'], sinFantasma: true, mueven: [mover('E', 70, [0, 1, 0])] }),
    paso(2, 4, 'fijar', 'Fijalas a la pared', ['Apoyá cada lateral 1 haciendo coincidir sus dos perforaciones de arriba con los tarugos.'], [pared(), ...tarugos(), ...colgadas(), ...tornD()], {
      ...PARED, usa: ['1 · Laterales ×2', 'D · Tornillos ×4', 'Destornillador Phillips'], hw: { D: 4 }, titular: 'Solo las perforaciones de arriba', resaltar: ['m', 'D'], sinFantasma: true,
      subs: { a: ['Apoyá cada lateral 1 haciendo coincidir sus dos perforaciones de arriba con los tarugos.'], b: ['Poné un tornillo D en cada perforación y ajustalo con el destornillador.'], tip: 'Son 2 tornillos por mesita.' },
      mueven: [mover('m', 120, [0, 1, 0]), mover('D', 70, [0, 1, 0], .6)],
      fases: { pieza: ['m'], hw: IDS_D, retener: ['D'], ocultarEnA: IDS_D, ref: 'D.i0', vistaB: { yaw: -26, pitch: -8 }, titularB: 'Dos tornillos por mesita', herramienta: { tipo: 'phillips', pos: [DX - 170, T + 3, ALTO - 16 + DZ], eje: [0, 1, 0] } } }),
    paso(2, 5, 'revisar', 'Revisá que estén firmes', ['Verificá que los tornillos estén bien ajustados.'], [pared(), ...colgadas(), ...tornD()], { ...PARED, usa: ['Destornillador Phillips'], titular: 'Que no se mueva nada', resaltar: ['D'], sinFantasma: true, vista: { yaw: -30, pitch: 10 } }),
    { id: 'fin', grupo: 'Listo', vista: { yaw: -32, pitch: 18 }, piezas: mesa(), mueven: [] },
  ],
};
