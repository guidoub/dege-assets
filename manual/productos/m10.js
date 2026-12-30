const caja = (id, pos, w, d, h, mat = 'ocre') => ({ id, tipo: 'perfil', forma: 'redondeada', r: 0, pos, w, d, z0: 0, z1: h, mat });
const tubo = (id, pos, eje, largo, r, mat = 'ocre') => ({ id, tipo: 'cilindro', pos, eje, s0: 0, s1: largo, r, mat, seg: 20 });
const mover = (p, recorrido = 100, dir = [0, 0, 1], demora = 0) => ({ nombre: Array.isArray(p) ? p.join('+') : p, p, recorrido, dir, demora });
const trasladar = (ps, v) => ps.map(p => ({ ...p, pos: p.pos.map((n, i) => n + v[i]) }));
const acostar = (ps, signo) => ps.map(p => {
  const giro = ([x, y, z]) => [signo * z, y, -signo * x];
  const q = giro(p.pos);
  return { ...p, pos: [q[0] - signo * 600, q[1], q[2] + 450], eje: giro(p.eje || [0, 0, 1]) };
});
const tornillo = (id, pos, eje, largo, radio = 6, punta = 'allen') => {
  const af = eje.map(n => -n || 0), cara = pos.map((n, i) => n + af[i] * 3), plano = { sinContorno: true, sinAristas: true };
  return [
    tubo(id + '.cana', pos, eje, largo, 2.5, 'zinc'),
    tubo(id + '.cabeza', pos, af, 3, radio, 'zinc'),
    ...(punta === 'allen' ? [{ ...tubo(id + '.hex', cara, af, .25, 2.6, 'negro'), seg: 6, ...plano }]
      : [[radio * 1.2, 1.3], [1.3, radio * 1.2]].map(([w, d], i) => ({ ...caja(id + '.cruz.' + i, cara, w, d, .25, 'negro'), eje: af, ...plano }))),
  ];
};
const idsT = (...ids) => ids.flatMap(id => ['cana', 'cabeza', 'hex', 'cruz.0', 'cruz.1'].map(k => id + '.' + k));
const Z_MOD = 277;
const lados = [['izq', -433.5], ['der', 433.5]]; // centro de los caños: 845 de caño grande + 2 × Ø22 = 889
const estante = (cual) => [caja('estante.' + cual, [0, -9, cual === 'abajo' ? Z_MOD : Z_MOD + 125], 849, 230, 18, 'kiri')];
const paneles = () => [
  ...lados.map(([n, x]) => caja('lateral.' + n, [Math.sign(x) * 415.5, -9, Z_MOD + 18], 18, 220, 107, 'kiri')),
  caja('fondo', [0, -118, Z_MOD + 18], 600, 12, 107, 'kiri'),
];
const puntosA = [[-416, -87], [-416, 70], [416, -87], [416, 70], [-220, -118], [0, -118], [220, -118]];
const tarugos = (cual) => puntosA.map(([x, y], i) => tubo(`A.${cual}.${i}`, [x, y, cual === 'abajo' ? Z_MOD + 10 : Z_MOD + 133], [0, 0, cual === 'abajo' ? 1 : -1], 22, 4, 'tarugo'));
const modulo = () => [...estante('abajo'), ...paneles(), ...estante('arriba')];
const pie = (n, x) => [caja('pie.' + n, [x, 57, 75], 50, 475, 20), ...[-182, 296].map((y, i) => caja(`pie.${n}.tapa.${i}`, [x, y, 75], 51, 3, 20, 'negro'))];
const ruedas = (n, x) => [265, -151].flatMap((y, i) => {
  const id = `${i === 0 ? 'H' : 'G'}.${n}`;
  return [caja(id + '.placa', [x, y, 71], 44, 44, 4, 'zinc'), tubo(id + '.giro', [x, y, 51], [0, 0, 1], 20, 8, 'zinc'),
    ...[-13, 13].map((dx, j) => caja(id + '.horquilla.' + j, [x + dx, y, 27], 4, 30, 30, 'zinc')),
    tubo(id + '.rueda', [x - 10, y, 27.5], [1, 0, 0], 20, 27.5, 'rueda'),
    tubo(id + '.eje', [x - 16, y, 27.5], [1, 0, 0], 32, 5, 'zinc'),
    ...(i === 0 ? [caja(id + '.freno', [x, y + 20, 48], 24, 26, 5, 'zinc')] : [])];
});
const C = (n, x) => [265, -151].flatMap((y, i) => [-15, 15].flatMap((dx, j) => [-15, 15].flatMap((dy, k) => tornillo(`C.${n}.${i}.${j}.${k}`, [x + dx, y + dy, 71], [0, 0, 1], 14, 5.5, 'cruz'))));
const soporte = (n, x) => [
  ...[-27, 27].flatMap((y, i) => [tubo(`soporte.${n}.tubo.${i}`, [x, y, 95], [0, 0, 1], 1130, 11), tubo(`soporte.${n}.tapa.${i}`, [x, y, 1225], [0, 0, 1], 2, 10.5, 'negro')]),
  ...[Z_MOD + 23, Z_MOD + 96].map((z, i) => caja(`soporte.${n}.chapita.${i}`, [x - Math.sign(x) * 5, 0, z], 8, 40, 24)),
];
const D = (n, x) => [-27, 27].flatMap((y, i) => tornillo(`D.${n}.${i}`, [x, y, 75], [0, 0, 1], 44, 8));
const B = (n, x) => [Z_MOD + 35, Z_MOD + 108].flatMap((z, i) => tornillo(`B.${n}.${i}`, [x - Math.sign(x), 0, z], [-Math.sign(x), 0, 0], 36, 8));
const conjunto = (n, x) => [...pie(n, x), ...ruedas(n, x), ...C(n, x), ...soporte(n, x), ...D(n, x)];
const estructura = () => [...modulo(), ...lados.flatMap(([n, x]) => [...conjunto(n, x), ...B(n, x)])];
const grandes = () => [1189, 937].map((z, i) => tubo('grande.' + i, [-422.5, 27, z], [1, 0, 0], 845, 11));
const E = () => lados.flatMap(([n, x]) => [1189, 937].flatMap((z, i) => tornillo(`E.${n}.${i}`, [x + Math.sign(x) * 11, 27, z], [-Math.sign(x), 0, 0], 28, 8)));
const chico = () => [tubo('chico', [-412.5, -108, 85], [1, 0, 0], 825, 6)];
const F = () => lados.flatMap(([n, x]) => tornillo('F.' + n, [x + Math.sign(x) * 25, -108, 85], [-Math.sign(x), 0, 0], 58, 6, 'cruz'));
const soportesTV = () => [-170, 170].flatMap((x, i) => {
  const id = 'tv.soporte.' + i;
  return [...[-14, 14].map((dx, j) => caja(id + '.borde.' + j, [x + dx, 42, 912], 14, 4, 420, 'zinc')),
    ...Array.from({ length: 9 }, (_, j) => caja(id + '.puente.' + j, [x, 42, 912 + j * 50], 14, 4, 20, 'zinc')),
    ...[937, 1189].flatMap((z, j) => [caja(id + '.gancho.' + j + '.alto', [x, 30, z + 10], 4, 28, 6, 'zinc'), caja(id + '.gancho.' + j + '.retorno', [x, 16, z - 8], 4, 4, 24, 'zinc')])];
});
const tele = () => [caja('tv.pantalla', [0, 66, 800], 1000, 42, 560, 'negro'), caja('tv.frente', [0, 88, 810], 980, 2, 540, 'pantalla')];
const tornillosTV = () => [-170, 170].flatMap((x, i) => [997, 1247].flatMap((z, j) => tornillo(`tv.tornillo.${i}.${j}`, [x, 40, z], [0, 1, 0], 14, 6, 'cruz')));
const rack = () => [...estructura(), ...grandes(), ...E(), ...chico(), ...F()];
const completo = () => [...rack(), ...soportesTV(), ...tele(), ...tornillosTV()];
const cables = () => Array.from({ length: 24 }, (_, i) => {
  const a = i * Math.PI / 12, b = (i + 1) * Math.PI / 12;
  const p = [-170 + 35 * Math.cos(a), 6, 1060 + 95 * Math.sin(a)];
  const d = [35 * (Math.cos(b) - Math.cos(a)), 0, 95 * (Math.sin(b) - Math.sin(a))];
  const l = Math.hypot(...d);
  return tubo('cable.' + i, p, d.map(n => n / l), l, 3, 'negro');
});
const rotulo = (id, txt, x, y, alto = 56) => ({ id: 'rotulo.' + id, tipo: 'texto', txt, pos: [x, y, .3], alto });
const ordenPiezas = () => [
  { id: 'manta', tipo: 'manta', w: 1760, d: 1330, r: 30, mat: 'carton', pos: [0, -70, 0] },
  ...[-560, -300].map((y, i) => caja('pz.1.' + i, [390, y, 0], 849, 230, 18, 'kiri')), rotulo(1, '1 · ESTANTES ×2', 390, -125),
  ...[-290, -560].map((x, i) => caja('pz.2.' + i, [x, -610, 0], 220, 107, 18, 'kiri')), rotulo(2, '2 · LATERALES ×2', -425, -500),
  caja('pz.3', [-425, -330, 0], 600, 107, 12, 'kiri'), rotulo(3, '3 · FONDO', -425, -220),
  ...[0, 100].flatMap((y, i) => [-27, 27].map((dy, j) => tubo(`pz.4.${i}.${j}`, [815, y + dy, 11], [-1, 0, 0], 1130, 11)).concat([254, 327].map((d, j) => caja(`pz.4.${i}.ch.${j}`, [815 - d, y, 18], 24, 40, 8)))), rotulo(4, '4 · SOPORTES LATERALES ×2', 270, 200),
  ...[-10, 80].map((y, i) => caja('pz.5.' + i, [-600, y, 0], 475, 50, 20)), rotulo(5, '5 · PIES ×2', -600, 200),
  ...[300, 350].map((y, i) => tubo('pz.6.' + i, [815, y, 11], [-1, 0, 0], 845, 11)), rotulo(6, '6 · CAÑOS GRANDES ×2', 390, 430),
  tubo('pz.7', [815, 515, 6], [-1, 0, 0], 825, 6), rotulo(7, '7 · CAÑO CHICO', 390, 565),
  ...[310, 400].flatMap((y, i) => [...[-14, 14].map((dy, j) => caja(`pz.8.${i}.b.${j}`, [-500, y + dy, 0], 420, 14, 4, 'zinc')), ...Array.from({ length: 9 }, (_, j) => caja(`pz.8.${i}.p.${j}`, [-300 - j * 50, y, 0], 20, 14, 4, 'zinc')),
    ...[60, 312].map((d, j) => caja(`pz.8.${i}.g.${j}`, [-290 - d, y, 4], 6, 4, 28, 'zinc'))]), rotulo(8, '8 · SOPORTES DE TV ×2', -500, 500),
];
const parado = (id, x, y, l, radio, punta) => tornillo(id, [x, y, l], [0, 0, -1], l, radio, punta);
const echado = (id, x, y, l, radio, punta) => tornillo(id, [x, y, radio], [-1, 0, 0], l, radio, punta);
const ruedaSola = (id, tipo, x, y) => trasladar(ruedas('izq', 0).filter(p => p.id.startsWith(tipo + '.')), [x, y - (tipo === 'H' ? 265 : -151), 0]).map(p => ({ ...p, id: 'h.' + id + p.id }));
const herrajesPiezas = () => [
  { id: 'manta', tipo: 'manta', w: 640, d: 470, r: 22, mat: 'carton', lineas: 0, pos: [0, -5, 0] },
  ...Array.from({ length: 14 }, (_, i) => tubo('h.A.' + i, [285 - (i % 7) * 20, -175 + Math.floor(i / 7) * 45, 4], [0, 1, 0], 30, 4, 'tarugo')), rotulo('A', 'A', 225, -65, 32),
  ...Array.from({ length: 4 }, (_, i) => echado('h.B.' + i, 85, -175 + i * 24, 48, 8)).flat(), rotulo('B', 'B', 62, -65, 32),
  ...Array.from({ length: 16 }, (_, i) => parado('h.C.' + i, -45 - (i % 4) * 26, -178 + Math.floor(i / 4) * 26, 14, 5.5, 'cruz')).flat(), rotulo('C', 'C', -84, -65, 32),
  ...Array.from({ length: 4 }, (_, i) => echado('h.D.' + i, -215, -175 + i * 24, 44, 8)).flat(), rotulo('D', 'D', -238, -65, 32),
  ...Array.from({ length: 4 }, (_, i) => echado('h.E.' + i, 280, 30 + i * 24, 28, 8)).flat(), rotulo('E', 'E', 266, 155, 32),
  ...Array.from({ length: 2 }, (_, i) => echado('h.F.' + i, 195, 55 + i * 28, 58, 6, 'cruz')).flat(), rotulo('F', 'F', 166, 155, 32),
  ...[80, 20].flatMap((x, i) => ruedaSola(i, 'G', x, 70)), rotulo('G', 'G', 50, 155, 32),
  ...[-60, -120].flatMap((x, i) => ruedaSola(i, 'H', x, 70)), rotulo('H', 'H', -90, 155, 32),
  { ...tubo('llave.corto', [-225, 30, 3], [-1, 0, 0], 26, 3, 'zinc'), seg: 12 }, { ...tubo('llave.largo', [-225, 30, 3], [0, 1, 0], 82, 3, 'zinc'), seg: 12 }, rotulo('I', 'I', -235, 155, 32),
];
const piesDadosVuelta = () => lados.flatMap(([n, x]) => {
  const c = Math.sign(x) * 140;
  return trasladar([...pie(n, x), ...ruedas(n, x), ...C(n, x)], [-x, 0, 0]).map(p => ({ ...p, pos: [c - p.pos[0], p.pos[1], 95 - p.pos[2]], eje: (p.eje || [0, 0, 1]).map((v, i) => (i === 1 ? v : -v || 0)) }));
});
const acercar = (pieza, letra, hw, ref, tipo, pos, eje, vistaB, titularB, retener = [letra]) => ({ pieza, hw: idsT(...hw), retener, ocultarEnA: [letra], ref, vistaB, titularB, herramienta: { tipo, pos, eje } });
const NA = 14;
const paso = (n, titulo, a, piezas, resaltar, mueven, extra = {}) => ({
  num: n, id: 'paso-' + n, grupo: 'Armado', titulo: `${n}. ${titulo}`, subs: { a, b: [], tip: '' },
  usa: [], titular: titulo, cuenta: { fijo: `Paso ${n} de ${NA}` }, vista: { yaw: -30, pitch: 20 },
  piezas, resaltar, mueven, encuadrarTodo: true, ...extra,
});

export default {
  id: 'm10', version: 2, pasosManual: NA,
  marca: { nombre: 'DEGË Muebles', logo: 'assets/logo-dege.png', whatsapp: '5493413349022', tienda: 'https://dege.com.ar/', instagram: 'https://instagram.com/dege.muebles', confeti: ['#C99A30', '#DCC093', '#ffffff', '#808879'] },
  materiales: { carton: { color: '#e8d3b2' }, ocre: { color: '#C99A30' }, kiri: { color: '#DCC093' }, zinc: { color: '#c9ced3' }, negro: { color: '#28292b' }, rueda: { color: '#85898b' }, tarugo: { color: '#bb9464' }, pantalla: { color: '#536773' } },
  inventario: [['A', 14, 'Tarugos'], ['B', 4, 'Tornillos Allen de estantes'], ['C', 16, 'Tornillos de ruedas'], ['D', 4, 'Tornillos de pies'], ['E', 4, 'Tornillos de caños grandes'], ['F', 2, 'Tornillos de caño chico'], ['G', 2, 'Ruedas sin freno'], ['H', 2, 'Ruedas con freno']].map(([id, n, label]) => ({ id, n, label: `${id} · ${label}` })),
  textos: {
    titulo: 'Armá tu Rack de TV M10 · DEGË Muebles', cabecera: 'Rack de TV M10',
    ladoTitulo: 'Armá tu M10, <em>paso a paso</em>', ladoCuerpo: 'Manual interactivo del rack de TV móvil M10. Girá el modelo para ver cada unión y seguí los 14 pasos.', ladoNota: 'Abrilo desde el celu y tenelo al lado mientras armás.',
    teclaSig: 'Siguiente paso', teclaAnt: 'Paso anterior', teclaGirar: 'Arrastrá el rack para girarlo', girar: 'Arrastrá para girar el rack',
    portadaKicker: 'Manual de armado', portadaTitulo: 'Armá tu <em>Rack de TV M10</em>, paso a paso',
    datos: [['layers', '14 piezas', '+ 48 herrajes'], ['check', '14 pasos', 'llave Allen incluida'], ['space', '90 × 121 × 48', 'cm · ancho, alto y base']],
    retomarA: '¿Ya habías empezado?', retomarB: 'Seguí en el paso', momKicker: 'Antes de arrancar', momTitulo: 'Tu M10,<br><em>paso a paso</em>', momCuerpo: 'Revisá las piezas y los herrajes antes de empezar.',
    momTips: [['space', 'Protegé las piezas', 'Trabajá sobre una manta o cartón.'], ['kids', 'Sumá a alguien', 'Para fijar los laterales y colgar la TV, mejor de a dos.'], ['time', 'Prepará las herramientas', 'La llave Allen I viene en la caja. El destornillador Phillips, no.'], ['space', 'Revisá tu TV', 'Sus 4 tornillos no vienen incluidos. Consultá el manual del televisor.']],
    momCta: 'Empezar a armar', finTitulo: '¡Tu <em>Rack de TV M10</em> está armado!', finCuerpo: 'Revisá las uniones, el enganche de ambos soportes y el apoyo de las cuatro ruedas. Los cables pueden quedar ocultos detrás de la TV.', finTip: 'Guardá la llave Allen: cada tanto, repasá los ajustes.',
    waTexto: '¡Hola DEGË! Estoy armando el Rack de TV M10 y tengo una duda.', pie: 'DEGË Muebles · De Rosario a todo el país.', rvEjemplos: ['El paso a paso se entiende', 'Ya tengo mi M10 armado', 'Me sirvió girar el modelo'],
  },
  cotas: { w: 90, d: 48, h: 121, unidad: 'cm', caja: [-450, 450, -183, 297, 0, 1210] },
  escenas: [
    { id: 'portada', grupo: 'Portada', vista: { yaw: -30, pitch: 16 }, piezas: [...rack(), ...soportesTV()], mueven: [] },
    { id: 'orden', grupo: 'Antes de empezar', titulo: 'Ordená las piezas', titular: 'Revisá que estén todas',
      subs: { a: ['Sacá todo de la caja y separá las piezas por número: son 14.', 'El número es el que vas a ver en cada paso.'], b: [], tip: '¿Falta algo o llegó una pieza golpeada? Sacale una foto y escribinos antes de seguir.' },
      usa: ['1 · Estantes ×2', '2 · Laterales ×2', '3 · Fondo', '4 · Soportes laterales ×2', '5 · Pies ×2', '6 · Caños grandes ×2', '7 · Caño chico', '8 · Soportes de TV ×2'],
      elegir: [{ m: ['pz.1'], t: 'Las 2 maderas grandes, de 85 × 23 cm.' }, { m: ['pz.2'], t: 'Las 2 maderas cortas, de 22 cm: van en las puntas.' }, { m: ['pz.3'], t: 'La madera de 60 cm: cierra el estante por atrás.' },
        { m: ['pz.4'], t: 'Los más altos: dos caños unidos, con dos chapitas para atornillar.' }, { m: ['pz.5'], t: 'Los 2 caños rectangulares: abajo llevan las ruedas.' }, { m: ['pz.6'], t: 'Los 2 caños gruesos: de ahí cuelga la TV.' },
        { m: ['pz.7'], t: 'El caño finito: va abajo, atrás, entre los pies.' }, { m: ['pz.8'], t: 'Las 2 planchuelas con ranuras y ganchos: van atornilladas a la TV.' }],
      cuenta: { fijo: '14 piezas · 8 tipos' }, encuadrarTodo: true, vista: { yaw: -5, pitch: 66 }, piezas: ordenPiezas(), resaltar: ['pz.1'], mueven: [mover('pz.1', 120)] },
    { id: 'herrajes', grupo: 'Antes de empezar', titulo: 'Contá los herrajes', titular: 'Contá antes de armar',
      subs: { a: ['Abrí la bolsa sobre la manta y separá los herrajes por letra.', 'De la B a la F son tornillos: el nombre dice qué une cada uno.', 'Tocá cada grupo a medida que lo contás.'], b: [], tip: 'Los que tienen un hexágono en la cabeza (B, D y E) van con la llave Allen. Los que tienen una cruz (C y F), con el destornillador Phillips.' },
      usa: ['I · Llave Allen incluida', 'Destornillador Phillips (no incluido)'],
      check: [[14, 'A · Tarugos'], [4, 'B · De estantes'], [16, 'C · De ruedas'], [4, 'D · De los pies'], [4, 'E · Caño grande'], [2, 'F · Caño chico'], [2, 'G · Sin freno'], [2, 'H · Con freno'], [1, 'I · Llave Allen']],
      cuenta: { fijo: '48 herrajes · 1 llave' }, encuadrarTodo: true, vista: { yaw: -3, pitch: 58 }, piezas: herrajesPiezas(), resaltar: ['llave'], mueven: [mover('llave', 90)] },
    paso(1, 'Poné los tarugos', ['Colocá 7 tarugos A en cada estante 1.', 'Entran a mano, apretados: empujalos hasta que no bajen más.'], [...trasladar([...estante('abajo'), ...tarugos('abajo')], [0, -170, -Z_MOD]), ...trasladar([...estante('abajo'), ...tarugos('abajo')].map(p => ({ ...p, id: p.id.replace('abajo', 'arriba') })), [0, 170, -Z_MOD])], ['A'], [mover('A', 70)], { titular: '7 tarugos en cada estante', hw: { A: 14 }, usa: ['1 · Estantes ×2', 'A · Tarugos ×14'], vista: { yaw: -15, pitch: 55 } }),
    paso(2, 'Sumá los laterales y el fondo', ['Apoyá un estante 1 con los tarugos hacia arriba.', 'Encastrá los dos laterales 2 en las puntas y el fondo 3 atrás.', 'Cada tarugo tiene que entrar en su agujero.'], trasladar([...estante('abajo'), ...tarugos('abajo'), ...paneles()], [0, 0, -Z_MOD]), ['lateral', 'fondo'], [mover('lateral', 130), mover('fondo', 130, [0, 0, 1], .35)], { usa: ['2 · Laterales ×2', '3 · Fondo ×1'], unir: ['estante', 'A'], vista: { yaw: -30, pitch: 35 } }),
    paso(3, 'Cerrá el módulo', ['Dá vuelta el segundo estante: los tarugos miran hacia abajo.', 'Encastralo y verificá que todas las uniones queden firmes.'], trasladar([...modulo(), ...tarugos('arriba')], [0, 0, -Z_MOD]), ['estante.arriba', 'A.arriba'], [mover(['estante.arriba', 'A.arriba'], 160)], { usa: ['1 · Segundo estante'], unir: ['lateral', 'fondo'], vista: { yaw: -30, pitch: 35 } }),
    paso(4, 'Atornillá las ruedas', ['Apoyá los dos pies 5 dados vuelta. Poné una rueda H, con freno, en la punta más larga de cada pie.', 'En la otra punta va una rueda G, sin freno.'], [{ id: 'manta', tipo: 'manta', w: 560, d: 640, r: 22, mat: 'carton', pos: [0, 57, -1] }, ...piesDadosVuelta()], ['G', 'H', 'C'], [mover(['G', 'H'], 90), mover('C', 60)], {
      usa: ['5 · Pies ×2', 'H · Con freno ×2', 'G · Sin freno ×2', 'C · Tornillos ×16', 'Destornillador Phillips'], hw: { C: 16, G: 2, H: 2 }, unir: ['pie'], titular: 'Los frenos, del mismo lado', vista: { yaw: -30, pitch: 40 },
      subs: { a: ['Apoyá los dos pies 5 dados vuelta. Poné una rueda H, con freno, en la punta de adelante de cada pie.', 'En la otra punta va una rueda G, sin freno.'], b: ['Fijá cada rueda con 4 tornillos C y el destornillador. Son 16 en total.'], tip: 'Poné los 4 tornillos de cada rueda flojos y recién después ajustalos.' },
      fases: acercar(['G', 'H'], 'C', ['C.der.0'].flatMap(k => [0, 1].flatMap(a => [0, 1].map(b => `${k}.${a}.${b}`))), 'C.der.0', 'phillips', [140 - 15, 265 + 15, 27], [0, 0, 1], { yaw: -30, pitch: 48 }, '4 tornillos por rueda') }),
    paso(5, 'Uní un pie al soporte lateral', [], conjunto('der', 433.5), ['soporte.der', 'D.der'], [mover('soporte.der', 140), mover('D.der', 70, [0, 0, -1])], {
      usa: ['4 · Soporte lateral', '5 · Pie con ruedas', 'D · Tornillos ×2', 'I · Llave Allen'], hw: { D: 2 }, unir: ['pie.der'], titular: 'Dos caños, dos tornillos', vista: { yaw: -35, pitch: 10 },
      subs: { a: ['Pará el soporte lateral 4 sobre un pie 5: cada caño va sobre un agujero.'], b: ['Desde abajo del pie, poné un tornillo D en cada caño.', 'Ajustalos con la llave Allen I.'], tip: 'Si te resulta más cómodo, acostá el conjunto para llegar a los tornillos.' },
      fases: acercar(['soporte.der'], 'D', ['D.der.0', 'D.der.1'], 'D.der', 'allen', [433.5, 27, 72], [0, 0, -1], { yaw: -35, pitch: -28 }, 'Desde abajo, con la llave Allen', ['D.der']) }),
    paso(6, 'Armá el conjunto opuesto', [], lados.flatMap(([n, x]) => conjunto(n, x)), ['soporte.izq', 'D.izq', 'soporte.der.chapita'], [mover('soporte.izq', 140), mover('D.izq', 70, [0, 0, -1])], {
      usa: ['4 · Segundo soporte', '5 · Segundo pie', 'D · Tornillos ×2', 'I · Llave Allen'], hw: { D: 2 }, unir: ['pie'], titular: 'Las chapitas, enfrentadas', alerta: true, vista: { yaw: -30, pitch: 14 },
      subs: { a: ['Repetí con el otro pie 5 y el otro soporte 4.', '¡Atención! Tienen que quedar en espejo: las chapitas de los dos soportes se miran entre sí.'], b: ['Fijalo con los otros dos tornillos D, desde abajo.'], tip: 'Con los frenos de los dos pies hacia adelante, las chapitas quedan hacia adentro.' },
      fases: acercar(['soporte.izq', 'soporte.der.chapita'], 'D.izq', ['D.izq.0', 'D.izq.1'], 'D.izq', 'allen', [-433.5, 27, 72], [0, 0, -1], { yaw: -35, pitch: -28 }, 'Los mismos dos tornillos D') }),
    paso(7, 'Fijá el primer lateral', [], acostar([...modulo(), ...conjunto('der', 433.5), ...B('der', 433.5)], -1), ['soporte.der', 'B.der'], [mover(['pie.der', 'G.der', 'H.der', 'C.der', 'D.der', 'soporte.der'], 130), mover('B.der', 70)], {
      usa: ['Estante armado', 'Un conjunto con ruedas', 'B · Tornillos ×2', 'I · Llave Allen'], hw: { B: 2 }, unir: ['lateral.der'], dos: true, titular: 'El fondo, del lado corto del pie', vista: { yaw: -25, pitch: 28 },
      subs: { a: ['Pará el estante armado sobre uno de sus laterales.', 'Apoyá encima un conjunto metálico, con las chapitas hacia abajo.', 'El fondo 3 y la punta corta del pie quedan del mismo lado: atrás.'], b: ['Poné un tornillo B en cada chapita y ajustalos con la llave Allen I.'], tip: 'Pedile a alguien que sostenga el conjunto mientras atornillás.' },
      fases: acercar(['soporte.der'], 'B', ['B.der.0', 'B.der.1'], 'B.der', 'allen', [288, 0, 885.5], [0, 0, 1], { yaw: -25, pitch: 38 }, 'Un tornillo en cada chapita', ['B.der']) }),
    paso(8, 'Giralo y fijá el otro lateral', [], acostar(estructura(), 1), ['soporte.izq', 'B.izq'], [mover(['pie.izq', 'G.izq', 'H.izq', 'C.izq', 'D.izq', 'soporte.izq'], 130), mover('B.izq', 70)], {
      usa: ['El otro conjunto', 'B · Tornillos ×2', 'I · Llave Allen'], hw: { B: 2 }, unir: ['lateral.izq'], dos: true, titular: 'Mismo paso, del otro lado', vista: { yaw: -25, pitch: 28 },
      subs: { a: ['Dá vuelta el conjunto: el lateral ya colocado queda hacia abajo.', 'Apoyá arriba el segundo conjunto. Los dos pies tienen que apuntar para el mismo lado.'], b: ['Fijalo con los otros dos tornillos B.'], tip: '' },
      fases: acercar(['soporte.izq'], 'B.izq', ['B.izq.0', 'B.izq.1'], 'B.izq', 'allen', [-288, 0, 885.5], [0, 0, 1], { yaw: -25, pitch: 38 }, 'Un tornillo en cada chapita') }),
    paso(9, 'Colocá los caños grandes', [], [...estructura(), ...grandes(), ...E()], ['grande', 'E'], [mover('grande', 100, [0, 1, 0]), mover('E.izq', 60, [-1, 0, 0]), mover('E.der', 60, [1, 0, 0])], {
      usa: ['6 · Caños grandes ×2', 'E · Tornillos ×4', 'I · Llave Allen'], hw: { E: 4 }, unir: ['soporte'], titular: 'Van en los caños de adelante',
      subs: { a: ['Pará el mueble sobre sus ruedas.', 'Poné los dos caños grandes 6 entre los soportes 4, uno arriba y otro más abajo.'], b: ['Fijá cada punta con un tornillo E, desde afuera.', 'Ajustá los cuatro con la llave Allen I.'], tip: 'De estos caños cuelga la TV: que queden bien firmes.' },
      fases: acercar(['grande'], 'E', ['E.der.0', 'E.der.1', 'E.izq.0', 'E.izq.1'], 'E.der.0', 'allen', [447.5, 27, 1189], [1, 0, 0], { yaw: 48, pitch: 18 }, 'Un tornillo en cada punta', ['E.izq', 'E.der']) }),
    paso(10, 'Uní el caño chico atrás', [], rack(), ['chico', 'F'], [mover('chico', 130, [0, -1, 0]), mover('F.izq', 80, [-1, 0, 0]), mover('F.der', 80, [1, 0, 0])], {
      usa: ['7 · Caño chico', 'F · Tornillos ×2', 'Destornillador Phillips'], hw: { F: 2 }, unir: ['pie'], titular: 'Abajo y atrás, entre los pies', vista: { yaw: 145, pitch: 24 },
      subs: { a: ['Poné el caño chico 7 entre los dos pies, en la parte de atrás.'], b: ['Pasá un tornillo F a través de cada pie, desde afuera, y ajustalo con el destornillador.'], tip: 'F es el tornillo más largo: tiene que atravesar todo el pie.' },
      fases: acercar(['chico'], 'F', ['F.der', 'F.izq'], 'F.der', 'phillips', [461.5, -108, 85], [1, 0, 0], { yaw: 125, pitch: 24 }, 'Un tornillo en cada pie', ['F.izq', 'F.der']) }),
    paso(11, 'Revisá que esté firme', [], rack(), ['B', 'D', 'E', 'F'], [], {
      usa: ['I · Llave Allen', 'Destornillador Phillips'], sinFantasma: true, titular: 'Antes de colgar la TV',
      subs: { a: ['Repasá los tornillos B, D y E con la llave Allen, y los C y F con el destornillador.', 'Movelo un poco: no tiene que bailar.', 'Trabá los frenos de las dos ruedas de adelante.'], b: [], tip: 'Hacelo antes de colgar la TV: después es más incómodo.' } }),
    paso(12, 'Fijá los soportes a la TV', [], [...tele(), ...soportesTV(), ...tornillosTV()], ['tv.soporte', 'tv.tornillo'], [mover('tv.soporte', 100, [0, -1, 0]), mover('tv.tornillo', 70, [0, -1, 0])], {
      usa: ['8 · Soportes de TV ×2', '4 tornillos de tu TV (no incluidos)', 'Destornillador'], titular: 'Los ganchos, hacia abajo', vista: { yaw: 155, pitch: 15 },
      subs: { a: ['Acostá la TV con la pantalla sobre algo blando.', 'Apoyá los dos soportes 8 sobre los agujeros de la TV, con la boca de los ganchos hacia abajo.'], b: ['Fijalos con 4 tornillos: dos en cada soporte. Esos tornillos no vienen incluidos.'], tip: 'Fábrica recomienda M6 × 12 a 14 mm. Confirmá el diámetro y el largo en el manual de tu TV antes de usarlos.' },
      fases: acercar(['tv.soporte'], 'tv.tornillo', [0, 1].flatMap(a => [0, 1].map(b => `tv.tornillo.${a}.${b}`)), 'tv.tornillo.0', 'phillips', [-170, 37, 1247], [0, -1, 0], { yaw: 150, pitch: 20 }, 'Dos tornillos en cada soporte') }),
    paso(13, 'Colgá la TV', [], completo(), ['tv.soporte'], [mover('tv', 160)], {
      usa: ['TV con los soportes 8', '6 · Caños grandes'], unir: ['grande'], dos: true, titular: 'Los ganchos, sobre los caños', vista: { yaw: 145, pitch: 18 },
      subs: { a: ['Entre dos, levantá la TV y bajá los ganchos de los soportes 8 sobre los dos caños grandes 6.', 'Según los ganchos que uses, la TV queda más alta o más baja.', 'Antes de soltarla, verificá que los dos lados quedaron enganchados.'], b: [], tip: 'Trabá antes los frenos de las ruedas, así el rack no se mueve.' } }),
    paso(14, 'Ordená los cables', [], [...completo(), ...cables()], ['cable'], [mover('cable', 70, [0, -1, 0])], {
      usa: ['Los cables de tu TV'], sinFantasma: true, titular: 'Escondidos detrás de la TV', vista: { yaw: 155, pitch: 18 },
      subs: { a: ['Colgá los cables del soporte, detrás de la TV: así no se ven de frente.', 'Dejales un poco de juego para poder mover el rack.'], b: [], tip: '' } }),
    { id: 'fin', grupo: 'Listo', vista: { yaw: -30, pitch: 15 }, piezas: [...completo(), ...cables()], mueven: [] },
  ],
};
