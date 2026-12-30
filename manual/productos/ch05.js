import { manta, mover, herrajes, paso as P_, textos, marca, MATS, cil, caja } from './_estimado.js?v=5d7dc0b4e4';

const W = 800, H = 800, D = 165, T = 2, XP = 200, ALA = 30, FP = 100;   // parantes a ±20 cm; ala de pared 3 cm; ala con ranuras 10 cm
const N = 13, PASO = 57, RAN = Array.from({ length: N }, (_, i) => 48 + i * PASO), YB = 14;   // ranuras: entran desde adelante y suben atrás
const ZS = [RAN[1], RAN[6], RAN[11]];
const FIJ = [1, -1].flatMap((s) => [760, 420, 40].map((z) => [s * (XP - ALA / 2), z]));
const XZ = [90, 0, 0], YZ = [90, 90, 0];
const rr = (u0, u1, v0, v1) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
const costado = () => { const p = [[0, 0], [FP, 0]]; for (const z of RAN) p.push([FP, z - 1], [YB - 1, z - 1], [YB - 1, z + 21], [YB + 4, z + 21], [YB + 4, z + 4], [FP, z + 4]); return [...p, [FP, H], [0, H]]; };
const riel = (s) => { const id = 'riel.' + (s > 0 ? 'i' : 'd'), x = s * XP; return [
  { id: id + '.pared', tipo: 'perfil', puntos: rr(Math.min(x, x - s * ALA), Math.max(x, x - s * ALA), 0, H), pos: [0, T, 0], z0: 0, z1: T, mat: 'chapa', rotacion: XZ, huecos: FIJ.filter(([fx]) => fx * s > 0).map(([fx, z]) => ({ x: fx, y: z, w: 6, d: 6, r: 3 })) },
  { id: id + '.ranuras', tipo: 'perfil', puntos: costado(), pos: [x - 1, T, 0], z0: 0, z1: T, mat: 'chapa', rotacion: YZ },
]; };
const rieles = () => [...riel(1), ...riel(-1)];
const estante = (i, z, dy = 0) => [
  caja(`est${i}.piso`, -W / 2, W / 2, T + YB + dy, T + YB + D + dy, z, T),
  caja(`est${i}.atras`, -W / 2, W / 2, T + YB + dy, T + YB + T + dy, z + T, 17),
];
const estantes = () => ZS.flatMap((z, i) => estante(i, z));

const pared = () => ({ id: 'pared', tipo: 'perfil', puntos: [[-560, -120], [560, -120], [560, 920], [-560, 920]], pos: [0, 0, 0], z0: 0, z1: 20, mat: 'pared', rotacion: XZ });
const cruz = (id, x, z) => ({ id, tipo: 'perfil', pos: [0, .4, 0], z0: 0, z1: .3, mat: 'marca', rotacion: XZ,
  puntos: [[x - 1.5, z - 11], [x + 1.5, z - 11], [x + 1.5, z - 1.5], [x + 11, z - 1.5], [x + 11, z + 1.5], [x + 1.5, z + 1.5], [x + 1.5, z + 11], [x - 1.5, z + 11], [x - 1.5, z + 1.5], [x - 11, z + 1.5], [x - 11, z - 1.5], [x - 1.5, z - 1.5]] });
const marcas = () => FIJ.map(([x, z], k) => cruz('marca.' + k, x, z));
const agujeros = () => FIJ.map(([x, z], k) => cil('agujero.' + k, [x, .5, z], .6, 3.2, 'oscuro', { eje: [0, 1, 0], sinContorno: true, sinAristas: true }));
const tarugos = () => FIJ.flatMap(([x, z], k) => [cil(`B.${k}.cuerpo`, [x, 0, z], 30, 3.6, 'tarugo', { eje: [0, -1, 0] }), cil(`B.${k}.ala`, [x, 0, z], .3, 4.5, 'tarugo', { eje: [0, 1, 0] })]);
const tornillos = () => FIJ.flatMap(([x, z], k) => [cil(`A.${k}.cana`, [x, T * 2, z], 34, 2, 'zinc', { eje: [0, -1, 0] }), cil(`A.${k}.cabeza`, [x, T * 2, z], 2.4, 4.6, 'zinc', { eje: [0, 1, 0] })]);
const HW_A = FIJ.flatMap((_, k) => [`A.${k}.cana`, `A.${k}.cabeza`]);
const completa = () => [pared(), ...tarugos(), ...rieles(), ...tornillos(), ...estantes()];

const NA = 6, paso = P_(NA, { yaw: -24, pitch: 10 });
const ordenPiezas = () => [
  manta(1320, 960),
  ...[0, 1, 2].flatMap((i) => estante('x', 0).map((p) => ({ ...p, id: `pz.1.${i}.${p.id.split('.')[1]}`, pos: [p.pos[0] + 170, p.pos[1] - 340 + i * 210, p.pos[2]] }))),
  { id: 'rotulo.1', tipo: 'texto', txt: '1 · ESTANTES ×3', pos: [120, 330, .3], alto: 28 },
  ...[0, 1].flatMap((i) => [caja(`pz.2.${i}.pared`, -400 - i * 110, -398 - i * 110, -H / 2, H / 2, 0, ALA), { id: `pz.2.${i}.ranuras`, tipo: 'perfil', puntos: costado().map(([a, z]) => [-400 - i * 110 - a * .9, z - H / 2]).reverse(), pos: [0, 0, 0], z0: 0, z1: T, mat: 'chapa' }]),
  { id: 'rotulo.2', tipo: 'texto', txt: '2 · PARANTES ×2', pos: [-500, -440, .3], alto: 24 },
];

export default {
  id: 'ch05', version: 2, pasosManual: NA,
  marca: marca('https://dege.com.ar/productos/estanteria-flotante-fm0hd/', ['#A7AC94', '#ffffff', '#e9e4d6', '#3a3a3a']),
  materiales: MATS('#A9AE97'),
  inventario: [{ id: 'B', n: 6, label: 'B · Tarugos n° 6' }, { id: 'A', n: 6, label: 'A · Tornillos' }],
  herramientas: [{ id: 'taladro', n: 1, label: 'Taladro con mecha de 6 mm', incluida: false }, { id: 'phillips', n: 1, label: 'Destornillador Phillips', incluida: false }],
  textos: textos({
    nombre: 'Estantería flotante', codigo: 'CH05', cabecera: 'Estantería flotante CH05', sust: 'estantería', art: 'la',
    ladoCuerpo: 'Dos parantes ranurados en la pared y tres estantes que entran de costado, a la altura que quieras. Seguí los pasos y girá el modelo.',
    datos: [['layers', '5 piezas', '+ 12 herrajes'], ['steps', `${NA} pasos`, 'taladro y destornillador'], ['box', '80 × 80', 'cm · ancho y alto']],
    momTitulo: 'Tu estantería,<br><em>en la pared</em>', momCuerpo: 'Primero los dos parantes, después los estantes. Vas a necesitar un taladro con mecha de 6 mm, un destornillador, un metro y un nivel.',
    tips: [['space', 'Elegí la pared', 'Que no pasen caños ni cables por donde vas a agujerear'], ['kids', 'Usá un nivel', 'Los dos parantes tienen que quedar a la misma altura'], ['time', 'Sin apuro', 'Seguí los pasos en orden'], ['music', 'Y poné música', 'La que te acompañe mientras armás']],
    finCuerpo: 'Plantas, libros y lo que quieras mostrar. Los estantes se pueden cambiar de ranura cuando quieras.',
    finTip: 'Antes de cargarla, tirá suave de cada estante: tiene que quedar firme. ¡Mandanos una foto cuando la tengas armada!',
  }),
  cotas: { w: 80, d: 16.5, h: 80, unidad: 'cm', caja: [-W / 2, W / 2, 0, D + 16, 0, H], lineas: [
    [[W / 2, 2, H], [-W / 2, 2, H], [0, 0, 70], 80],
    [[-W / 2, 0, ZS[0]], [-W / 2, D + 16, ZS[0]], [-70, 0, 0], 16.5],
    [[XP, 2, 0], [XP, 2, H], [270, 0, 0], 80],
  ] },
  escenas: [
    { id: 'portada', grupo: 'Portada', vista: { yaw: -22, pitch: 12 }, piezas: [...rieles(), ...estantes()], mueven: [] },
    {
      id: 'orden', grupo: 'Antes de empezar', titulo: 'Ordená las piezas', titular: 'Revisá que estén todas',
      subs: { a: ['Sacá todo de la caja: 3 estantes y 2 parantes.', 'El número es el que vas a ver en cada paso.'], b: [], tip: 'Los parantes son las piezas largas con ranuras.' },
      usa: ['1 · Estantes ×3', '2 · Parantes ×2'],
      elegir: [{ m: ['pz.1'], t: 'Son los 3 estantes, iguales.' }, { m: ['pz.2'], t: 'Son los 2 parantes: van atornillados a la pared.' }],
      cuenta: { fijo: '5 piezas · 2 tipos' }, encuadrarTodo: true, vista: { yaw: -6, pitch: 64 }, piezas: ordenPiezas(), resaltar: ['pz.2'], mueven: [mover('pz.2', 60)],
    },
    {
      id: 'herrajes', grupo: 'Antes de empezar', titulo: 'Contá los herrajes', titular: 'Contá antes de empezar',
      subs: { a: ['Son 6 tornillos A y 6 tarugos B.', 'Tocá cada grupo a medida que lo contás.'], b: [], tip: 'El taladro y el destornillador no vienen en la caja.' },
      usa: ['Taladro con mecha de 6 mm (no viene)', 'Destornillador Phillips (no viene)'], check: [[6, 'A · Tornillos'], [6, 'B · Tarugos n° 6']],
      cuenta: { fijo: '12 herrajes' }, encuadrarTodo: true, vista: { yaw: -6, pitch: 56 },
      piezas: herrajes([{ letra: 'A', n: 6, tipo: 'tornillo' }, { letra: 'B', n: 6, tipo: 'tarugo' }], false), resaltar: ['h.A'], mueven: [mover('h.A', 60)],
    },
    paso(1, 'marcar', 'Marcá la pared', [], [pared(), ...rieles(), ...marcas()], {
      usa: ['2 · Parantes ×2', 'Metro, nivel y lápiz'], titular: 'Parantes a 40 cm uno del otro', resaltar: ['riel', 'marca'], unir: ['pared'], encuadrarTodo: true,
      subs: { a: ['Apoyá un parante en la pared, derecho, con el borde de arriba a 1,80 m del piso.', 'Marcá sus 3 agujeros.', 'Hacé lo mismo con el otro, a 40 cm y a la misma altura.'], b: [], tip: 'A esa altura los agujeros quedan a 1,04, 1,42 y 1,76 m del piso. Si la querés más alta o más baja, mové los dos por igual.' },
      mueven: [mover('riel', 120, [0, 1, 0], 0)],
    }),
    paso(2, 'agujerear', 'Agujereá la pared', [], [pared(), ...marcas(), ...agujeros()], {
      usa: ['Taladro con mecha de 6 mm'], titular: 'Mecha de 6 mm en cada marca', resaltar: ['agujero'], sinFantasma: true, encuadrarTodo: true,
      subs: { a: ['Sacá los parantes y agujereá en las 6 marcas con una mecha de 6 mm.'], b: [], tip: 'Revisá que por ahí no pasen caños ni cables.' },
      mueven: [mover('agujero', 30, [0, 1, 0], 0)],
    }),
    paso(3, 'tarugos', 'Los tarugos', ['Meté un tarugo B en cada agujero, hasta que quede al ras.'], [pared(), ...agujeros(), ...tarugos()], {
      usa: ['B · Tarugos ×6'], hw: { B: 6 }, titular: 'Al ras de la pared', resaltar: ['B'], sinFantasma: true, encuadrarTodo: true,
      mueven: [mover('B', 70, [0, 1, 0], 0)],
    }),
    paso(4, 'rieles', 'Atornillá los parantes', [], [pared(), ...tarugos(), ...rieles(), ...tornillos()], {
      usa: ['2 · Parantes ×2', 'A · Tornillos ×6', 'Destornillador Phillips'], hw: { A: 6 }, titular: 'El borde con ranuras, hacia adelante', resaltar: ['riel', 'A'], sinFantasma: true, encuadrarTodo: true,
      subs: { a: ['Apoyá cada parante con sus agujeros sobre los tarugos.', 'El ala con los agujeros va contra la pared; la de las ranuras, hacia adelante.'], b: ['Poné primero el tornillo de arriba, después el de abajo y al final el del medio.', 'Ajustalos hasta que el parante quede firme.'], tip: 'La parte de atrás de las ranuras sube: si queda hacia abajo, el parante está al revés.' },
      mueven: [mover('riel', 140, [0, 1, 0], 0), mover('A', 60, [0, 1, 0], .6)],
      fases: { pieza: ['riel'], hw: HW_A, retener: ['A'], ocultarEnA: HW_A, ref: 'A.0', vistaB: { yaw: -34, pitch: 10 }, titularB: 'Arriba, abajo y al medio', herramienta: { tipo: 'phillips', pos: [FIJ[0][0], T * 2 + 2.4, FIJ[0][1]], eje: [0, 1, 0] } },
      vista: { yaw: -34, pitch: 12 },
    }),
    paso(5, 'estantes', 'Los estantes', [], completa(), {
      usa: ['1 · Estantes ×3', 'A mano'], titular: 'Entran de costado, por las ranuras', resaltar: ['est0', 'est1', 'est2'], unir: ['riel'], encuadrarTodo: true,
      cuenta: { de: 'est', n: 3, txt: 'Estante', fin: '3 estantes en su lugar' },
      subs: { a: ['Con el borde doblado hacia atrás y hacia arriba, meté el estante de costado por la ranura de un parante.', 'Seguí deslizándolo hasta que pase por el otro y quede centrado.', 'Repetí con los otros dos.'], b: [], tip: 'Usá la misma ranura en los dos parantes para que el estante quede derecho.' },
      mueven: ZS.map((z, i) => mover(`est${i}`, 420, [1, 0, 0], i * .5)), vista: { yaw: -30, pitch: 16 },
    }),
    paso(6, 'revisar', 'Revisá que esté firme', ['Tirá suave de cada estante: no se tiene que salir.', 'Si un parante se mueve, ajustá sus tornillos.'], completa(), {
      usa: ['Destornillador Phillips'], titular: 'Que no se mueva nada', sinFantasma: true, resaltar: ['riel'], encuadrarTodo: true, vista: { yaw: -34, pitch: 14 },
    }),
    { id: 'fin', grupo: 'Listo', vista: { yaw: -26, pitch: 14 }, piezas: completa(), mueven: [] },
  ],
};
