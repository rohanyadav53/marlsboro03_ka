import type { DeepPartial, Dict } from "../merge";

// Spanish (first-pass translation; brand & technical codes stay literal).
export const es: DeepPartial<Dict> = {
  meta: {
    homeTitle: "MARLSBORO Group — Fabricante de sacos tejidos y envases flexibles",
    description:
      "Fabricante de sacos tejidos BOPP, sacos tejidos PP y envases flexibles. Calidad e innovación, capacidad de 45 millones de sacos al año.",
  },
  nav: {
    home: "Inicio",
    about: "Nosotros",
    products: "Productos",
    industries: "Soluciones sectoriales",
    sustainability: "Sostenibilidad",
    certifications: "Certificaciones",
    careers: "Empleo",
    contact: "Contacto",
    faqs: "Preguntas",
  },
  navGroups: {
    about: { aboutUs: "Nosotros", values: "Nuestros valores", process: "Nuestro proceso", founder: "Mensaje del fundador", vision: "Visión 2025" },
    productCols: { woven: "Sacos tejidos (PP/BOPP)", flexible: "Envase flexible", addons: "Opciones y personalización", security: "Seguridad" },
  },
  cta: {
    explore: "Ver productos",
    quote: "Solicitar cotización",
    brochure: "Descargar folleto",
    learnMore: "Saber más",
    getInTouch: "Contáctanos",
    viewAll: "Ver todo",
    allProducts: "Todos los productos",
    allIndustries: "Todos los sectores",
    sendEnquiry: "Enviar consulta",
    apply: "Enviar tu CV",
    backHome: "Volver al inicio",
  },
  common: { breadcrumbHome: "Inicio", toBeConfirmed: "Por confirmar", photoCaption: "Foto de planta / producto — pendiente", menu: "Menú", close: "Cerrar" },
  hero: {
    eyebrow: "Fabricantes de sacos PP y laminados flexibles",
    heading: "Impulsando la industria del envase con innovación",
    intro:
      "MARLSBORO Group es un fabricante líder y de confianza de sacos tejidos BOPP, sacos tejidos PP y soluciones de envase flexible. Impulsados por la calidad, la innovación y la satisfacción del cliente, combinamos fabricación avanzada con estrictos estándares de calidad para entregar envases que protegen productos, fortalecen marcas y construyen relaciones duraderas.",
    ctaProducts: "Ver productos",
    ctaQuote: "Solicitar cotización",
  },
  stats: { experience: "Años de experiencia", capacity: "Sacos / año", looms: "Telares", production: "Sacos / año (prod.)" },
  home: {
    about: { eyebrow: "Nosotros", heading: "Excelencia de ingeniería en cada saco", body: "De un negocio de polímeros fundado en 2014 a una fabricación moderna, MARLSBORO Group une maquinaria avanzada y una cultura centrada en las personas." },
    products: { eyebrow: "Lo que fabricamos", heading: "Una gama completa de envases", body: "Envases tejidos y flexibles diseñados para el rendimiento, la protección y el impacto de marca." },
    industries: { eyebrow: "Sectores que atendemos", heading: "Confianza en todos los sectores", body: "Soluciones de envase de precisión para las industrias que mueven el mundo." },
    process: { eyebrow: "Cómo trabajamos", heading: "De la consulta al despacho", body: "Un flujo disciplinado y controlado en calidad detrás de cada pedido." },
    sustainability: { eyebrow: "Sostenibilidad", heading: "Envases con propósito", body: "Materiales reciclables y fabricación responsable, integrados en cada capa." },
    certifications: { eyebrow: "Calidad y cumplimiento", heading: "Construido sobre normas fiables" },
    finalCta: { heading: "Creemos envases que protejan tu producto y tu marca.", body: "Cuéntanos tu necesidad y nuestro equipo responderá en un día hábil." },
  },
  about: { hero: { eyebrow: "Nosotros", heading: "Construido sobre la calidad, impulsado por la innovación", sub: "La historia, los valores y las personas detrás de MARLSBORO Group." } },
  products: { hero: { eyebrow: "Nuestros productos", heading: "Envases diseñados para el rendimiento", sub: "Una gama completa de sacos tejidos y envases flexibles, personalizable para cada sector." }, overviewHeading: "Categorías de producto" },
  industries: { hero: { eyebrow: "Sectores", heading: "Confianza en todos los sectores", sub: "Soluciones de envase de precisión para las industrias que mueven el mundo." }, overviewHeading: "Sectores que atendemos", backToAll: "Todos los sectores" },
  sustainability: { hero: { eyebrow: "Sostenibilidad", heading: "Envases con propósito", sub: "Fabricación responsable para un mejor mañana, sin renunciar al rendimiento." } },
  certifications: { hero: { eyebrow: "Certificaciones", heading: "Calidad verificable", sub: "Normas independientes sustentan nuestra fabricación." } },
  careers: { hero: { eyebrow: "Empleo", heading: "Construye algo que importa", sub: "Crece con un equipo que valora las ideas, la integridad y el impacto." } },
  contact: {
    hero: { eyebrow: "Contacto", heading: "Hablemos de envases", sub: "Envíanos un mensaje y nuestro equipo responderá en un día hábil." },
    detailsHeading: "Contáctanos directamente",
    mapHeading: "Encuéntranos",
    labels: { address: "Dirección", phone: "Teléfono", email: "Correo", website: "Sitio web", linkedin: "LinkedIn" },
    form: { heading: "Enviar una consulta", name: "Nombre completo", company: "Empresa", email: "Correo electrónico", phone: "Teléfono", subject: "Asunto", message: "Mensaje", submit: "Enviar consulta", success: "¡Gracias! Hemos recibido tu consulta. Te responderemos en un día hábil.", again: "Enviar otra consulta" },
  },
  faqs: { hero: { eyebrow: "Preguntas", heading: "Preguntas frecuentes", sub: "Respuestas a las preguntas más habituales." } },
  footer: {
    tagline: "Fabricante de sacos tejidos BOPP, sacos tejidos PP y soluciones de envase flexible.",
    quickLinks: "Enlaces rápidos", explore: "Explorar", getInTouch: "Contáctanos", rights: "Todos los derechos reservados.",
    links: { brochure: "Descargar folleto", careers: "Empleo", certifications: "Certificaciones", sustainability: "Sostenibilidad", faqs: "Preguntas", privacy: "Privacidad", terms: "Términos de uso" },
  },
  notFound: { title: "Página no encontrada", body: "La página que buscas no existe o se ha movido." },
};
