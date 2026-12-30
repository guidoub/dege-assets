import { manta, mover, herrajes, paso as P_, textos, marca, MATS, cil, caja, volcar } from './_estimado.js?v=7c353f878d';

const W = 1598, D = 300, E = 15, H = 220, U0 = 400, U1 = 1198, R = 11, LC = 116;
const X = (u) => W / 2 - u, Y = (d) => d - D / 2;
const ZT = H - E, ZI = E + LC, ZD = ZT - LC - E;                       // tapa larga · tapa izquierda · base derecha
const DC = [24, 275], UI = 24, UD = W - 24;                            // caños
const LAT = [['i', U0], ['d', U1 - E]], DMF = [59, 240], DTA = [94, 205], UMF = [U0 + 165, U0 + 634], UTA = [U0 + 200, U0 + 599], DF = 7.5;
const DL = [75, 225];                                                  // tornillos que toman las tablas de costado
const ag = (u, d, w = 8) => ({ x: X(u), y: Y(d), w, d: w, r: w / 2 });
const tabla = (id, u0, u1, z, huecos = []) => ({ ...caja(id, X(u1), X(u0), -D / 2, D / 2, z, E, 'madera'), huecos });

const UNI = { i: DMF.map((d) => [U0 + E / 2, d]), d: DMF.map((d) => [U1 - E / 2, d]), f: UMF.map((u) => [u, DF]) };
const TAR = { i: DTA.map((d) => [U0 + E / 2, d]), d: DTA.map((d) => [U1 - E / 2, d]), f: UTA.map((u) => [u, DF]) };
const tapaL = () => tabla('tapaL', U0, W, ZT);
const baseL = () => tabla('baseL', 0, U1, 0, [...DC.map((d) => ag(UI, d)), ...Object.values(UNI).flat().map(([u, d]) => ag(u, d, 7))]);
const tapaI = () => tabla('tapaI', 0, U0, ZI);
const baseD = () => tabla('baseD', U1, W, ZD, DC.map((d) => ag(UD, d)));
const lat = (k) => { const u = k === 'i' ? U0 : U1 - E; return caja('lat.' + k, X(u + E), X(u), -D / 2, D / 2, E, ZT - E, 'madera'); };
const PARED4 = [70, 698].flatMap((du) => [40, 150].map((z) => [U0 + E + du, z]));   // agujeros del fondo para colgarlo
const fondo = () => ({ id: 'fondo', tipo: 'perfil', puntos: [[X(U1 - E), E], [X(U0 + E), E], [X(U0 + E), ZT], [X(U1 - E), ZT]], pos: [0, -D / 2 + E, 0], z0: 0, z1: E, mat: 'madera', rotacion: [90, 0, 0], huecos: PARED4.map(([u, z]) => ({ x: X(u), y: z + E, w: 7, d: 7, r: 3.5 })) });
const canosI = () => DC.map((d, i) => cil('canoI.' + i, [X(UI), Y(d), E], LC, R));
const canosD = () => DC.map((d, i) => cil('canoD.' + i, [X(UD), Y(d), ZD + E], LC, R));
const espI = () => DC.map((d, i) => cil('B.i' + i, [X(UI), Y(d), ZI - 11], 22, 4, 'zinc', { seg: 14 }));
const espD = () => DC.map((d, i) => cil('B.d' + i, [X(UD), Y(d), ZT - 11], 22, 4, 'zinc', { seg: 14 }));
const tarugos = () => Object.entries(TAR).flatMap(([k, l]) => l.map(([u, d], i) => cil(`C.${k}${i}`, [X(u), Y(d), ZT - 18], 28, 4, 'tarugo', { seg: 14 })));
const pernos = () => Object.entries(UNI).flatMap(([k, l]) => l.flatMap(([u, d], i) => [cil(`E.${k}${i}.cana`, [X(u), Y(d), ZT - 30], 40, 2.6, 'zinc', { seg: 14 }), cil(`E.${k}${i}.cuello`, [X(u), Y(d), ZT - 4], 4, 4.4, 'zinc', { seg: 16 }), cil(`E.${k}${i}.cabeza`, [X(u), Y(d), ZT - 32], 4, 4, 'zinc', { seg: 16 })]));
const tambor = (k) => UNI[k].flatMap(([u, d], i) => {
  const pos = k === 'i' ? [X(U0 + E), Y(d), ZT - 30] : k === 'd' ? [X(U1 - E), Y(d), ZT - 30] : [X(u), -D / 2 + E, ZT - 30], eje = k === 'i' ? [-1, 0, 0] : k === 'd' ? [1, 0, 0] : [0, 1, 0], id = `F.${k}${i}`;
  const cruz = (a, b, n) => { const r = (v, w) => [v / 2, w / 2]; const [p, q] = r(a, b); return k === 'f' ? { ...caja(`${id}.cruz${n}`, pos[0] - p, pos[0] + p, pos[1] + .8, pos[1] + 1.1, pos[2] - q, b, 'oscuro'), sinContorno: true, sinAristas: true }
    : { ...caja(`${id}.cruz${n}`, pos[0] + eje[0] * .8 - .15, pos[0] + eje[0] * .8 + .15, pos[1] - p, pos[1] + p, pos[2] - q, b, 'oscuro'), sinContorno: true, sinAristas: true }; };
  return [cil(id + '.cuerpo', pos, .8, 7.5, 'zinc', { eje, seg: 28 }), cruz(8, 1.8, 0), cruz(1.8, 8, 1)];
});
const allenAbajo = (id, [x, y], z) => [cil(id + '.cana', [x, y, z], 26, 3, 'zinc', { seg: 14 }), cil(id + '.cabeza', [x, y, z], 3, 7, 'negro', { eje: [0, 0, -1], seg: 24 })];
const alD = () => DC.flatMap((d, i) => allenAbajo('A.d' + i, [X(UD), Y(d)], ZD));
const alI = () => DC.flatMap((d, i) => allenAbajo('A.i' + i, [X(UI), Y(d)], 0));
const largo = (id, pos, eje) => [cil(id + '.cana', pos, 45, 2.8, 'zinc', { eje: eje.map((n) => -n), seg: 14 }), cil(id + '.cabeza', pos, 1.6, 5.5, 'zinc', { eje, seg: 24 })];
const costD = () => DL.flatMap((d, i) => largo('D.d' + i, [X(U1 - E), Y(d), ZD + E / 2], [1, 0, 0]));
const costI = () => DL.flatMap((d, i) => largo('D.i' + i, [X(U0 + E), Y(d), ZI + E / 2], [-1, 0, 0]));
const enBase = () => Object.entries(UNI).flatMap(([k, l]) => l.flatMap(([u, d], i) => largo(`D.b${k}${i}`, [X(u), Y(d), 0], [0, 0, -1])));

const PU0 = U0 + E + 1, PU1 = U1 - E - 1, BIS = [PU0 + 100, PU0 + 668], MAN = [PU0 + 357, PU0 + 409];
const puerta = () => ({ id: 'puerta', tipo: 'perfil', puntos: [[X(PU1), E + 1], [X(PU0), E + 1], [X(PU0), ZT - 1], [X(PU1), ZT - 1]], pos: [0, D / 2, 0], z0: 0, z1: E, mat: 'madera', rotacion: [90, 0, 0], huecos: MAN.map((u) => ({ x: X(u), y: E + 1 + 160, w: 34, d: 34, r: 17 })) });
const YA = D / 2 + 3;   // abierta: acostada hacia adelante, con la cara de adentro hacia arriba
const abierta = () => ({ ...caja('puerta', X(PU1), X(PU0), YA, YA + 188, 0, E, 'madera'), huecos: MAN.map((u) => ({ x: X(u), y: YA + 160, w: 34, d: 34, r: 17 })) });
const bisagras = () => BIS.flatMap((u, i) => { const x = X(u), y = YA + 22; return [
  cil(`G.${i}.taza`, [x, y, E - .5], 2, 17.5, 'zinc'), caja(`G.${i}.alas`, x - 28, x + 28, y - 6, y + 8, E, 2, 'zinc'),
  caja(`G.${i}.brazo`, x - 7, x + 7, y - 78, y - 4, E + 3, 8, 'zinc'), caja(`G.${i}.placa`, x - 25, x + 25, y - 76, y - 56, E, 3, 'zinc')]; });
const tCortos = (pre, dy, z) => BIS.flatMap((u, i) => [-20, 20].map((dx, j) => cil(`H.${pre}${i}${j}`, [X(u) + dx, YA + 22 + dy, z], 1.6, 3.8, 'oscuro', { seg: 16 })));
const tPuerta = () => tCortos('p', 1, E + 2), tMueble = () => tCortos('m', -66, E + 3);
const topes = () => LAT.flatMap(([k], i) => { const s = k === 'i' ? -1 : 1, x = X(k === 'i' ? U0 + E : U1 - E); return [caja(`J.${i}.base`, Math.min(x, x + s * 2), Math.max(x, x + s * 2), D / 2 - E - 26, D / 2 - E, ZT - 34, 18, 'zinc'), caja(`J.${i}.lengua`, Math.min(x, x + s * 14), Math.max(x, x + s * 14), D / 2 - E - 2, D / 2 - E, ZT - 34, 18, 'zinc')]; });
const tTopes = () => LAT.map(([k], i) => cil('M.' + i, [X(k === 'i' ? U0 + E : U1 - E) + (k === 'i' ? -2 : 2), D / 2 - E - 15, ZT - 25], 1.6, 3.8, 'oscuro', { eje: [k === 'i' ? -1 : 1, 0, 0], seg: 16 }));

const pared = () => ({ id: 'pared', tipo: 'perfil', puntos: [[-950, -230], [950, -230], [950, 480], [-950, 480]], pos: [0, -D / 2, 0], z0: 0, z1: 20, mat: 'pared', rotacion: [90, 0, 0] });
const enPared = PARED4.map(([u, z]) => [X(u), z + E]);
const marcas = () => enPared.flatMap(([x, z], k) => [[11, 1.5], [1.5, 11]].map(([a, b], n) => ({ id: `marca.${k}.${n}`, tipo: 'perfil', puntos: [[x - a, z - b], [x + a, z - b], [x + a, z + b], [x - a, z + b]], pos: [0, -D / 2 + .4 + n * .1, 0], z0: 0, z1: .3, mat: 'marca', rotacion: [90, 0, 0] })));
const tacos = () => enPared.flatMap(([x, z], k) => [cil(`L.${k}.cuerpo`, [x, -D / 2, z], 30, 4, 'tarugo', { eje: [0, -1, 0] }), cil(`L.${k}.ala`, [x, -D / 2, z], .5, 5.5, 'tarugo', { eje: [0, 1, 0] })]);
const tPared = () => enPared.flatMap(([x, z], k) => [cil(`K.${k}.cana`, [x, -D / 2 + E, z], 60, 2.4, 'zinc', { eje: [0, -1, 0], seg: 14 }), cil(`K.${k}.cabeza`, [x, -D / 2 + E, z], 2, 5.5, 'zinc', { eje: [0, 1, 0], seg: 20 })]);

const v = (...p) => volcar(p.flat(), H), vb = (...p) => volcar(p.flat(), H, H - ZI - E);
const herTapa = () => [espD(), tarugos(), pernos()].flat();
const n3 = () => [tapaL(), ...herTapa()], n4 = () => [...n3(), lat('i'), lat('d'), ...tambor('i'), ...tambor('d')], n5 = () => [...n4(), fondo(), ...tambor('f')];
const n6 = () => [...n5(), ...canosD()], n7 = () => [...n6(), baseD(), ...alD(), ...costD()];
const n8 = () => [tapaI(), ...espI(), ...canosI(), baseL(), ...alI()];
const cuerpo = () => [...n7(), ...n8(), ...enBase(), ...costI()];
const conPuerta = () => [...cuerpo(), abierta(), ...bisagras(), ...tPuerta(), ...tMueble()];
const cerrado = () => [...cuerpo(), puerta()];
const ALD = DC.flatMap((_, i) => [`A.d${i}.cana`, `A.d${i}.cabeza`]), ALI = DC.flatMap((_, i) => [`A.i${i}.cana`, `A.i${i}.cabeza`]);
const cab = (l) => l.flatMap((id) => [id + '.cana', id + '.cabeza']);
const DB = ['i', 'd', 'f'].flatMap((k) => [0, 1].map((i) => `D.b${k}${i}`));

const NA = 14, paso = P_(NA, { yaw: -24, pitch: 26 });
const ordenPiezas = () => {
  const t = (id, w, d, x, y) => ({ ...caja(id, -w / 2, w / 2, -d / 2, d / 2, 0, E, 'madera'), pos: [x, y, 0] });
  const rot = (n, x, y, id = n) => ({ id: 'rotulo.' + id, tipo: 'texto', txt: String(n), pos: [x, y, E + 1], alto: 60 });
  return [manta(1760, 1200, { pos: [0, 235, 0] }),
    t('pz.1', 1200, 300, -230, 620), t('pz.2', 1200, 300, -230, 290), t('pz.3', 768, 190, -440, 15), t('pz.4', 768, 188, -440, -205),
    t('pz.5', 400, 300, 640, 620), t('pz.6', 400, 300, 640, 290), t('pz.7.0', 300, 190, 190, 15), t('pz.7.1', 300, 190, 190, -205),
    ...[0, 1, 2, 3].map((i) => cil('pz.8.' + i, [660, 60 - i * 50, R], LC, R, 'chapa', { eje: [-1, 0, 0] })),
    rot(1, -230, 620), rot(2, -230, 290), rot(3, -440, 15), rot(4, -440, -205), rot(5, 640, 620), rot(6, 640, 290), rot(7, 190, -95), rot(8, 700, -15)];
};
const minif = (cx, y) => [0, 1].flatMap((i) => { const x = cx + (i ? -18 : 18); return [cil(`h.E.${i}.a`, [x, y - 40, 5], 40, 2.6, 'zinc', { eje: [0, 1, 0], seg: 14 }), cil(`h.E.${i}.b`, [x, y - 44, 5], 5, 4.6, 'zinc', { eje: [0, 1, 0], seg: 16 }), cil(`h.E.${i}.c`, [x, y - 16, 5], 4, 5, 'zinc', { eje: [0, 1, 0], seg: 16 })]; });
const tamb = (cx, y) => [0, 1].flatMap((i) => { const x = cx + (i ? -18 : 18), z = 12; return [cil(`h.F.${i}.a`, [x, y - 20, 0], z, 9, 'zinc'), ...[[10, 2], [2, 10]].map(([a, b], n) => ({ ...caja(`h.F.${i}.x${n}`, x - a / 2, x + a / 2, y - 20 - b / 2, y - 20 + b / 2, z, .3, 'oscuro'), sinContorno: true, sinAristas: true }))]; });
const bis = (cx, y) => [cil('h.G.taza', [cx, y - 2, 0], 6, 13, 'zinc'), caja('h.G.alas', cx - 21, cx + 21, y - 7, y + 3, 6, 2, 'zinc'), caja('h.G.brazo', cx - 5, cx + 5, y - 52, y - 2, 8, 5, 'zinc'), caja('h.G.placa', cx - 18, cx + 18, y - 50, y - 35, 4, 4, 'zinc')];
const tope = (cx, y) => [0, 1].flatMap((i) => { const x = cx + (i ? -18 : 18); return [caja(`h.J.${i}.a`, x - 9, x + 9, y - 30, y, 0, 2, 'zinc'), caja(`h.J.${i}.b`, x - 9, x + 9, y - 2, y, 0, 14, 'zinc')]; });
const inv = (id, n, t) => ({ id, n, label: `${id} · ${t}` });
const I1 = [inv('A', 4, 'Tornillos Allen'), inv('B', 4, 'Espárragos cortos'), inv('C', 6, 'Tarugos de madera'), inv('D', 10, 'Tornillos largos Allen'), inv('E', 6, 'Pernos de minifix'), inv('F', 6, 'Tambores de minifix')];
const I2 = [inv('G', 2, 'Bisagras'), inv('H', 8, 'Tornillos cortos (bisagras)'), inv('J', 2, 'Chapitas tope'), inv('M', 2, 'Tornillos de los topes'), inv('K', 4, 'Tornillos de 6 cm (pared)'), inv('L', 4, 'Tarugos plásticos')];
const suma = (l) => l.reduce((a, b) => a + b.n, 0);
const FLECHA = 'La flecha del tambor F tiene que apuntar al perno. Después girala media vuelta (180°) con el Phillips: ahí queda trabado.';

export default {
  id: 'm04', version: 1, pasosManual: NA,
  marca: marca('https://dege.com.ar/productos/rack-flotante-m04/', ['#C8995B', '#1d1d1b', '#ffffff', '#e9e4d6']),
  materiales: MATS('#232323', { madera: { color: '#C99A5E' } }),
  inventario: [...I1, ...I2],
  herramientas: [{ id: 'phillips', n: 1, label: 'Destornillador Phillips', incluida: false }, { id: 'taladro', n: 1, label: 'Taladro', incluida: false }],
  textos: textos({
    nombre: 'Rack flotante', codigo: 'M04', cabecera: 'Rack flotante M04', sust: 'rack', art: 'el',
    ladoCuerpo: 'Un módulo con puerta y dos estantes a los costados, colgado en la pared. Seguí los pasos y girá el modelo.',
    datos: [['layers', '12 piezas', `+ ${suma([...I1, ...I2])} herrajes`], ['steps', `${NA} pasos`, 'llave Allen incluida'], ['box', '160 × 30 × 22', 'cm · ancho, fondo y alto']],
    momTitulo: 'Tu rack,<br><em>primero en la mesa</em>', momCuerpo: 'Se arma boca abajo, se da vuelta y recién ahí se cuelga. Vas a necesitar un destornillador Phillips, un taladro, un nivel y otra persona para colgarlo.',
    tips: [['space', 'Hacé lugar', 'Una mesa grande o el piso, con una manta: mide 1,60 m'], ['kids', 'Mirá la pared', 'Que no pasen caños ni cables donde vas a agujerear'], ['time', 'Sin apuro', 'Seguí los pasos en orden'], ['music', 'Y poné música', 'La que te acompañe mientras armás']],
    finCuerpo: 'Los controles y los cables, detrás de la puerta; a los costados, libros, plantas o la consola.',
    finTip: 'Cada tanto, repasá los 4 tornillos de la pared. ¡Mandanos una foto cuando lo tengas armado!',
  }),
  cotas: { w: 160, d: 30, h: 22, unidad: 'cm', llenar: .62, caja: [-W / 2, W / 2, -D / 2, D / 2, 0, H], lineas: [
    [[W / 2, D / 2, 0], [-W / 2, D / 2, 0], [0, 60, 0], 160],
    [[-W / 2, D / 2, ZD], [-W / 2, -D / 2, ZD], [-60, 0, 0], 30],
    [[W / 2, D / 2, 0], [W / 2, D / 2, H], [70, 0, 0], 22],
  ] },
  escenas: [
    { id: 'portada', grupo: 'Portada', vista: { yaw: -22, pitch: 16 }, piezas: cerrado(), mueven: [] },
    {
      id: 'orden', grupo: 'Antes de empezar', titulo: 'Ordená las piezas', titular: 'Revisá que estén todas',
      subs: { a: ['Sacá todo de la caja y compará cada tabla con el dibujo.', 'El número es el que vas a ver en cada paso.'], b: [], tip: 'La base larga (2) y la base chica (6) tienen agujeros que las atraviesan. La tapa larga (1) y la chica (5), no.' },
      usa: ['1 · Tapa larga', '2 · Base larga', '3 · Fondo', '4 · Puerta', '5 · Tapa chica', '6 · Base chica', '7 · Laterales ×2', '8 · Caños ×4'],
      elegir: [{ m: ['pz.1'], t: 'La tapa larga: cubre el módulo y el estante de la derecha.' }, { m: ['pz.2'], t: 'La base larga: tiene agujeros pasantes.' }, { m: ['pz.3'], t: 'El fondo: tiene los 4 agujeros para la pared.' }, { m: ['pz.4'], t: 'La puerta: tiene los dos calados redondos.' }, { m: ['pz.5'], t: 'La tapa chica: va arriba del estante de la izquierda.' }, { m: ['pz.6'], t: 'La base chica: va abajo del estante de la derecha.' }, { m: ['pz.7'], t: 'Los 2 laterales del módulo.' }, { m: ['pz.8'], t: 'Los 4 caños cortos, iguales.' }],
      cuenta: { fijo: '12 piezas · 8 tipos' }, encuadrarTodo: true, vista: { yaw: -6, pitch: 66 }, piezas: ordenPiezas(), resaltar: ['pz.1'], mueven: [mover('pz.1', 60)],
    },
    {
      id: 'herrajes', grupo: 'Antes de empezar', titulo: 'Contá los herrajes', titular: 'Contá antes de armar',
      subs: { a: ['Separá los herrajes por tipo.', 'Tocá cada grupo a medida que lo contás.'], b: [], tip: 'El minifix son dos partes: el perno E se enrosca en la tapa y el tambor F lo traba.' },
      usa: ['Llave Allen incluida'], check: [...I1.map((i) => [i.n, i.label]), [1, 'Llave Allen']],
      cuenta: { fijo: `${suma(I1)} herrajes · 1 llave` }, encuadrarTodo: true, vista: { yaw: -6, pitch: 56 },
      piezas: herrajes([{ letra: 'A', n: 4, tipo: 'allen' }, { letra: 'B', n: 4, tipo: 'esparrago' }, { letra: 'C', n: 6, tipo: 'tarugo' }, { letra: 'D', n: 10, tipo: 'tornillo', largo: 42, muestra: 3 }, { letra: 'E', n: 6, piezas: minif, conCantidad: 1 }, { letra: 'F', n: 6, piezas: tamb, conCantidad: 1 }]), resaltar: ['llave'], mueven: [mover('llave', 90)],
    },
    {
      id: 'herrajes2', grupo: 'Antes de empezar', titulo: 'Contá los de la puerta y la pared', titular: 'Contá antes de armar',
      subs: { a: ['Son los de las bisagras, los topes y la pared.', 'Tocá cada grupo a medida que lo contás.'], b: [], tip: 'El destornillador y el taladro no vienen en la caja.' },
      usa: ['Destornillador Phillips (no viene)', 'Taladro (no viene)'], check: I2.map((i) => [i.n, i.label]),
      cuenta: { fijo: `${suma(I2)} herrajes` }, encuadrarTodo: true, vista: { yaw: -6, pitch: 56 },
      piezas: herrajes([{ letra: 'G', n: 2, piezas: bis, conCantidad: 1 }, { letra: 'H', n: 8, tipo: 'tornillo', largo: 12, muestra: 3 }, { letra: 'J', n: 2, piezas: tope, conCantidad: 1 }, { letra: 'M', n: 2, tipo: 'tornillo', largo: 12 }, { letra: 'K', n: 4, tipo: 'tornillo', largo: 44 }, { letra: 'L', n: 4, tipo: 'tarugo' }], false), resaltar: ['h.K'], mueven: [mover('h.K', 60)],
    },
    paso(1, 'marcar', 'Marcá la pared', [], [pared(), fondo(), ...marcas()], {
      usa: ['3 · Fondo', 'Nivel, metro y lápiz'], titular: 'El fondo te sirve de plantilla', resaltar: ['fondo', 'marca'], unir: ['pared'], encuadrarTodo: true,
      subs: { a: ['Apoyá el fondo en la pared, donde va a ir el rack, y ponelo derecho con el nivel.', 'Marcá sus 4 agujeros con un lápiz.'], b: [], tip: 'El centro de la tele suele quedar entre 1 y 1,20 m del piso: el rack va debajo. Dejá 40 cm libres a cada lado del fondo para los estantes.' },
      mueven: [mover('fondo', 140, [0, 1, 0], 0)], vista: { yaw: -18, pitch: 10 },
    }),
    paso(2, 'tacos', 'Los tarugos de la pared', [], [pared(), ...marcas(), ...tacos()], {
      usa: ['L · Tarugos plásticos ×4', 'Taladro'], hw: { L: 4 }, titular: 'Al ras de la pared', resaltar: ['L'], sinFantasma: true, encuadrarTodo: true,
      subs: { a: ['Sacá el fondo y agujereá en las 4 marcas.', 'Meté un tarugo plástico L en cada agujero, hasta que quede al ras.'], b: [], tip: 'Usá una mecha del mismo grosor que el tarugo.' },
      mueven: [mover('L', 90, [0, 1, 0], 0)], vista: { yaw: -18, pitch: 10 },
    }),
    paso(3, 'tapa', 'La tapa larga', [], [manta(1750, 700), ...v(n3())], {
      usa: ['1 · Tapa larga', 'E · Pernos ×6', 'C · Tarugos de madera ×6', 'B · Espárragos ×2', 'Destornillador Phillips'], hw: { E: 6, C: 6, B: 2 }, titular: 'Boca abajo, agujeros hacia arriba', resaltar: ['E', 'C', 'B'], unir: ['tapaL'],
      subs: { a: ['Apoyá la tapa larga con los agujeros hacia arriba.', 'En la punta con dos roscas, enroscá 2 espárragos B.', 'En los agujeros más de adentro de cada grupo, poné los tarugos C.'], b: ['En los agujeros de afuera de cada grupo, enroscá los pernos E con el Phillips.'], tip: 'Son tres grupos de 4 agujeros: uno por cada lateral y otro, atrás, para el fondo.' },
      mueven: [mover(['B', 'C'], 70, [0, 0, 1], 0), mover('E', 60, [0, 0, 1], .6)],
      fases: { pieza: ['tapaL'], hw: ['E'], retener: ['E'], ocultarEnA: ['E'], ref: 'E.d1', vistaB: { yaw: -24, pitch: 38 }, titularB: 'Un perno en cada agujero de afuera', herramienta: { tipo: 'phillips', pos: [-X(U1 - E / 2), Y(240), H - ZT + 32] } }, vista: { yaw: -20, pitch: 34 },
    }),
    paso(4, 'laterales', 'Los laterales', [], [manta(1750, 700), ...v(n4())], {
      usa: ['7 · Laterales ×2', 'F · Tambores ×4', 'Destornillador Phillips'], hw: { F: 4 }, titular: 'Los tambores, hacia adentro', resaltar: ['lat', 'F'], unir: ['tapaL'],
      subs: { a: ['Poné 2 tambores F en cada lateral, con la flecha hacia el borde que apoya en la tapa.', 'Encastrá cada lateral en sus pernos y tarugos, con los tambores hacia adentro.'], b: ['Con el Phillips, girá cada tambor media vuelta para trabarlo.'], tip: 'Como está boca abajo, el lateral derecho queda a la izquierda, y al revés.' },
      mueven: [mover(['lat', 'F'], 130, [0, 0, 1], 0)],
      fases: { pieza: ['lat'], hw: ['F.d0', 'F.d1'], retener: [], ocultarEnA: [], ref: 'F.d1', vistaB: { yaw: 38, pitch: 26 }, titularB: 'Media vuelta y queda trabado', herramienta: { tipo: 'phillips', pos: [-X(U1 - E) - 1, Y(240), H - ZT + 30], eje: [-1, 0, 0] } }, vista: { yaw: -20, pitch: 26 },
    }),
    paso(5, 'fondo', 'El fondo', [], [manta(1750, 700), ...v(n5())], {
      usa: ['3 · Fondo', 'F · Tambores ×2', 'Destornillador Phillips'], hw: { F: 2 }, titular: 'Atrás, entre los dos laterales', resaltar: ['fondo', 'F.f0', 'F.f1'], unir: ['tapaL', 'lat'],
      subs: { a: ['Poné los otros 2 tambores F en el fondo, también con la flecha hacia la tapa.', 'Bajalo entre los laterales hasta que encastre.'], b: ['Girá los 2 tambores media vuelta con el Phillips.'], tip: FLECHA },
      mueven: [mover(['fondo', 'F.f0', 'F.f1'], 160, [0, 0, 1], 0)],
      fases: { pieza: ['fondo'], hw: ['F.f0', 'F.f1'], retener: [], ocultarEnA: [], ref: 'F.f1', vistaB: { yaw: -18, pitch: 30 }, titularB: 'Media vuelta y queda trabado', herramienta: { tipo: 'phillips', pos: [-X(UMF[1]), -D / 2 + E + 1, H - ZT + 30], eje: [0, 1, 0] } }, vista: { yaw: -20, pitch: 28 },
    }),
    paso(6, 'canosD', 'Dos caños', ['Enroscá un caño en cada uno de los 2 espárragos que asoman en la punta.'], [manta(1750, 700), ...v(n6())], {
      usa: ['8 · Caños ×2', 'A mano'], titular: 'En la punta de la tapa', resaltar: ['canoD'], unir: ['tapaL', 'B'],
      subs: { a: ['Enroscá un caño en cada uno de los 2 espárragos que asoman en la punta.'], b: [], tip: 'A mano, hasta que cada caño toque la tapa.' },
      mueven: [mover('canoD', 120, [0, 0, 1], 0)],
    }),
    paso(7, 'baseD', 'La base chica', [], [manta(1750, 700), ...v(n7())], {
      usa: ['6 · Base chica', 'A · Tornillos Allen ×2', 'D · Tornillos largos ×2', 'Llave Allen'], hw: { A: 2, D: 2 }, titular: 'Sobre los caños, contra el lateral', resaltar: ['baseD', 'A', 'D'], unir: ['canoD', 'lat'],
      subs: { a: ['Apoyá la base chica sobre los 2 caños, con el otro borde contra el lateral.'], b: ['Poné un tornillo Allen A en cada caño y ajustalo con la llave.', 'Desde adentro del módulo, poné 2 tornillos largos D que atraviesen el lateral y tomen la base.'], tip: 'Dejá los 4 flojos y ajustalos al final, cuando todo esté en su lugar.' },
      mueven: [mover('baseD', 120, [0, 0, 1], 0), mover('A', 60, [0, 0, 1], .6), mover('D', 60, [-1, 0, 0], .9)],
      fases: { pieza: ['baseD'], hw: ALD, retener: ['A', 'D'], ocultarEnA: ['A', 'D'], ref: 'A.d1', vistaB: { yaw: -30, pitch: 42 }, titularB: 'Uno en cada caño, dos desde el módulo', herramienta: { tipo: 'allen', pos: [-X(UD), Y(275), H - ZD + 3] } },
    }),
    paso(8, 'estanteI', 'El otro estante', [], [manta(1500, 700), ...vb(n8())], {
      usa: ['5 · Tapa chica', '2 · Base larga', '8 · Caños ×2', 'B · Espárragos ×2', 'A · Tornillos Allen ×2', 'Llave Allen'], hw: { B: 2, A: 2 }, titular: 'Tapa chica, caños y base larga', resaltar: ['canoI', 'baseL', 'B', 'A'], unir: ['tapaI'],
      subs: { a: ['Aparte, apoyá la tapa chica con las roscas hacia arriba y enroscá 2 espárragos B y los otros 2 caños.', 'Encima apoyá la base larga, con sus agujeros de la punta sobre los caños.'], b: ['Poné un tornillo Allen A en cada caño y ajustalo con la llave.'], tip: 'La base larga queda en el aire de un lado: pedile a alguien que la sostenga.' },
      mueven: [mover(['canoI', 'B'], 90, [0, 0, 1], 0), mover('baseL', 170, [0, 0, 1], .5), mover('A', 50, [0, 0, 1], .6)],
      fases: { pieza: ['baseL'], hw: ALI, retener: ['A'], ocultarEnA: ALI, ref: 'A.i1', vistaB: { yaw: -24, pitch: 40 }, titularB: 'Uno en cada caño', herramienta: { tipo: 'allen', pos: [-X(UI), Y(275), ZI + E + 3] } },
    }),
    paso(9, 'unir', 'Uní las dos partes', [], [manta(1750, 700), ...v(cuerpo())], {
      usa: ['Las dos partes', 'D · Tornillos largos ×8', 'Llave Allen'], hw: { D: 8 }, titular: 'La base larga cierra el módulo', resaltar: ['baseL', 'tapaI', 'canoI', ...DB, 'D.i0', 'D.i1'], unir: ['lat', 'fondo'],
      subs: { a: ['Apoyá la base larga sobre los laterales y el fondo.', 'Hacé coincidir sus 6 agujeros, y la tapa chica contra el lateral.'], b: ['Poné 6 tornillos largos D en la base: 2 en cada lateral y 2 en el fondo.', 'Desde adentro del módulo, poné los otros 2 en la tapa chica.', 'Ajustá todos con la llave.'], tip: 'Antes de ajustar, fijate que los bordes queden parejos.' },
      mueven: [mover(['baseL', 'tapaI', 'canoI', 'A.i0', 'A.i1', 'B.i0', 'B.i1'], 170, [0, 0, 1], 0), mover(DB, 60, [0, 0, 1], .6), mover(['D.i0', 'D.i1'], 60, [1, 0, 0], .9)],
      fases: { pieza: ['baseL'], hw: cab(DB), retener: [DB.join('+'), 'D.i0+D.i1'], ocultarEnA: [...DB, 'D.i0', 'D.i1'], ref: 'D.bd1', vistaB: { yaw: -24, pitch: 44 }, titularB: 'Seis en la base y dos desde adentro', herramienta: { tipo: 'allen', pos: [-X(U1 - E / 2), Y(240), H + 1.6] } }, vista: { yaw: -20, pitch: 28 },
    }),
    paso(10, 'bisagras', 'Las bisagras', [], [manta(1100, 640, { pos: [0, 200, 0] }), abierta(), ...bisagras(), ...tPuerta()], {
      usa: ['4 · Puerta', 'G · Bisagras ×2', 'H · Tornillos cortos ×4', 'Destornillador Phillips'], hw: { G: 2, H: 4 }, titular: 'En los huecos redondos de la puerta', resaltar: ['G', 'H'], unir: ['puerta'],
      subs: { a: ['Apoyá la puerta con los huecos de las bisagras hacia arriba.', 'Encastrá una bisagra G en cada hueco, con el brazo hacia el borde más cercano.'], b: ['Fijá cada una con 2 tornillos cortos H y el destornillador Phillips.'], tip: 'Los dos calados redondos de la manija quedan del lado contrario.' },
      mueven: [mover('G', 80, [0, 0, 1], 0), mover('H', 50, [0, 0, 1], .6)],
      fases: { pieza: ['G'], hw: ['H'], retener: ['H'], ocultarEnA: ['H'], ref: 'G.0', vistaB: { yaw: -20, pitch: 44 }, titularB: 'Dos tornillos en cada bisagra', herramienta: { tipo: 'phillips', pos: [X(BIS[0]) - 20, YA + 23, E + 3.6] } }, vista: { yaw: -16, pitch: 42 },
    }),
    paso(11, 'puerta', 'La puerta', [], [manta(1750, 900, { pos: [0, 130, 0] }), ...conPuerta()], {
      usa: ['4 · Puerta', 'H · Tornillos cortos ×4', 'Destornillador Phillips'], hw: { H: 4 }, titular: 'Abre hacia abajo', resaltar: ['puerta', 'G', 'H'], unir: ['baseL', 'lat'],
      subs: { a: ['Entre dos, den vuelta el rack: la tapa larga queda arriba.', 'Apoyá la puerta abierta delante del módulo, con las bisagras hacia adentro.'], b: ['Hacé coincidir cada bisagra con sus agujeros en la base.', 'Fijala con 2 tornillos cortos H.'], tip: 'Con la puerta abierta, la cara linda queda hacia abajo: poné una manta para no marcarla.' },
      mueven: [mover(['puerta', 'G', 'H.p00', 'H.p01', 'H.p10', 'H.p11'], 150, [0, 1, 0], 0), mover(['H.m00', 'H.m01', 'H.m10', 'H.m11'], 40, [0, 0, 1], .6)],
      fases: { pieza: ['puerta'], hw: ['H.m00', 'H.m01', 'G.0'], retener: ['H.m00+H.m01+H.m10+H.m11'], ocultarEnA: ['H.m00', 'H.m01', 'H.m10', 'H.m11'], ref: 'G.0', vistaB: { yaw: -20, pitch: 24 }, titularB: 'Dos tornillos en la base', herramienta: { tipo: 'phillips', pos: [X(BIS[0]) - 20, YA - 44, E + 4.6] } }, vista: { yaw: -20, pitch: 22 },
    }),
    paso(12, 'topes', 'Los topes', [], [manta(1750, 900, { pos: [0, 130, 0] }), ...conPuerta(), ...topes(), ...tTopes()], {
      usa: ['J · Chapitas tope ×2', 'M · Tornillos ×2', 'Destornillador Phillips'], hw: { J: 2, M: 2 }, titular: 'Uno en cada lateral, arriba', resaltar: ['J', 'M'], unir: ['lat'],
      subs: { a: ['En la cara de adentro de cada lateral, arriba y cerca del frente, apoyá una chapita J sobre su agujero.'], b: ['Fijala con un tornillo M y el destornillador Phillips.'], tip: 'Ahí frena la puerta al cerrar: si no queda pareja con el frente, corré apenas la chapita.' },
      mueven: [mover('J', 70, [0, 1, 0], 0), mover('M', 30, [0, 1, 0], .5)],
      fases: { pieza: ['J'], hw: ['M', 'J'], retener: ['M'], ocultarEnA: ['M'], ref: 'J.0', vistaB: { yaw: -42, pitch: 8 }, titularB: 'Un tornillo en cada chapita', herramienta: { tipo: 'phillips', pos: [X(U0 + E) - 3.6, D / 2 - E - 15, ZT - 25], eje: [-1, 0, 0] } }, vista: { yaw: -30, pitch: 14 },
    }),
    paso(13, 'colgar', 'Colgalo', [], [pared(), ...tacos(), ...conPuerta(), ...topes(), ...tTopes(), ...tPared()], {
      usa: ['K · Tornillos de 6 cm ×4', 'Destornillador Phillips'], hw: { K: 4 }, titular: 'Entre dos personas', resaltar: ['K'], sinFantasma: true,
      subs: { a: ['Con la puerta abierta, levantá el rack entre dos y apoyalo en la pared.', 'Hacé coincidir los 4 agujeros del fondo con los tarugos.'], b: ['Una persona lo sostiene y la otra pone los 4 tornillos K.', 'Primero los de arriba, después los de abajo, hasta que queden firmes.'], tip: 'Antes del último ajuste, poné el nivel sobre la tapa.' },
      mueven: [mover(['tapaL', 'baseL', 'tapaI', 'baseD', 'lat', 'fondo', 'canoI', 'canoD', 'puerta', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'M'], 150, [0, 1, 0], 0), mover('K', 60, [0, 1, 0], .6)],
      fases: { pieza: ['fondo', 'tapaL', 'baseL', 'tapaI'], hw: ['K', 'fondo'], retener: ['K'], ocultarEnA: ['K'], ref: 'K.1', vistaB: { yaw: -12, pitch: 5 }, titularB: 'Un tornillo en cada agujero', herramienta: { tipo: 'phillips', pos: [enPared[1][0], -D / 2 + E + 2, enPared[1][1]], eje: [0, 1, 0] } }, vista: { yaw: -22, pitch: 14 },
    }),
    paso(14, 'revisar', 'Revisá que esté firme', ['Apoyá la mano arriba y hacé un poco de fuerza: no se tiene que mover.', 'Cerrá la puerta y mirá que quede derecha.'], [pared(), ...cerrado()], {
      usa: ['Destornillador Phillips', 'Llave Allen'], titular: 'Firme y derecho', sinFantasma: true, resaltar: ['puerta'], unir: ['pared'],
      subs: { a: ['Apoyá la mano arriba y hacé un poco de fuerza: no se tiene que mover.', 'Cerrá la puerta y mirá que quede derecha.'], b: [], tip: 'Si la puerta roza, girá de a poco los tornillos de la bisagra y volvé a probar.' }, vista: { yaw: -22, pitch: 12 },
    }),
    { id: 'fin', grupo: 'Listo', vista: { yaw: -22, pitch: 14 }, piezas: cerrado(), mueven: [] },
  ],
};
