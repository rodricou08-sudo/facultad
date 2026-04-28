export type CategoriaProducto =
  | "escritorios"
  | "sillas"
  | "almacenamiento"
  | "mesas-reunion"
  | "accesorios";

export type TipoEspacio =
  | "oficina-corporativa"
  | "home-office"
  | "consultorio"
  | "sala-reuniones"
  | "recepcion";

export interface Producto {
  id: string;
  nombre: string;
  categoria: CategoriaProducto;
  descripcion: string;
  materiales: string;
  dimensiones: string;
  precioUSD: number;
  caracteristicas: string[];
  recomendadoPara: TipoEspacio[];
}

export const catalogo: Producto[] = [
  {
    id: "esc-001",
    nombre: "Escritorio Ejecutivo Roble Premium",
    categoria: "escritorios",
    descripcion:
      "Escritorio ejecutivo de líneas sobrias, ideal para gerencias y direcciones que buscan una imagen institucional sólida.",
    materiales: "Estructura metálica con tapa enchapada en roble natural y bordes ABS",
    dimensiones: "180 x 80 x 75 cm",
    precioUSD: 890,
    caracteristicas: [
      "Pasacables integrado",
      "Cajonera lateral con cerradura",
      "Acabado mate antihuellas",
      "Garantía 5 años",
    ],
    recomendadoPara: ["oficina-corporativa"],
  },
  {
    id: "esc-002",
    nombre: "Escritorio Esquinero Modular Workspace",
    categoria: "escritorios",
    descripcion:
      "Escritorio en L que aprovecha al máximo el rincón y suma superficie útil sin invadir el espacio de circulación.",
    materiales: "Melamina blanca de 25 mm con cantos rectos",
    dimensiones: "160 x 140 x 75 cm (L)",
    precioUSD: 540,
    caracteristicas: [
      "Configuración derecha o izquierda",
      "Pasacables en ambas alas",
      "Estructura metálica reforzada",
      "Fácil ensamble",
    ],
    recomendadoPara: ["oficina-corporativa", "home-office"],
  },
  {
    id: "esc-003",
    nombre: "Escritorio Regulable Eléctrico Standing Pro",
    categoria: "escritorios",
    descripcion:
      "Escritorio sit-stand con motor eléctrico dual, pensado para usuarios que alternan entre trabajo sentado y de pie.",
    materiales: "Estructura de acero con tapa de MDF lacado",
    dimensiones: "140 x 70 x altura regulable 65-130 cm",
    precioUSD: 1180,
    caracteristicas: [
      "Motor dual silencioso",
      "Memoria de 4 alturas",
      "Sensor antiaplaste",
      "Carga máxima 120 kg",
    ],
    recomendadoPara: ["home-office", "oficina-corporativa", "consultorio"],
  },
  {
    id: "esc-004",
    nombre: "Escritorio Compacto Home Office",
    categoria: "escritorios",
    descripcion:
      "Escritorio práctico y compacto, ideal para departamentos o ambientes reducidos que necesitan un puesto de trabajo funcional.",
    materiales: "Melamina con estructura tubular metálica",
    dimensiones: "120 x 60 x 75 cm",
    precioUSD: 290,
    caracteristicas: [
      "Cajón superior",
      "Repisa para CPU",
      "Diseño minimalista",
      "Disponible en blanco, gris y nogal",
    ],
    recomendadoPara: ["home-office"],
  },
  {
    id: "sil-001",
    nombre: "Silla Ejecutiva Cuero Genuino",
    categoria: "sillas",
    descripcion:
      "Silla de dirección con tapizado de cuero genuino, respaldo alto y reposacabezas integrado.",
    materiales: "Cuero genuino, base de aluminio pulido y espuma de alta densidad",
    dimensiones: "Respaldo 75 cm, asiento 52 x 52 cm, altura regulable",
    precioUSD: 720,
    caracteristicas: [
      "Mecanismo sincronizado",
      "Reposabrazos 3D ajustables",
      "Soporte lumbar regulable",
      "Ruedas para piso duro",
    ],
    recomendadoPara: ["oficina-corporativa"],
  },
  {
    id: "sil-002",
    nombre: "Silla Ergonómica Mesh ProBack",
    categoria: "sillas",
    descripcion:
      "Silla operativa de alta gama con respaldo en malla transpirable y soporte lumbar dinámico.",
    materiales: "Malla técnica, asiento tapizado en tela y base de nylon reforzado",
    dimensiones: "Respaldo 65 cm, asiento 50 x 50 cm",
    precioUSD: 480,
    caracteristicas: [
      "Soporte lumbar dinámico",
      "Reposabrazos 4D",
      "Asiento deslizable",
      "Certificación ergonómica BIFMA",
    ],
    recomendadoPara: ["home-office", "oficina-corporativa", "consultorio"],
  },
  {
    id: "sil-003",
    nombre: "Silla Operativa Tapizada Standard",
    categoria: "sillas",
    descripcion:
      "Silla operativa confiable y económica, con tapizado en tela técnica y mecanismo basculante.",
    materiales: "Tela técnica antimanchas y base de nylon",
    dimensiones: "Respaldo 50 cm, asiento 48 x 48 cm",
    precioUSD: 195,
    caracteristicas: [
      "Mecanismo basculante",
      "Altura regulable a gas",
      "Reposabrazos fijos",
      "Disponible en negro, gris y azul",
    ],
    recomendadoPara: ["oficina-corporativa", "consultorio"],
  },
  {
    id: "sil-004",
    nombre: "Silla Visita Sin Brazos Cantilever",
    categoria: "sillas",
    descripcion:
      "Silla de visita con estructura cantiléver, apilable y pensada para salas de espera o reuniones breves.",
    materiales: "Tela ignífuga sobre estructura cromada",
    dimensiones: "Asiento 47 x 47 cm, altura 80 cm",
    precioUSD: 145,
    caracteristicas: [
      "Apilable hasta 4 unidades",
      "Sin reposabrazos",
      "Estructura cromada",
      "Capacidad 110 kg",
    ],
    recomendadoPara: ["consultorio", "recepcion", "oficina-corporativa"],
  },
  {
    id: "alm-001",
    nombre: "Biblioteca Modular 5 Estantes",
    categoria: "almacenamiento",
    descripcion:
      "Biblioteca abierta de cinco estantes regulables, ideal para organizar carpetas, libros y elementos decorativos.",
    materiales: "Melamina de 18 mm con cantos ABS",
    dimensiones: "90 x 35 x 200 cm",
    precioUSD: 360,
    caracteristicas: [
      "Estantes regulables en altura",
      "Sistema antivuelco",
      "Disponible en blanco, gris y roble",
      "Capacidad 30 kg por estante",
    ],
    recomendadoPara: ["oficina-corporativa", "consultorio", "home-office"],
  },
  {
    id: "alm-002",
    nombre: "Archivador Metálico 4 Cajones",
    categoria: "almacenamiento",
    descripcion:
      "Archivador vertical metálico para carpetas colgantes formato folio, con cerradura central.",
    materiales: "Acero laminado en frío con pintura epoxi",
    dimensiones: "46 x 62 x 132 cm",
    precioUSD: 425,
    caracteristicas: [
      "Sistema antivuelco (un cajón por vez)",
      "Cerradura central",
      "Riel telescópico de carga pesada",
      "Compatible con carpetas colgantes",
    ],
    recomendadoPara: ["oficina-corporativa", "consultorio"],
  },
  {
    id: "alm-003",
    nombre: "Locker 6 Puertas con Cerradura",
    categoria: "almacenamiento",
    descripcion:
      "Locker metálico de seis compartimentos para uso del personal, con ventilación y cerradura individual.",
    materiales: "Chapa de acero pintada al horno",
    dimensiones: "90 x 45 x 180 cm",
    precioUSD: 510,
    caracteristicas: [
      "6 compartimentos individuales",
      "Cerradura por puerta con dos llaves",
      "Rejillas de ventilación",
      "Portaetiqueta en cada puerta",
    ],
    recomendadoPara: ["oficina-corporativa"],
  },
  {
    id: "alm-004",
    nombre: "Cajonera Móvil 3 Cajones",
    categoria: "almacenamiento",
    descripcion:
      "Cajonera baja con ruedas, pensada para guardar bajo el escritorio y tener documentación al alcance.",
    materiales: "Melamina con frente lacado",
    dimensiones: "40 x 50 x 60 cm",
    precioUSD: 220,
    caracteristicas: [
      "3 cajones (último para colgantes)",
      "Cerradura central",
      "Ruedas con freno",
      "Tope superior almohadillado",
    ],
    recomendadoPara: ["oficina-corporativa", "home-office", "consultorio"],
  },
  {
    id: "mes-001",
    nombre: "Mesa de Reunión 4 Personas Cuadrada",
    categoria: "mesas-reunion",
    descripcion:
      "Mesa de reunión cuadrada para encuentros de hasta cuatro personas o salas pequeñas.",
    materiales: "Tapa de melamina y base metálica en X",
    dimensiones: "120 x 120 x 75 cm",
    precioUSD: 410,
    caracteristicas: [
      "Pasacables central",
      "Bordes redondeados",
      "Estructura metálica reforzada",
      "Disponible en blanco y nogal",
    ],
    recomendadoPara: ["oficina-corporativa", "consultorio", "sala-reuniones"],
  },
  {
    id: "mes-002",
    nombre: "Mesa de Reunión Ejecutiva 8 Personas",
    categoria: "mesas-reunion",
    descripcion:
      "Mesa de reunión rectangular para hasta ocho personas, con cajetín multimedia integrado.",
    materiales: "Tapa de MDF lacado y base de aluminio",
    dimensiones: "240 x 110 x 75 cm",
    precioUSD: 1450,
    caracteristicas: [
      "Cajetín multimedia central (220V + USB + HDMI)",
      "Pasacables verticales en patas",
      "Acabado lacado mate",
      "Estructura modular ampliable",
    ],
    recomendadoPara: ["oficina-corporativa", "sala-reuniones"],
  },
  {
    id: "acc-001",
    nombre: "Organizador de Cables Bajo Escritorio",
    categoria: "accesorios",
    descripcion:
      "Bandeja metálica que se fija bajo la tapa del escritorio para ocultar cables y zapatillas eléctricas.",
    materiales: "Acero pintado al horno",
    dimensiones: "70 x 13 x 11 cm",
    precioUSD: 65,
    caracteristicas: [
      "Fijación con tornillos incluidos",
      "Capacidad para zapatilla y transformadores",
      "Ranuras para circulación de aire",
      "Acabado negro o blanco",
    ],
    recomendadoPara: ["oficina-corporativa", "home-office", "consultorio"],
  },
  {
    id: "acc-002",
    nombre: "Soporte de Monitor Doble con Brazo Articulado",
    categoria: "accesorios",
    descripcion:
      "Soporte para dos monitores con brazos articulados, libera espacio en el escritorio y mejora la postura.",
    materiales: "Aluminio reforzado",
    dimensiones: "Brazo extensible hasta 50 cm por lado",
    precioUSD: 175,
    caracteristicas: [
      "Compatible con VESA 75 y 100",
      "Soporta monitores 17\" a 32\"",
      "Capacidad 9 kg por brazo",
      "Rotación 360°",
    ],
    recomendadoPara: ["home-office", "oficina-corporativa"],
  },
  {
    id: "acc-003",
    nombre: "Reposapiés Ergonómico Regulable",
    categoria: "accesorios",
    descripcion:
      "Reposapiés con altura e inclinación regulables, ayuda a mantener la postura correcta durante la jornada.",
    materiales: "Plástico ABS reforzado con superficie texturizada",
    dimensiones: "45 x 35 cm",
    precioUSD: 55,
    caracteristicas: [
      "Altura regulable en 3 posiciones",
      "Inclinación ajustable hasta 30°",
      "Superficie antideslizante",
      "Recomendado por ergónomos",
    ],
    recomendadoPara: ["home-office", "oficina-corporativa", "consultorio"],
  },
];

export function catalogoAFormatoTexto(productos: Producto[] = catalogo): string {
  return productos
    .map((p) => {
      const caracteristicas = p.caracteristicas.map((c) => `  - ${c}`).join("\n");
      const espacios = p.recomendadoPara.join(", ");
      return [
        `## ${p.nombre} (ID: ${p.id})`,
        `Categoría: ${p.categoria}`,
        `Precio: USD ${p.precioUSD}`,
        `Descripción: ${p.descripcion}`,
        `Materiales: ${p.materiales}`,
        `Dimensiones: ${p.dimensiones}`,
        `Recomendado para: ${espacios}`,
        `Características destacadas:\n${caracteristicas}`,
      ].join("\n");
    })
    .join("\n\n---\n\n");
}
