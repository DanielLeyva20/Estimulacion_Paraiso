/**
 * Contenido para buscadores y asistentes de IA (ChatGPT, Perplexity, Claude, Gemini…), generado en el build.
 *
 * La página es una aplicación Angular que se dibuja en el navegador, y esos robots NO ejecutan JavaScript:
 * sin esto solo verían un <app-root> vacío. Aquí se arma un resumen en HTML con lo mismo que dice la página.
 * Los programas y las preguntas frecuentes se leen de los propios archivos de datos de Angular
 * (programas.data.ts y preguntas.data.ts), así que al editarlos el resumen, los datos estructurados
 * (FAQPage) y llms.txt se actualizan solos en el siguiente build. Lo demás (vacaciones, talleres) es corto
 * y fijo, y está escrito abajo.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const RUTA_SECCIONES = 'src/app/secciones';
const LITERAL = /'((?:[^'\\]|\\.)*)'/g;

/** Une todos los textos entre comillas simples de un trozo de código (cadenas partidas con "+"). */
const unirLiterales = (codigo) => [...codigo.matchAll(LITERAL)].map(([, texto]) => texto.replace(/\\'/g, "'")).join('');

const escapar = (texto) => texto.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** Lee programas y preguntas frecuentes de los datos de Angular. Falla fuerte si cambia su forma. */
export function leerContenido(raizWeb) {
  const leer = (ruta) => readFileSync(join(raizWeb, RUTA_SECCIONES, ruta), 'utf8').replace(/\r\n/g, '\n');

  const programas = [
    ...leer('programas/programas.data.ts').matchAll(
      /id:\s*'([^']+)',\s*nombre:\s*'([^']+)',[\s\S]*?descripcion:\s*([\s\S]*?),\s*desarrolla:\s*\[([^\]]*)\]/g
    )
  ].map(([, id, nombre, descripcion, desarrolla]) => ({
    id,
    nombre,
    descripcion: unirLiterales(descripcion),
    desarrolla: [...desarrolla.matchAll(LITERAL)].map(([, texto]) => texto)
  }));

  const preguntas = [
    ...leer('preguntas/preguntas.data.ts').matchAll(
      /pregunta:\s*'((?:[^'\\]|\\.)*)',\s*respuesta:\s*([\s\S]*?)\s*\}/g
    )
  ].map(([, pregunta, respuesta]) => ({ pregunta: pregunta.replace(/\\'/g, "'"), respuesta: unirLiterales(respuesta) }));

  const datosNosotros = leer('nosotros/nosotros.data.ts');
  const anios = /ANIOS_DEL_COLEGIO\s*=\s*(\d+)/.exec(datosNosotros)?.[1];
  const equipo = [...datosNosotros.matchAll(/nombre:\s*'(Miss [^']+)',\s*apellidos:\s*'([^']+)'/g)].map(([, nombre, apellidos]) => `${nombre} ${apellidos}`);

  if (programas.length === 0 || preguntas.length === 0 || !anios || equipo.length === 0) {
    throw new Error(
      'No se pudieron leer programas, preguntas o años del colegio de los archivos *.data.ts. ' +
        `Programas: ${programas.length}, preguntas: ${preguntas.length}, profesoras: ${equipo.length}. ¿Cambió su estructura? Ajusta scripts/contenido-seo.mjs.`
    );
  }
  return { programas, preguntas, equipo, aniosColegio: Number(anios) };
}

const lista = (items) => items.join(', ');

/** "2 de Mayo 256, Imperial 15701, Cañete, Lima, Perú" (la calle y el código postal solo si están configurados). */
const ubicacion = ({ direccion, codigoPostal, localidad, provincia }) =>
  [direccion, [localidad, codigoPostal].filter(Boolean).join(' '), provincia, 'Lima', 'Perú'].filter(Boolean).join(', ');

/** Resumen visible para quien no ejecuta JavaScript. Angular lo reemplaza al arrancar. */
export function resumenEstatico({ negocio }, { programas, preguntas, equipo, aniosColegio }) {
  const whatsapp = `https://wa.me/${negocio.telefono.replace(/\D/g, '')}`;
  const visible = negocio.telefono.replace(/^\+51/, '').replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3');
  return `<main class="sin-js">
      <h1>${escapar(negocio.nombre)} · Estimulación temprana en ${escapar(negocio.localidad)}, ${escapar(negocio.provincia)}</h1>
      <p>${escapar(negocio.nombre)} es un centro de estimulación temprana, nido y talleres para niños de 1 a 2 años en ${escapar(negocio.localidad)}, provincia de ${escapar(negocio.provincia)} (Lima, Perú). Trabaja en grupos pequeños, con espacios pensados para el tamaño y el ritmo de los niños, y con los padres bienvenidos. Lo coordina ${escapar(negocio.directora)}, coordinadora general del centro, profesora y directora del colegio Mi Pequeño Paraíso, con ${aniosColegio} años de trayectoria, junto a las profesoras ${escapar(equipo.join(' y '))}.</p>

      <h2>Programas para niños de 1 a 2 años</h2>
${programas
  .map(
    (p) => `      <h3>${escapar(p.nombre)}</h3>
      <p>${escapar(p.descripcion)}</p>
      <p>Desarrolla: ${escapar(lista(p.desarrolla))}.</p>`
  )
  .join('\n')}

      <h2>Talleres personalizados y temáticos</h2>
      <p>Talleres individuales, en grupo pequeño o junto a mamá o papá, diseñados según la edad, los gustos y lo que necesita cada niño. Cada cierto tiempo el centro arma un taller temático: dinosaurios, campesino y pintura son los últimos.</p>

      <h2>Vacaciones útiles en enero y febrero</h2>
      <p>Programa de verano para niños de 1 a 2 años, en grupos pequeños, con arte, juego y música. Las fechas, horarios y costos de cada temporada se envían por WhatsApp.</p>

      <h2>Preguntas frecuentes</h2>
${preguntas.map((f) => `      <h3>${escapar(f.pregunta)}</h3>\n      <p>${escapar(f.respuesta)}</p>`).join('\n')}

      <h2>Dónde estamos y cómo contactarnos</h2>
      <p>${escapar(ubicacion(negocio))}. Para coordinar una visita, escríbenos por WhatsApp.</p>
      <p><a href="${whatsapp}">Escríbenos por WhatsApp: ${escapar(visible)}</a></p>
    </main>`;
}

/** Preguntas frecuentes como datos estructurados (AEO: respuestas directas para buscadores y asistentes). */
export function preguntasJsonLd(absoluta, { preguntas }) {
  return {
    '@type': 'FAQPage',
    '@id': absoluta('/#preguntas-frecuentes'),
    url: absoluta('/'),
    inLanguage: 'es-PE',
    mainEntity: preguntas.map(({ pregunta, respuesta }) => ({
      '@type': 'Question',
      name: pregunta,
      acceptedAnswer: { '@type': 'Answer', text: respuesta }
    }))
  };
}

/** Servicios del centro y edad a la que se dirigen, para el nodo ChildCare. */
export function serviciosJsonLd({ programas }) {
  return {
    audience: { '@type': 'PeopleAudience', suggestedMinAge: 1, suggestedMaxAge: 2, audienceType: 'Niños de 1 a 2 años' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Programas de Mi Paraíso',
      itemListElement: [
        ...programas.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: p.nombre, description: p.descripcion } })),
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Vacaciones útiles',
            description: 'Programa de verano en enero y febrero para niños de 1 a 2 años, en grupos pequeños.'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Talleres personalizados y temáticos',
            description: 'Talleres individuales, en grupo pequeño o con mamá o papá, y talleres temáticos periódicos.'
          }
        }
      ]
    }
  };
}

/** Robots de IA que se permiten a propósito: el objetivo es que el centro aparezca en sus respuestas. */
const ROBOTS_IA = [
  'GPTBot', // OpenAI: entrenamiento
  'OAI-SearchBot', // OpenAI: búsqueda de ChatGPT
  'ChatGPT-User', // OpenAI: cuando un usuario pide leer la página
  'ClaudeBot', // Anthropic: entrenamiento
  'Claude-SearchBot', // Anthropic: búsqueda
  'Claude-User', // Anthropic: cuando un usuario pide leer la página
  'PerplexityBot', // Perplexity: índice de búsqueda
  'Perplexity-User', // Perplexity: cuando un usuario pide leer la página
  'Google-Extended', // Gemini y Vertex AI
  'Applebot-Extended', // Apple Intelligence
  'Bingbot' // Bing y Copilot
];

export function robotsTxt(sitemapUrl) {
  return `# Se permite todo el sitio, incluidos los robots de buscadores de IA, para que Mi Paraíso aparezca en sus respuestas.
User-agent: *
Allow: /

${ROBOTS_IA.map((robot) => `User-agent: ${robot}`).join('\n')}
Allow: /

Sitemap: ${sitemapUrl}
`;
}

/** llms.txt: guía en Markdown para asistentes de IA (https://llmstxt.org). */
export function llmsTxt({ negocio }, { programas, preguntas, equipo }, absoluta) {
  return `# ${negocio.nombre}

> Centro de estimulación temprana, nido y talleres para niños de 1 a 2 años en ${negocio.localidad}, provincia de ${negocio.provincia} (Lima, Perú). Grupos pequeños, espacios pensados para ellos y padres bienvenidos. Coordinado por ${negocio.directora}, coordinadora general del centro y directora del colegio Mi Pequeño Paraíso, junto a las profesoras ${equipo.join(' y ')}. Atención y consultas por WhatsApp: ${negocio.telefono}.

## Programas
${programas.map((p) => `- [${p.nombre}](${absoluta('/#programas')}): ${p.descripcion}`).join('\n')}

## Más información
- [Espacios del centro](${absoluta('/#espacios')}): rincones de juego y lectura, zona sensorial y patio de juegos.
- [Vacaciones útiles](${absoluta('/#vacaciones')}): programa de enero y febrero para niños de 1 a 2 años.
- [Talleres personalizados y temáticos](${absoluta('/#talleres')}): individuales, en grupo pequeño o con mamá o papá; talleres de dinosaurios, campesino y pintura.
- [Galería de fotos](${absoluta('/#galeria')}): fotos reales del centro y de sus talleres.
- [Quién coordina el centro](${absoluta('/#nosotros')}): ${negocio.directora}, coordinadora general.
- [Matrícula](${absoluta('/#matricula')}): cómo inscribir a tu hijo.
- [Cómo llegar](${absoluta('/#ubicacion')}): ${ubicacion(negocio)}.

## Preguntas frecuentes
${preguntas.map((f) => `- ${f.pregunta} ${f.respuesta}`).join('\n')}
`;
}
