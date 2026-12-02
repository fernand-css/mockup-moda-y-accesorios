/* Datos de ejemplo del mockup Chorify. No hay backend: todo vive en el navegador. */

const TEMAS = { flores: 'Flores', plantas: 'Plantas', gamer: 'Anime y gamer' };

const TIPOS = {
  polera: 'Polera', vestido: 'Vestido', falda: 'Falda',
  zapatilla: 'Zapatillas', aros: 'Aros', tote: 'Bolso tote',
};

const CATEGORIAS = {
  prendas: { nombre: 'Prendas', intro: 'Poleras, vestidos y faldas con estampados originales en tonos pastel.' },
  calzado: { nombre: 'Calzado', intro: 'Zapatillas de lona con detalles pintados a mano.' },
  accesorios: { nombre: 'Accesorios', intro: 'Aros livianos y bolsos para completar el look.' },
};

/* Fondo de cada producto según su tema */
const TINTES = { flores: '#FBE8EE', plantas: '#E3EFE5', gamer: '#ECE6F8' };

const MATERIALES = {
  polera: 'Algodón peinado 100 %', vestido: 'Viscosa suave', falda: 'Lino y algodón',
  zapatilla: 'Lona y suela de caucho', aros: 'Acero quirúrgico y resina', tote: 'Lona de algodón',
};

const TALLAS = {
  prendas: ['S', 'M', 'L', 'XL'],
  calzado: ['35', '36', '37', '38', '39', '40'],
  accesorios: ['Única'],
};

const PRODUCTOS = [
  { id: 1, nombre: 'Polera Jardín de durazno', cat: 'prendas', tipo: 'polera', tema: 'flores', intensidad: 'sutil',
    base: '#FBFAF6', motivo: ['#E58FA7', '#F2C66B'], precio: 15990, top: true,
    desc: 'Polera blanca con un ramito de flores durazno en el pecho. Fresca, liviana y fácil de combinar para salir.' },
  { id: 2, nombre: 'Polera Monstera suave', cat: 'prendas', tipo: 'polera', tema: 'plantas', intensidad: 'intermedio',
    base: '#CFE3D3', motivo: ['#8DBB98', '#5E8F6B'], precio: 16990, top: true,
    desc: 'Hojas de monstera repartidas en tono sobre tono. Se nota de cerca, no de lejos.' },
  { id: 3, nombre: 'Polera Corazón pixel', cat: 'prendas', tipo: 'polera', tema: 'gamer', intensidad: 'sutil',
    base: '#DDD3F2', motivo: ['#8C78C9', '#F2A7BC'], precio: 15990, top: true,
    desc: 'Un corazón pixelado y un destello, diseño propio con guiño gamer. Discreto para el día a día.' },
  { id: 4, nombre: 'Vestido Lavanda de campo', cat: 'prendas', tipo: 'vestido', tema: 'flores', intensidad: 'intermedio',
    base: '#E4DBF5', motivo: ['#B7A4E6', '#F7EBB8'], precio: 19990, top: true,
    desc: 'Vestido midi con flores lavanda en todo el largo. Cae suelto y no se arruga en la cartera.' },
  { id: 5, nombre: 'Falda Helecho', cat: 'prendas', tipo: 'falda', tema: 'plantas', intensidad: 'sutil',
    base: '#F7EBB8', motivo: ['#7FAF8B', '#5E8F6B'], precio: 17990,
    desc: 'Falda evasé color mantequilla con una rama de helecho cerca del ruedo.' },
  { id: 6, nombre: 'Polera Estrella fugaz', cat: 'prendas', tipo: 'polera', tema: 'gamer', intensidad: 'intermedio',
    base: '#CFE4F2', motivo: ['#7FA6CF', '#F7EBB8'], precio: 16990, oferta: 13590,
    desc: 'Corazones pixel y destellos en celeste. Nuestro estampado completo más pedido.' },
  { id: 7, nombre: 'Vestido Margarita', cat: 'prendas', tipo: 'vestido', tema: 'flores', intensidad: 'sutil',
    base: '#F6D3DA', motivo: ['#FFFFFF', '#F2C66B'], precio: 19990, nuevo: true,
    desc: 'Vestido rosa con tres margaritas pequeñas en el escote.' },
  { id: 8, nombre: 'Falda Pétalos', cat: 'prendas', tipo: 'falda', tema: 'flores', intensidad: 'intermedio',
    base: '#FBFAF6', motivo: ['#F2B8C6', '#F2C66B'], precio: 18990, oferta: 15190,
    desc: 'Falda blanca con pétalos rosados repartidos. Combina con cualquier polera lisa.' },
  { id: 14, nombre: 'Polera Ramo silvestre', cat: 'prendas', tipo: 'polera', tema: 'flores', intensidad: 'intermedio',
    base: '#F7EBB8', motivo: ['#E58FA7', '#FFFFFF'], precio: 16990, nuevo: true,
    desc: 'Flores silvestres en todo el frente, sobre amarillo mantequilla.' },
  { id: 9, nombre: 'Zapatillas Paso floral', cat: 'calzado', tipo: 'zapatilla', tema: 'flores', intensidad: 'sutil',
    base: '#FBFAF6', motivo: ['#E58FA7', '#F2C66B'], precio: 29990,
    desc: 'Zapatillas de lona blanca con un ramito pintado al costado.' },
  { id: 10, nombre: 'Zapatillas Nube pixel', cat: 'calzado', tipo: 'zapatilla', tema: 'gamer', intensidad: 'intermedio',
    base: '#DDD3F2', motivo: ['#8C78C9', '#FFFFFF'], precio: 29990,
    desc: 'Lona lavanda con corazones pixel blancos. Suela cómoda para caminar todo el día.' },
  { id: 11, nombre: 'Aros Pétalo', cat: 'accesorios', tipo: 'aros', tema: 'flores', intensidad: 'sutil',
    base: '#C9A86A', motivo: ['#F2B8C6', '#F2C66B'], precio: 8990, nuevo: true,
    desc: 'Argollas doradas con una flor de resina colgante. Livianos, no tiran la oreja.' },
  { id: 12, nombre: 'Aros Corazón pixel', cat: 'accesorios', tipo: 'aros', tema: 'gamer', intensidad: 'sutil',
    base: '#B9B4C8', motivo: ['#8C78C9', '#F2A7BC'], precio: 7990, oferta: 6390,
    desc: 'Argollas plateadas con corazón pixel lavanda.' },
  { id: 13, nombre: 'Tote Hojas', cat: 'accesorios', tipo: 'tote', tema: 'plantas', intensidad: 'intermedio',
    base: '#F1EBDD', motivo: ['#8DBB98', '#5E8F6B'], precio: 12990,
    desc: 'Bolso de lona con hojas estampadas. Cabe un notebook de 14 pulgadas.' },
];

/* Reseñas de ejemplo: en la tienda real se publican solo reseñas reales y con permiso */
const RESENAS = [
  { autora: 'Camila', ciudad: 'Chillán', estrellas: 5, producto: 3,
    texto: 'Me mandaron la maqueta por DM en dos días y la polera quedó igual. Me gustó que el diseño fuera sutil.' },
  { autora: 'Valentina', ciudad: 'San Carlos', estrellas: 5, producto: 1,
    texto: 'Cambié la talla sin problema y la retiré en la tienda al día siguiente.' },
  { autora: 'Francisca', ciudad: 'Chillán Viejo', estrellas: 4, producto: 4,
    texto: 'El vestido es suave y el estampado no es exagerado. Lo uso harto para salir.' },
];

/* Trabajos personalizados de ejemplo para el portafolio */
const PORTAFOLIO = [
  { tipo: 'polera', tema: 'plantas', intensidad: 'sutil', ubicacion: 'manga', base: '#FBFAF6', motivo: ['#8DBB98', '#5E8F6B'], texto: 'Monstera pequeña en la manga' },
  { tipo: 'polera', tema: 'gamer', intensidad: 'sutil', ubicacion: 'centro', base: '#F6D3DA', motivo: ['#8C78C9', '#FFFFFF'], texto: 'Corazón pixel al centro' },
  { tipo: 'tote', tema: 'flores', intensidad: 'sutil', ubicacion: 'centro', base: '#F1EBDD', motivo: ['#E58FA7', '#F2C66B'], texto: 'Tote con ramo de cumpleaños' },
  { tipo: 'vestido', tema: 'plantas', intensidad: 'intermedio', base: '#CFE4F2', motivo: ['#9CC3A6', '#5E8F6B'], texto: 'Vestido con helechos' },
];

const COMUNAS_NUBLE = [
  'Chillán', 'Chillán Viejo', 'Bulnes', 'Cobquecura', 'Coelemu', 'Coihueco', 'El Carmen',
  'Ninhue', 'Ñiquén', 'Pemuco', 'Pinto', 'Portezuelo', 'Quillón', 'Quirihue', 'Ránquil',
  'San Carlos', 'San Fabián', 'San Ignacio', 'San Nicolás', 'Treguaco', 'Yungay',
];

const COLORES_BASE = [
  { hex: '#FBFAF6', nombre: 'Blanco' }, { hex: '#F6D3DA', nombre: 'Rosa' },
  { hex: '#CFE3D3', nombre: 'Salvia' }, { hex: '#DDD3F2', nombre: 'Lavanda' },
  { hex: '#CFE4F2', nombre: 'Celeste' }, { hex: '#F7EBB8', nombre: 'Mantequilla' },
];

const MOTIVO_POR_TEMA = { flores: ['#E58FA7', '#F2C66B'], plantas: ['#7FAF8B', '#4F7F5C'], gamer: ['#8C78C9', '#F2A7BC'] };

const PERSONALIZABLES = { polera: 15990, vestido: 19990, falda: 17990, tote: 12990 };

const UBICACIONES_TXT = {
  pecho: 'Pecho', centro: 'Centro', manga: 'Manga', ruedo: 'Cerca del ruedo', esquina: 'Esquina',
};

const RECARGO_PERSONALIZACION = 0.10;

const ENVIO = { local: 2490, region: 3990, gratisDesde: 40000, locales: ['Chillán', 'Chillán Viejo'] };

const CUPONES = { BIENVENIDA10: { pct: 0.10, texto: '10 % de descuento en tu primera compra' } };

const TIENDA = {
  direccion: 'Av. Ejemplo 123, Chillán',
  horario: 'Lunes a sábado, de 10:00 a 19:00',
  correo: 'hola@chorify.cl',
  instagram: '@chorify',
};
