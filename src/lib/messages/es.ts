import { pick } from '../seed';
import type { Messages, FaqT } from './en';

const es: Messages = {
  htmlLang: 'es',
  toWord: 'a',

  chrome: {
    skip: 'Saltar al contenido',
    allConverters: 'Todos los conversores',
    universalConverter: 'Conversor universal',
    toggleTheme: 'Cambiar modo oscuro',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    language: 'Idioma',
    footerWhyHeading: 'Por qué este conversor',
    footerWhy: [
      'Tus archivos nunca salen de tu dispositivo',
      'Sin registro, sin límites, sin marcas de agua',
      'Convierte por lotes y descarga en ZIP',
      'Funciona sin conexión una vez cargada la página',
    ],
    footerPopularHeading: 'Conversiones populares',
    footerSiteHeading: 'Sitio',
    about: 'Acerca de',
    privacy: 'Política de privacidad',
    contact: 'Contacto',
    legal:
      'Todas las conversiones se ejecutan localmente en tu navegador; nunca recibimos, almacenamos ni vemos tus archivos.',
    shortcutsBtn: 'Atajos de teclado',
  },

  shortcuts: {
    title: 'Atajos de teclado',
    intro: 'Controla todo el conversor con el teclado. Los atajos se ignoran al escribir en campos de texto.',
    close: 'Cerrar',
    rows: [
      { keys: 'D', label: 'Cambiar entre modo claro y oscuro' },
      { keys: 'U', label: 'Añadir archivos (abrir el explorador)' },
      { keys: '1 – 6', label: 'Elegir el formato de salida (JPG, PNG, WebP, JPEG, BMP, ICO)' },
      { keys: '+ / −', label: 'Subir o bajar la calidad un 5%' },
      { keys: 'C', label: 'Convertir todos los archivos en cola' },
      { keys: 'Z', label: 'Descargar todo en un ZIP' },
      { keys: 'X', label: 'Vaciar la lista' },
      { keys: '?', label: 'Mostrar u ocultar esta ayuda' },
    ],
  },

  converter: {
    dropTitle: (label) => `Arrastra y suelta ${label} aquí`,
    dropSub: 'o haz clic para explorar. También puedes pegar. Sin límites de archivos.',
    imagesLabel: 'imágenes',
    formatFilesLabel: (name) => `archivos ${name}`,
    lockBadge: 'Tus archivos nunca salen de tu dispositivo',
    convertTo: 'Convertir a',
    quality: 'Calidad',
    clear: 'Vaciar',
    convertAll: 'Convertir todo',
    reconvert: 'Reconvertir todo',
    downloadZip: 'Descargar todo (.zip)',
    zipping: 'Comprimiendo…',
    download: 'Descargar',
    removeFile: 'Quitar archivo',
    queued: 'en cola',
    converting: 'Convirtiendo…',
    statusConverting: (name) => `Convirtiendo ${name}`,
    allFinished: 'Todas las conversiones han terminado.',
    errorDecode: 'No se pudo decodificar esta imagen.',
    errorEncode: (ext) => `Tu navegador no puede codificar ${ext}.`,
    proof:
      'No es solo una promesa: desconecta tu internet y convierte igualmente. Funciona porque no hay ningún servidor al que enviar nada.',
    offlineConfirm:
      'Estás sin conexión y sigue funcionando. Esa es la prueba: estos archivos nunca tocaron internet.',
    techNote: 'Las conversiones se ejecutan en tu dispositivo con WebAssembly. No nos des las gracias, dáselas a tu navegador.',
  },

  home: {
    metaTitle: 'Conversor de imágenes gratis: privado, sin subir (HEIC, WebP, PNG, JPG)',
    metaDescription:
      'Convierte HEIC, WebP, AVIF, PNG, JPG, GIF, BMP, SVG e ICO gratis, todo en tu navegador. Los archivos nunca salen de tu dispositivo. Conversión por lotes, sin límites, sin registro.',
    heroH1: 'Convierte cualquier formato de imagen. En privado.',
    heroSub:
      'HEIC, WebP, AVIF, PNG, JPG y más, convertidos directamente en tu navegador. Tus archivos nunca se suben a ningún sitio.',
    trustHeading: 'Por qué la gente usa este conversor',
    trust: [
      {
        h: 'Sin subidas. Nunca.',
        p: 'Otros conversores envían tus fotos a sus servidores y prometen borrarlas después. Aquí la conversión ocurre en tu navegador, así que no hay nada que borrar: tus archivos nunca salen de tu dispositivo.',
      },
      {
        h: 'Sin límites, sin registro',
        p: 'Convierte un archivo o doscientos. No hay límite de 3 archivos, ni plan de pago, ni marca de agua, ni cuenta. Todo en este sitio es gratis.',
      },
      {
        h: 'Lotes + descarga en ZIP',
        p: 'Suelta una carpeta entera de imágenes, conviértelas todas a la vez y descarga cada resultado en un único ZIP. Sin ir archivo por archivo.',
      },
      {
        h: 'Pruebas, no promesas',
        p: 'Todas las webs dicen «tus archivos nunca salen de tu dispositivo». Comprueba la nuestra: apaga el Wi-Fi y convierte igualmente. Sigue funcionando, porque no hay ningún servidor de por medio.',
      },
    ],
    popularHeading: 'Conversiones populares',
    allN: (n) => `Los ${n} conversores`,
    howHeading: 'Cómo funciona',
    how: [
      { h: 'Añade imágenes', p: 'Arrastra y suelta, pega o explora. Añade todos los archivos que quieras, en cualquier combinación de formatos.' },
      { h: 'Elige un formato', p: 'Elige JPG, PNG, WebP, BMP o ICO, y ajusta la calidad para los formatos con pérdida.' },
      { h: 'Descarga', p: 'Cada archivo se convierte en tu dispositivo en un instante. Guárdalos uno a uno o en un único ZIP.' },
    ],
    formatsHeading: 'Los formatos de imagen, explicados',
    faqHeading: 'Preguntas frecuentes',
    faqs: [
      {
        q: '¿En qué se diferencia de otros conversores de imágenes?',
        a: 'Casi todos los conversores suben tus archivos a un servidor, los convierten allí y te dejan descargar el resultado. Este realiza la conversión dentro de tu navegador, usando tu propio dispositivo, así que tus imágenes nunca se transmiten, almacenan ni nadie las ve. Por eso tampoco hay colas por tamaño ni límites diarios.',
      },
      {
        q: '¿Qué formatos puedo convertir?',
        a: 'Entrada: HEIC, HEIF, WebP, AVIF, PNG, JPG/JPEG, GIF, BMP, SVG e ICO. Salida: JPG, PNG, WebP, BMP e ICO. Cubre las conversiones que la gente realmente necesita, incluidas las fotos HEIC del iPhone y las imágenes web modernas WebP/AVIF.',
      },
      {
        q: '¿Hay límite de tamaño o de número de archivos?',
        a: 'No hay límites fijos. Como la conversión ocurre en tu dispositivo, el único límite práctico es la memoria de tu equipo. Cientos de fotos normales en un mismo lote no son ningún problema.',
      },
      {
        q: '¿Cómo puedo estar seguro de que mis imágenes son privadas?',
        a: 'Carga la página, desconéctate de internet y convierte un archivo. Sigue funcionando, lo que demuestra que no se sube nada. El sitio es estático, sin procesamiento en servidor ni almacenamiento.',
      },
      {
        q: '¿Funciona en mi teléfono?',
        a: 'Sí. Funciona en cualquier navegador moderno de iPhone, Android, tabletas y ordenadores. Las fotos HEIC del iPhone se convierten sin instalar ninguna app.',
      },
      {
        q: '¿Es realmente gratis?',
        a: 'Sí. Sin plan de pago, sin prueba, sin marcas de agua. El sitio se mantiene con una pequeña cantidad de publicidad, que nunca tiene acceso a tus archivos.',
      },
    ],
  },

  hub: {
    metaTitle: 'Todos los conversores de imágenes: cada formato, gratis y privado',
    metaDescription:
      'Todas las conversiones de imágenes del sitio en un solo lugar: HEIC, WebP, AVIF, PNG, JPG, GIF, BMP, SVG e ICO. Gratis y en tu navegador, sin subir nada.',
    h1: 'Todos los conversores de imágenes',
    intro: (n) =>
      `${n} conversiones de formato, todas gratis y ejecutándose por completo en tu navegador: sin subidas, sin registro, sin límites. Elige una conversión abajo, o usa el`,
    universalLinkText: 'conversor universal',
    groupHeading: (name, longName) => `Convertir ${name} (${longName})`,
  },

  pair: {
    title: (from, to) => `Conversor de ${from} a ${to} (gratis, privado, sin subir)`,
    description: (from, to, slug) =>
      pick(
        [
          `Convierte ${from} a ${to} gratis, directamente en tu navegador. Los archivos nunca salen de tu dispositivo: sin subidas, sin registro, sin límites. Convierte por lotes y descarga en ZIP.`,
          `Conversor de ${from} a ${to} gratis que funciona 100% en tu dispositivo. Sin subidas, sin servidores, sin límites. Convierte varios archivos a la vez y descárgalos en un ZIP.`,
        ],
        slug,
      ),
    heroH1: (from, to) => `Convertir ${from} a ${to}`,
    heroSub: (from) =>
      `Gratis, privado e ilimitado. Tus archivos ${from} se convierten en tu navegador y nunca se suben.`,
    introLead: (from, to, slug) =>
      pick(
        [
          `Suelta tus archivos ${from} abajo y recupera archivos ${to} en segundos. A diferencia de casi todos los conversores, este funciona por completo en tu navegador: tus imágenes nunca se suben a un servidor, lo que lo hace privado por diseño y rápido incluso con lotes grandes.`,
          `Esta herramienta gratuita convierte imágenes ${from} a ${to} directamente en tu dispositivo. No hay ningún paso de subida; la conversión ocurre en tu navegador, así que funciona sin conexión una vez cargada la página y tus archivos siguen siendo tuyos.`,
        ],
        slug,
      ),
    stepsHeading: (from, to) => `Cómo convertir ${from} a ${to}`,
    steps: (from, to, lossyTo) => [
      `Añade tus archivos ${from}: arrástralos y suéltalos, pégalos o haz clic en el recuadro para explorar. Puedes añadir todos los que quieras.`,
      `Revisa los ajustes de salida. ${to} viene preseleccionado${lossyTo ? ', y puedes ajustar la barra de calidad si quieres archivos más pequeños' : ''}.`,
      `Pulsa Convertir. Cada archivo se convierte en tu dispositivo en un instante.`,
      `Descarga los archivos uno a uno, o usa «Descargar todo» para obtenerlos en un único ZIP.`,
    ],
    faqsHeading: (from, to) => `Preguntas frecuentes: ${from} a ${to}`,
    faqs: (from, to, slug, flags) => {
      const faqs: FaqT[] = [
        {
          q: `¿Es seguro convertir ${from} a ${to} aquí?`,
          a: `Sí, en el sentido más estricto: tus archivos nunca se suben. La conversión se ejecuta por completo en tu navegador usando el procesador de tu propio dispositivo, así que nada se envía a un servidor, se almacena ni nadie lo ve. Puedes desconectarte de internet tras cargar la página y seguirá funcionando.`,
        },
        {
          q: `¿Puedo convertir varios archivos ${from} a la vez?`,
          a: `Sí. Añade todos los archivos que quieras de una vez; no hay límite de 3 archivos ni plan de pago. Cada archivo se convierte en tu dispositivo, y el botón «Descargar todo» empaqueta cada ${to} convertido en un único ZIP.`,
        },
        {
          q: `¿Este conversor de ${from} a ${to} es realmente gratis?`,
          a: pick(
            [
              'Del todo. No hay plan de pago, ni barrera por tamaño, ni marca de agua, ni cuenta. El sitio se mantiene con una pequeña cantidad de publicidad.',
              'Sí: sin registro, sin marcas de agua, sin tarifas por archivo y sin el truco de «los primeros 3 archivos gratis». La publicidad mantiene el sitio.',
            ],
            slug + 'free',
          ),
        },
        {
          q: `¿Perderé calidad al convertir ${from} a ${to}?`,
          a: flags.lossyTo
            ? `${to} usa compresión con pérdida, por eso hay un ajuste de calidad (90% por defecto) que equilibra fidelidad y tamaño. A partir del 90%, la diferencia es invisible en fotos de uso normal.`
            : `${to} es sin pérdida, así que no se pierde calidad en el paso de codificación. El resultado es una copia fiel, píxel a píxel, del ${from} decodificado.`,
        },
      ];
      if (flags.heicFrom) {
        faqs.push({
          q: `¿Por qué mis fotos ${from} no se abren en Windows o Android?`,
          a: `${from} es el formato de foto por defecto de Apple, y su compatibilidad fuera de los dispositivos Apple es irregular. Convertir a ${to} te da un archivo que se abre en todas partes. En el iPhone también puedes cambiar el ajuste de la cámara a «Más compatible» para tomar fotos en JPG directamente.`,
        });
      }
      if (flags.gifFrom) {
        faqs.push({
          q: '¿Qué pasa con la animación?',
          a: `Convertir un GIF produce un ${to} fijo del primer fotograma. ${to} no admite animación, así que el movimiento no se conserva.`,
        });
      }
      if (flags.icoTo) {
        faqs.push({
          q: '¿De qué tamaño será mi icono ICO?',
          a: 'La imagen se ajusta a un icono de 256×256 píxeles, el tamaño máximo que admite el formato ICO y el que prefieren los navegadores modernos para los favicons. Las fuentes más pequeñas se mantienen a su tamaño original.',
        });
      }
      return faqs;
    },
    relatedHeading: 'Conversores relacionados',
    relatedFrom: (from) => `Convertir ${from} a otro formato`,
    relatedTo: (to) => `Otras formas de obtener ${to}`,
    crumbHome: 'Inicio',
    crumbConverters: 'Conversores',
  },
};

export default es;
