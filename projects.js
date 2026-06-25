/* =====================================================================
   PROYECTOS DEL PORTAFOLIO
   ---------------------------------------------------------------------
   Esta es la ÚNICA lista que necesitas editar para agregar, quitar o
   actualizar proyectos. El portafolio se dibuja solo a partir de aquí.

   Para AGREGAR un proyecto nuevo: copia un bloque { ... } y pégalo
   dentro del arreglo. El orden de la lista es el orden en pantalla.

   Campos de cada proyecto:
     title  → nombre que se muestra (obligatorio)
     desc   → 1–2 frases describiéndolo (obligatorio)
     tags   → lista de tecnologías o etiquetas (["HTML", "CSS", ...])
     url    → enlace al sitio PUBLICADO. Déjalo "" mientras no esté
              online; cuando lo subas a Netlify/Vercel/etc. pega aquí
              la dirección y la tarjeta mostrará el botón "Ver sitio".
     repo   → (opcional) enlace al repositorio en GitHub. "" si no aplica.
     status → texto que se muestra cuando NO hay url (ej. "En preparación").
   ===================================================================== */

window.PORTFOLIO_PROJECTS = [
  {
    title: "Antümalen Pets",
    desc: "Sitio de tienda de mascotas y restaurante en San Clemente, con dos modos intercambiables desde el header y carrito que arma el pedido por WhatsApp.",
    tags: ["Next.js 16", "React 19", "Tailwind 4"],
    url: "https://antumalen.vercel.app/estudio.html",
    repo: "",
    status: "En preparación"
  },
  {
    title: "Café Tsiluba",
    desc: "Sitio web para cafetería construido con Next.js, enfocado en presentación de carta y experiencia de marca.",
    tags: ["Next.js", "React", "TypeScript"],
    url: "https://cafe-tsiluba.vercel.app/",
    repo: "",
    status: "En preparación"
  },
  {
    title: "Cony Beauty Studio",
    desc: "Landing tipo vitrina de catálogo para estudio de belleza, con estimador de uñas y contacto directo por WhatsApp.",
    tags: ["HTML", "Tailwind", "JS vanilla"],
    url: "https://coni-omega.vercel.app/",
    repo: "",
    status: "En preparación"
  },
  {
    title: "Florería Jardín de Amor",
    desc: "Landing de catálogo con carrito y pedido por WhatsApp para una florería. Sitio estático, sin build ni dependencias.",
    tags: ["HTML", "CSS", "JavaScript"],
    url: "https://jardin-del-amor.vercel.app/estudio.html",
    repo: "",
    status: "En preparación"
  },
  {
    title: "Magic Beauty",
    desc: "Landing de servicios para salón de belleza y barbería en San Miguel, Santiago, con reserva y contacto por WhatsApp.",
    tags: ["HTML", "Tailwind", "JS vanilla"],
    url: "https://magic-beauty-alpha.vercel.app/",
    repo: "",
    status: "En preparación"
  },
  {
    title: "Muebles Q's",
    desc: "Landing de catálogo de muebles con cotización directa por WhatsApp. Estática, liviana y fácil de publicar en cualquier hosting.",
    tags: ["HTML", "CSS"],
    url: "https://qmuebles.vercel.app/",
    repo: "",
    status: "En preparación"
  }
];
