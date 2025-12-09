/* ============================================
   LISTA OFICIAL DE PRODUCTOS — YULLY PLAST 2025
   Precios 100% manuales
   - precioUnidad: número o null
   - precioDocena: número o null (usado como precio del Pack especial)
   - precioPaquete: número o null
   - unidadesEspeciales: número o null (solo para ciertos productos)
============================================ */

const PRODUCTOS = [
  /* =====================
     BALDES
  ===================== */
  {
    id: 1,
    nombre: "Balde 20 Litros",
    codigo: "0001",
    categoria: "BALDES",
    precioUnidad: null,
    precioDocena: 225,     // Pack de 15 unidades
    precioPaquete: 420,
    unidadesPorPaquete: 30,
    unidadesEspeciales: 15,
    colores: ["rojo", "azul", "verde"],
    descripcion: "Balde resistente de 20 litros para uso doméstico y comercial.",
    imagen: "img/balde20Litros.jpg"
  },
  {
    id: 2,
    nombre: "Balde 16 Litros",
    codigo: "0002",
    categoria: "BALDES",
    precioUnidad: null,
    precioDocena: 275,     // Pack de 25 unidades
    precioPaquete: 500,
    unidadesPorPaquete: 50,
    unidadesEspeciales: 25,
    colores: ["rojo", "azul", "verde"],
    descripcion: "Balde de 16 litros, práctico y durable.",
    imagen: "img/balde16L.jpg"
  },
  {
    id: 3,
    nombre: "Balde 12 Litros",
    codigo: "0003",
    categoria: "BALDES",
    precioUnidad: null,
    precioDocena: 225,     // Pack de 25 unidades
    precioPaquete: 500,
    unidadesPorPaquete: 50,
    unidadesEspeciales: 25,
    colores: ["rojo", "azul"],
    descripcion: "Balde de 12 litros para múltiples usos.",
    imagen: "img/balde12L.jpg"
  },
  {
    id: 4,
    nombre: "Balde 6 Litros",
    codigo: "0004",
    categoria: "BALDES",
    precioUnidad: null,
    precioDocena: null,     // NO usa pack especial
    precioPaquete: 400,
    unidadesPorPaquete: 100,
    unidadesEspeciales: null,
    colores: ["rojo", "azul"],
    descripcion: "Balde pequeño de 6 litros.",
    imagen: "img/balde6L.jpg"
  },

  /* =====================
     REPOSTEROS
  ===================== */
  {
    id: 5,
    nombre: "Repostero 5 Kilos",
    codigo: "0005",
    categoria: "REPOSTEROS",
    precioUnidad: null,
    precioDocena: 43,
    precioPaquete: 430,
    unidadesPorPaquete: 120,
    unidadesEspeciales: null,
    colores: ["blanco", "humo"],
    descripcion: "Repostero de 5 kilos para almacenar alimentos.",
    imagen: "img/Repostero5Kls.jpg"
  },
  {
    id: 6,
    nombre: "Repostero 3 Kilos",
    codigo: "0006",
    categoria: "REPOSTEROS",
    precioUnidad: null,
    precioDocena: 33,
    precioPaquete: 660,
    unidadesPorPaquete: 240,
    unidadesEspeciales: null,
    colores: ["blanco", "humo"],
    descripcion: "Repostero de 3 kilos.",
    imagen: "img/Repostero3Kls.jpg"
  },
  {
    id: 7,
    nombre: "Repostero 1 Kilo con tapa rosca",
    codigo: "0007",
    categoria: "REPOSTEROS",
    precioUnidad: null,
    precioDocena: 18,
    precioPaquete: 540,
    unidadesPorPaquete: 360,
    unidadesEspeciales: null,
    colores: ["blanco", "humo"],
    descripcion: "Repostero de 1 kilo.",
    imagen: "img/Repostero1Kls.jpg"
  },
  {
    id: 8,
    nombre: "Repostero 1/2 Kilo con tapa rosca",
    codigo: "0008",
    categoria: "REPOSTEROS",
    precioUnidad: null,
    precioDocena: 14,
    precioPaquete: 420,
    unidadesPorPaquete: 360,
    unidadesEspeciales: null,
    colores: ["blanco", "humo"],
    descripcion: "Repostero de medio kilo.",
    imagen: "img/ReposteroMedioKL.jpg"
  },

  /* =====================
     TAPERS
  ===================== */
  {
    id: 9,
    nombre: "Taper Redondo de 1 Kg",
    codigo: "0009",
    categoria: "TAPERS",
    precioUnidad: null,
    precioDocena: 10,
    precioPaquete: 400,
    unidadesPorPaquete: 480,
    unidadesEspeciales: null,
    colores: ["azul", "verde", "rosa"],
    descripcion: "Taper redondo multiusos.",
    imagen: "img/TapersRedondo.jpg"
  },
  {
    id: 10,
    nombre: "Taper Cuadrado 1.2 Kg",
    codigo: "0010",
    categoria: "TAPERS",
    precioUnidad: null,
    precioDocena: 12,
    precioPaquete: 240,
    unidadesPorPaquete: 240,
    unidadesEspeciales: null,
    colores: ["azul", "verde", "rosa"],
    descripcion: "Taper cuadrado de 1.2 kg.",
    imagen: "img/TaperCuadrado1.2KLS.jpg"
  },
  {
    id: 11,
    nombre: "Taper Cuadrado 2 Kg",
    codigo: "0011",
    categoria: "TAPERS",
    precioUnidad: null,
    precioDocena: 24,
    precioPaquete: 480,
    unidadesPorPaquete: 240,
    unidadesEspeciales: null,
    colores: ["azul", "verde", "rosa"],
    descripcion: "Taper cuadrado de 2 kg.",
    imagen: "img/TaperCuadrado2Kls.jpg"
  },

  /* =====================
     JARRAS
  ===================== */
  {
    id: 12,
    nombre: "Jarra Hindú 2.5 L",
    codigo: "0012",
    categoria: "JARRAS",
    precioUnidad: null,
    precioDocena: 28,
    precioPaquete: 280,
    unidadesPorPaquete: 120,
    unidadesEspeciales: null,
    colores: ["azul", "rojo"],
    descripcion: "Jarra Hindú de 2.5 litros.",
    imagen: "img/JarraHindu2.5Lts.jpg"
  },
  {
    id: 13,
    nombre: "Jarra Loterana 5 L",
    codigo: "0013",
    categoria: "JARRAS",
    precioUnidad: null,
    precioDocena: 60,     // Pack de 24 unidades
    precioPaquete: 240,
    unidadesPorPaquete: 48,
    unidadesEspeciales: 24,
    colores: ["azul", "rojo"],
    descripcion: "Jarra Loterana de 5 litros.",
    imagen: "img/JarraLoretana5Lts.jpg"
  },
  {
    id: 14,
    nombre: "Jarra Hermosa de 4 L con Vasos",
    codigo: "0014",
    categoria: "JARRAS",
    precioUnidad: null,
    precioDocena: 42,     // Pack de 36 unidades
    precioPaquete: 252,
    unidadesPorPaquete: 72,
    unidadesEspeciales: 36,
    colores: ["azul", "rojo"],
    descripcion: "Jarra de 4 litros con vasos incluidos.",
    imagen: "img/JarraHermosa4Lts.jpg"
  },
  {
    id: 15,
    nombre: "Jarra Magaly 500 ml",
    codigo: "0015",
    categoria: "JARRAS",
    precioUnidad: null,
    precioDocena: 9,
    precioPaquete: 270,
    unidadesPorPaquete: 360,
    unidadesEspeciales: null,
    colores: ["azul", "rojo"],
    descripcion: "Jarra pequeña de 500 ml.",
    imagen: "img/JarraMagaly500ml.jpg"
  },

  /* =====================
     UTILITARIOS
  ===================== */
  {
    id: 16,
    nombre: "Porta Cubiertos",
    codigo: "0016",
    categoria: "UTILITARIOS",
    precioUnidad: null,
    precioDocena: 30,
    precioPaquete: 360,
    unidadesPorPaquete: 144,
    unidadesEspeciales: null,
    colores: ["blanco", "humo"],
    descripcion: "Portacubiertos práctico y resistente.",
    imagen: "img/PortaCubiertos.jpg"
  },

  /* =====================
     TAZONES
  ===================== */
  {
    id: 17,
    nombre: "Tazón Nayely",
    codigo: "0017",
    categoria: "TAZONES",
    precioUnidad: null,
    precioDocena: 28,
    precioPaquete: 420,
    unidadesPorPaquete: 180,
    unidadesEspeciales: null,
    colores: ["rosado", "azul"],
    descripcion: "Tazón Nayely resistente para cocina.",
    imagen: "img/TazonNayely.jpg"
  },

  /* =====================
     LAVATORIOS
  ===================== */
  {
    id: 18,
    nombre: "Lavatorio Naty",
    codigo: "0018",
    categoria: "LAVATORIOS",
    precioUnidad: null,
    precioDocena: 28,
    precioPaquete: 560,
    unidadesPorPaquete: 240,
    unidadesEspeciales: null,
    colores: ["rosado", "azul"],
    descripcion: "Lavatorio grande multiuso.",
    imagen: "img/LavatorioNaty.jpg"
  },

  /* =====================
     JABAS
  ===================== */
  {
    id: 19,
    nombre: "Jaba Cosechera",
    codigo: "0019",
    categoria: "JABAS",
    precioUnidad: null,
    precioDocena: 110,     // Pack de 10 unidades
    precioPaquete: 200,
    unidadesPorPaquete: 20,
    unidadesEspeciales: 10,
    colores: ["rojo", "azul"],
    descripcion: "Jaba cosechera resistente.",
    imagen: "img/JabaCosechera.jpg"
  }
];
