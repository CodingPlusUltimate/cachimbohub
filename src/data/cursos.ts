const nombres = [
  'Álgebra Lineal','Apreciación Literaria','Cálculo I','Dibujo I','Dibujo II','Economía y Empresa',
  'Estadística Básica para los Negocios','Ética Ciudadana','Filosofía Aplicada','Fundamentos de Economía',
  'Historia Económica Nacional Contemporánea','Historia General del Arte','Introducción a la Ingeniería',
  'Introducción al Comercio Internacional','Lenguaje y Comunicación I','Lenguaje y Comunicación II',
  'Lógica y Análisis Cuantitativo','Matemática Aplicada a los Negocios I','Matemática Aplicada a los Negocios II',
  'Matemática para Arquitectura','Metodologías de Investigación','Precálculo','Procesos Psicológicos',
  'Proyecto de Arquitectura I','Proyecto de Arquitectura II',
];

export const slugify = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const cursos = nombres.map((nombre) => ({ nombre, slug: slugify(nombre) }));

// Los ocho que se muestran en el inicio.
export const destacados = [
  'Lenguaje y Comunicación I','Lenguaje y Comunicación II','Procesos Psicológicos','Metodologías de Investigación',
  'Ética Ciudadana','Precálculo','Filosofía Aplicada','Economía y Empresa',
].map((n) => cursos.find((c) => c.nombre === n)!);
