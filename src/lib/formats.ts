/**
 * Image format model. Everything the converter and the pSEO pages know about
 * each format lives here: how to decode it (browser-native vs WASM), whether
 * we can encode it, and the editorial copy used on format pages.
 */

import type { Locale } from './i18n';

export type Decode = 'native' | 'heic' | 'svg';
export type Encode = 'canvas' | 'bmp' | 'ico';

export interface Format {
  id: string;
  /** Output file extension. */
  ext: string;
  name: string;
  longName: string;
  mime: string;
  decode?: Decode;
  encode?: Encode;
  /** ~60-100 word "what is this format" blurb for SEO pages. */
  blurb: string;
  /** When you'd convert AWAY from / TO this format. */
  why: string;
}

export const FORMATS: Record<string, Format> = {
  jpg: {
    id: 'jpg',
    ext: 'jpg',
    name: 'JPG',
    longName: 'JPEG image',
    mime: 'image/jpeg',
    decode: 'native',
    encode: 'canvas',
    blurb:
      'JPG (or JPEG, for Joint Photographic Experts Group) is the most widely supported image format in the world. It uses lossy compression tuned for photographs, which keeps file sizes small at the cost of some fine detail. Every browser, app, website, and government upload form on the planet accepts it.',
    why: 'Convert to JPG when you need a file that works absolutely everywhere: email attachments, web uploads, office documents, and forms that reject anything else.',
  },
  jpeg: {
    id: 'jpeg',
    ext: 'jpeg',
    name: 'JPEG',
    longName: 'JPEG image',
    mime: 'image/jpeg',
    decode: 'native',
    encode: 'canvas',
    blurb:
      'JPEG and JPG are the exact same format; the three-letter "JPG" spelling survives from old Windows systems that only allowed three-character file extensions. Some upload forms are strict about which spelling of the extension they accept, which is why people still convert between the two.',
    why: 'Convert to a .jpeg extension when a picky upload form demands it. The image data does not need to change, only the encoding container and the file name.',
  },
  png: {
    id: 'png',
    ext: 'png',
    name: 'PNG',
    longName: 'PNG image',
    mime: 'image/png',
    decode: 'native',
    encode: 'canvas',
    blurb:
      'PNG (Portable Network Graphics) is a lossless format with full transparency support. Screenshots, logos, charts, and any image with sharp edges or text stay pixel-perfect in PNG, and the alpha channel makes it the standard for graphics layered over other content.',
    why: 'Convert to PNG when you need transparency, when the image contains text or sharp lines, or when you cannot afford any compression artifacts at all.',
  },
  webp: {
    id: 'webp',
    ext: 'webp',
    name: 'WebP',
    longName: 'WebP image',
    mime: 'image/webp',
    decode: 'native',
    encode: 'canvas',
    blurb:
      'WebP is a modern format developed by Google that compresses 25-35% smaller than JPG at the same visual quality and also supports transparency and animation. The web loves it; older software often does not, which is why "webp to jpg" and "webp to png" are some of the most searched conversions on the internet.',
    why: 'Convert to WebP to make website images dramatically smaller. Convert away from WebP when an app, marketplace, or older program refuses to open it.',
  },
  heic: {
    id: 'heic',
    ext: 'heic',
    name: 'HEIC',
    longName: 'HEIC photo (iPhone)',
    mime: 'image/heic',
    decode: 'heic',
    blurb:
      'HEIC (High Efficiency Image Container) is the format iPhones and iPads have used by default since iOS 11. It stores photos at roughly half the size of an equivalent JPG, but support outside the Apple ecosystem is patchy: many Windows apps, websites, and upload forms simply cannot open it.',
    why: 'Convert HEIC photos whenever you need to share them outside Apple devices: Windows PCs, Android phones, web forms, printing services, and most office software all prefer JPG or PNG.',
  },
  heif: {
    id: 'heif',
    ext: 'heif',
    name: 'HEIF',
    longName: 'HEIF image',
    mime: 'image/heif',
    decode: 'heic',
    blurb:
      'HEIF (High Efficiency Image File Format) is the standard behind Apple’s HEIC files; the two extensions are used almost interchangeably. It packs excellent quality into very small files using HEVC compression, but like HEIC it is poorly supported outside recent Apple and Android devices.',
    why: 'Convert HEIF files to JPG or PNG before uploading them anywhere, sending them to Windows users, or opening them in software released before 2018.',
  },
  avif: {
    id: 'avif',
    ext: 'avif',
    name: 'AVIF',
    longName: 'AVIF image',
    mime: 'image/avif',
    decode: 'native',
    blurb:
      'AVIF is the newest mainstream image format, built on the AV1 video codec. It beats even WebP on compression and supports HDR, wide color, and transparency. Browsers added support between 2020 and 2023, but desktop software and upload forms still routinely reject it.',
    why: 'Convert AVIF to JPG or PNG when a program or website cannot open it; AVIF is excellent for serving images, less so for exchanging them.',
  },
  gif: {
    id: 'gif',
    ext: 'gif',
    name: 'GIF',
    longName: 'GIF image',
    mime: 'image/gif',
    decode: 'native',
    blurb:
      'GIF is a 1987-vintage format limited to 256 colors per frame, kept alive entirely by animation. For still images it is obsolete: PNG is sharper and smaller, and JPG handles photos far better. Converting a GIF extracts its first frame as a still image.',
    why: 'Convert a GIF to PNG or JPG when you want a still frame, a smaller file, or full color depth. (Animation is not preserved; you get the first frame.)',
  },
  bmp: {
    id: 'bmp',
    ext: 'bmp',
    name: 'BMP',
    longName: 'Bitmap image',
    mime: 'image/bmp',
    decode: 'native',
    encode: 'bmp',
    blurb:
      'BMP (Windows Bitmap) stores images with no compression at all, which makes files enormous: a 12-megapixel photo is ~36 MB as BMP versus ~3 MB as JPG. A few legacy Windows programs, embedded systems, and printing workflows still demand it.',
    why: 'Convert to BMP only when a legacy program insists on it. Convert away from BMP to shrink huge files into something practical to store and share.',
  },
  svg: {
    id: 'svg',
    ext: 'svg',
    name: 'SVG',
    longName: 'SVG vector image',
    mime: 'image/svg+xml',
    decode: 'svg',
    blurb:
      'SVG (Scalable Vector Graphics) describes images as shapes and curves instead of pixels, so logos and icons stay perfectly crisp at any size. Many apps and upload forms only accept raster formats, which is when an SVG needs to be rendered out to PNG or JPG at a fixed resolution.',
    why: 'Convert SVG to PNG when you need transparency preserved at a fixed size, or to JPG for photographic contexts. We render at high resolution so the result stays sharp.',
  },
  ico: {
    id: 'ico',
    ext: 'ico',
    name: 'ICO',
    longName: 'ICO icon',
    mime: 'image/x-icon',
    decode: 'native',
    encode: 'ico',
    blurb:
      'ICO is the Windows icon format, best known today as the container for website favicons. An ICO file holds an image at up to 256×256 pixels. Browsers can display ICO files, but almost nothing else edits them, so converting in and out of ICO is a common chore for developers and designers.',
    why: 'Convert to ICO to make a favicon or a Windows app icon from a PNG or JPG. We fit the image into a 256×256 icon automatically.',
  },
};

/** Formats the converter accepts as input. */
export const INPUT_IDS = ['heic', 'heif', 'webp', 'avif', 'png', 'jpg', 'jpeg', 'gif', 'bmp', 'svg', 'ico'];

/** Formats the converter can encode to, in menu order. */
export const TARGET_IDS = ['jpg', 'png', 'webp', 'jpeg', 'bmp', 'ico'];

export interface Pair {
  from: Format;
  to: Format;
  slug: string;
}

/**
 * Every from->to conversion page. Same-format pairs are excluded except
 * jpg<->jpeg, which people genuinely search for (extension renames).
 */
export function allPairs(): Pair[] {
  const pairs: Pair[] = [];
  for (const f of INPUT_IDS) {
    for (const t of TARGET_IDS) {
      if (f === t) continue;
      const from = FORMATS[f];
      const to = FORMATS[t];
      pairs.push({ from, to, slug: `${f}-to-${t}` });
    }
  }
  return pairs;
}

export function pairFor(slug: string): Pair | undefined {
  return allPairs().find((p) => p.slug === slug);
}

/** File-picker accept attribute for a given input format (or all inputs). */
export function acceptFor(from?: Format): string {
  if (!from) {
    return INPUT_IDS.map((id) => `.${id}`).join(',') + ',image/*';
  }
  // HEIC/HEIF browsers often report no mime; extension matching is reliable.
  const twins: Record<string, string[]> = {
    heic: ['.heic', '.heif'],
    heif: ['.heif', '.heic'],
    jpg: ['.jpg', '.jpeg'],
    jpeg: ['.jpeg', '.jpg'],
  };
  return (twins[from.id] ?? [`.${from.ext}`]).join(',');
}

export function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

/* ---------------------------------------------------------------------------
 * Localised format copy. The English blurb/why live on FORMATS above; other
 * locales get a concise, fully-native summary so no page is half-translated.
 * ------------------------------------------------------------------------- */

export interface FormatCopy {
  longName: string;
  blurb: string;
  why: string;
}

export const FORMAT_I18N: Record<string, Record<string, FormatCopy>> = {
  es: {
    jpg: { longName: 'imagen JPEG', blurb: 'JPG (o JPEG) es el formato de imagen más compatible del mundo. Usa compresión con pérdida pensada para fotografías, manteniendo los archivos pequeños a costa de algo de detalle fino.', why: 'Convierte a JPG cuando necesites un archivo que funcione en todas partes: correos, formularios web y documentos de oficina.' },
    jpeg: { longName: 'imagen JPEG', blurb: 'JPEG y JPG son exactamente el mismo formato; la extensión de tres letras «JPG» viene de los antiguos sistemas Windows. Algunos formularios son estrictos con la variante que aceptan.', why: 'Convierte a la extensión .jpeg cuando un formulario exigente lo pida; los datos de la imagen no cambian.' },
    png: { longName: 'imagen PNG', blurb: 'PNG es un formato sin pérdida con soporte completo de transparencia. Capturas, logotipos y gráficos con bordes nítidos o texto se mantienen perfectos.', why: 'Convierte a PNG cuando necesites transparencia o cuando la imagen tenga texto o líneas nítidas.' },
    webp: { longName: 'imagen WebP', blurb: 'WebP, de Google, comprime un 25-35% más que JPG con la misma calidad y admite transparencia y animación. La web lo adora; el software antiguo a menudo no.', why: 'Convierte a WebP para aligerar imágenes web; conviértelo a otro formato cuando una app antigua no lo abra.' },
    heic: { longName: 'foto HEIC (iPhone)', blurb: 'HEIC es el formato que los iPhone y iPad usan por defecto desde iOS 11. Ocupa la mitad que un JPG equivalente, pero fuera del ecosistema Apple su compatibilidad es irregular.', why: 'Convierte fotos HEIC siempre que quieras compartirlas fuera de dispositivos Apple: PC con Windows, Android o formularios web.' },
    heif: { longName: 'imagen HEIF', blurb: 'HEIF es el estándar tras los archivos HEIC de Apple; ambas extensiones se usan casi indistintamente. Ofrece gran calidad en archivos muy pequeños, pero con poco soporte fuera de dispositivos recientes.', why: 'Convierte archivos HEIF a JPG o PNG antes de subirlos o de abrirlos en software antiguo.' },
    avif: { longName: 'imagen AVIF', blurb: 'AVIF es el formato de imagen más nuevo, basado en el códec de vídeo AV1. Supera incluso a WebP en compresión, pero muchos programas y formularios aún lo rechazan.', why: 'Convierte AVIF a JPG o PNG cuando un programa o una web no pueda abrirlo.' },
    gif: { longName: 'imagen GIF', blurb: 'GIF es un formato de 1987 limitado a 256 colores por fotograma, mantenido vivo por la animación. Para imágenes fijas está obsoleto. Al convertirlo se extrae su primer fotograma.', why: 'Convierte un GIF a PNG o JPG cuando quieras un fotograma fijo, un archivo más pequeño o color completo.' },
    bmp: { longName: 'imagen de mapa de bits', blurb: 'BMP (mapa de bits de Windows) guarda las imágenes sin compresión, por lo que los archivos son enormes. Algunos programas heredados de Windows todavía lo exigen.', why: 'Convierte a BMP solo si un programa heredado lo exige; conviértelo a otro formato para reducir archivos enormes.' },
    svg: { longName: 'imagen vectorial SVG', blurb: 'SVG describe las imágenes como formas y curvas en lugar de píxeles, así que logotipos e iconos se mantienen nítidos a cualquier tamaño. Muchas apps solo aceptan formatos de píxeles.', why: 'Convierte SVG a PNG para conservar la transparencia a un tamaño fijo, o a JPG para contextos fotográficos.' },
    ico: { longName: 'icono ICO', blurb: 'ICO es el formato de iconos de Windows, hoy conocido como contenedor de favicons. Guarda una imagen de hasta 256×256 píxeles.', why: 'Convierte a ICO para crear un favicon o un icono de aplicación de Windows a partir de un PNG o JPG.' },
  },
  fr: {
    jpg: { longName: 'image JPEG', blurb: 'Le JPG (ou JPEG) est le format d’image le plus compatible au monde. Il utilise une compression avec perte pensée pour les photos, qui garde des fichiers légers au prix de quelques détails fins.', why: 'Convertissez en JPG quand il vous faut un fichier qui marche partout : e-mails, formulaires web, documents bureautiques.' },
    jpeg: { longName: 'image JPEG', blurb: 'JPEG et JPG sont exactement le même format ; l’extension à trois lettres « JPG » vient des anciens systèmes Windows. Certains formulaires sont stricts sur la variante acceptée.', why: 'Convertissez vers l’extension .jpeg quand un formulaire pointilleux l’exige ; les données de l’image ne changent pas.' },
    png: { longName: 'image PNG', blurb: 'Le PNG est un format sans perte avec prise en charge complète de la transparence. Captures d’écran, logos et graphiques aux bords nets ou avec du texte restent parfaits.', why: 'Convertissez en PNG quand il vous faut de la transparence ou que l’image contient du texte ou des lignes nettes.' },
    webp: { longName: 'image WebP', blurb: 'Le WebP, de Google, compresse 25 à 35 % de plus que le JPG à qualité égale et gère transparence et animation. Le web l’adore ; les vieux logiciels souvent non.', why: 'Convertissez en WebP pour alléger les images web ; convertissez-le ailleurs quand une vieille appli refuse de l’ouvrir.' },
    heic: { longName: 'photo HEIC (iPhone)', blurb: 'Le HEIC est le format utilisé par défaut par les iPhone et iPad depuis iOS 11. Il occupe environ la moitié d’un JPG équivalent, mais sa prise en charge hors écosystème Apple est irrégulière.', why: 'Convertissez vos photos HEIC dès que vous voulez les partager hors des appareils Apple : PC Windows, Android, formulaires web.' },
    heif: { longName: 'image HEIF', blurb: 'Le HEIF est la norme derrière les fichiers HEIC d’Apple ; les deux extensions s’emploient presque indifféremment. Il offre une excellente qualité en très petits fichiers, mais reste mal pris en charge ailleurs.', why: 'Convertissez les fichiers HEIF en JPG ou PNG avant de les envoyer ou de les ouvrir dans un vieux logiciel.' },
    avif: { longName: 'image AVIF', blurb: 'L’AVIF est le format d’image le plus récent, fondé sur le codec vidéo AV1. Il bat même le WebP en compression, mais beaucoup de logiciels et de formulaires le refusent encore.', why: 'Convertissez l’AVIF en JPG ou PNG quand un programme ou un site ne peut pas l’ouvrir.' },
    gif: { longName: 'image GIF', blurb: 'Le GIF est un format de 1987 limité à 256 couleurs par image, maintenu en vie par l’animation. Pour les images fixes il est obsolète. Le convertir extrait sa première image.', why: 'Convertissez un GIF en PNG ou JPG pour obtenir une image fixe, un fichier plus léger ou des couleurs complètes.' },
    bmp: { longName: 'image bitmap', blurb: 'Le BMP (bitmap Windows) stocke les images sans aucune compression, d’où des fichiers énormes. Quelques vieux programmes Windows l’exigent encore.', why: 'Ne convertissez en BMP que si un vieux programme l’impose ; convertissez-le ailleurs pour réduire des fichiers énormes.' },
    svg: { longName: 'image vectorielle SVG', blurb: 'Le SVG décrit les images par des formes et des courbes plutôt que des pixels, donc logos et icônes restent nets à toute taille. Beaucoup d’applis n’acceptent que des formats matriciels.', why: 'Convertissez le SVG en PNG pour garder la transparence à une taille fixe, ou en JPG pour les contextes photo.' },
    ico: { longName: 'icône ICO', blurb: 'L’ICO est le format d’icône de Windows, surtout connu aujourd’hui comme conteneur des favicons. Il contient une image jusqu’à 256×256 pixels.', why: 'Convertissez en ICO pour créer un favicon ou une icône d’application Windows à partir d’un PNG ou JPG.' },
  },
  de: {
    jpg: { longName: 'JPEG-Bild', blurb: 'JPG (oder JPEG) ist das am breitesten unterstützte Bildformat der Welt. Es nutzt verlustbehaftete Kompression für Fotos, die Dateien klein hält, auf Kosten feiner Details.', why: 'Wandle in JPG um, wenn du eine Datei brauchst, die überall funktioniert: E-Mails, Web-Formulare, Office-Dokumente.' },
    jpeg: { longName: 'JPEG-Bild', blurb: 'JPEG und JPG sind genau dasselbe Format; die dreistellige Endung „JPG“ stammt aus alten Windows-Systemen. Manche Formulare sind wählerisch, welche Variante sie akzeptieren.', why: 'Wandle in die Endung .jpeg um, wenn ein pingeliges Formular es verlangt; die Bilddaten ändern sich nicht.' },
    png: { longName: 'PNG-Bild', blurb: 'PNG ist ein verlustfreies Format mit voller Transparenzunterstützung. Screenshots, Logos und Grafiken mit scharfen Kanten oder Text bleiben pixelgenau.', why: 'Wandle in PNG um, wenn du Transparenz brauchst oder das Bild Text oder scharfe Linien enthält.' },
    webp: { longName: 'WebP-Bild', blurb: 'WebP von Google komprimiert bei gleicher Qualität 25-35 % stärker als JPG und unterstützt Transparenz und Animation. Das Web liebt es; alte Software oft nicht.', why: 'Wandle in WebP um, um Webbilder zu verkleinern; wandle es zurück, wenn eine alte App es nicht öffnet.' },
    heic: { longName: 'HEIC-Foto (iPhone)', blurb: 'HEIC ist das Format, das iPhones und iPads seit iOS 11 standardmäßig nutzen. Es belegt etwa halb so viel wie ein gleichwertiges JPG, wird aber außerhalb der Apple-Welt uneinheitlich unterstützt.', why: 'Wandle HEIC-Fotos um, wann immer du sie außerhalb von Apple-Geräten teilen willst: Windows-PCs, Android, Web-Formulare.' },
    heif: { longName: 'HEIF-Bild', blurb: 'HEIF ist der Standard hinter Apples HEIC-Dateien; beide Endungen werden fast synonym verwendet. Es bietet hervorragende Qualität in sehr kleinen Dateien, wird aber anderswo schlecht unterstützt.', why: 'Wandle HEIF-Dateien in JPG oder PNG um, bevor du sie hochlädst oder in alter Software öffnest.' },
    avif: { longName: 'AVIF-Bild', blurb: 'AVIF ist das neueste gängige Bildformat, basierend auf dem AV1-Videocodec. Es schlägt sogar WebP bei der Kompression, wird aber von vielen Programmen und Formularen noch abgelehnt.', why: 'Wandle AVIF in JPG oder PNG um, wenn ein Programm oder eine Website es nicht öffnen kann.' },
    gif: { longName: 'GIF-Bild', blurb: 'GIF ist ein Format von 1987, begrenzt auf 256 Farben pro Frame und nur durch Animation am Leben gehalten. Für Standbilder ist es veraltet. Beim Umwandeln wird das erste Frame entnommen.', why: 'Wandle ein GIF in PNG oder JPG um, wenn du ein Standbild, eine kleinere Datei oder volle Farbtiefe willst.' },
    bmp: { longName: 'Bitmap-Bild', blurb: 'BMP (Windows-Bitmap) speichert Bilder ganz ohne Kompression, daher werden Dateien riesig. Einige alte Windows-Programme verlangen es noch.', why: 'Wandle nur in BMP um, wenn ein altes Programm darauf besteht; wandle es zurück, um riesige Dateien zu verkleinern.' },
    svg: { longName: 'SVG-Vektorbild', blurb: 'SVG beschreibt Bilder als Formen und Kurven statt als Pixel, daher bleiben Logos und Symbole in jeder Größe gestochen scharf. Viele Apps akzeptieren nur Rasterformate.', why: 'Wandle SVG in PNG um, um Transparenz in fester Größe zu erhalten, oder in JPG für fotografische Zwecke.' },
    ico: { longName: 'ICO-Symbol', blurb: 'ICO ist das Windows-Symbolformat, heute vor allem als Container für Favicons bekannt. Es enthält ein Bild bis 256×256 Pixel.', why: 'Wandle in ICO um, um aus einem PNG oder JPG ein Favicon oder ein Windows-App-Symbol zu erstellen.' },
  },
  pt: {
    jpg: { longName: 'imagem JPEG', blurb: 'O JPG (ou JPEG) é o formato de imagem mais compatível do mundo. Usa compressão com perda pensada para fotos, mantendo arquivos pequenos ao custo de algum detalhe fino.', why: 'Converta para JPG quando precisar de um arquivo que funcione em qualquer lugar: e-mails, formulários web, documentos de escritório.' },
    jpeg: { longName: 'imagem JPEG', blurb: 'JPEG e JPG são exatamente o mesmo formato; a extensão de três letras «JPG» vem dos antigos sistemas Windows. Alguns formulários são rígidos sobre qual variante aceitam.', why: 'Converta para a extensão .jpeg quando um formulário exigente pedir; os dados da imagem não mudam.' },
    png: { longName: 'imagem PNG', blurb: 'O PNG é um formato sem perda com suporte total a transparência. Capturas de tela, logotipos e gráficos com bordas nítidas ou texto ficam perfeitos.', why: 'Converta para PNG quando precisar de transparência ou quando a imagem tiver texto ou linhas nítidas.' },
    webp: { longName: 'imagem WebP', blurb: 'O WebP, do Google, comprime 25-35% mais que o JPG com a mesma qualidade e suporta transparência e animação. A web adora; softwares antigos muitas vezes não.', why: 'Converta para WebP para deixar imagens web mais leves; converta-o de volta quando um app antigo não abrir.' },
    heic: { longName: 'foto HEIC (iPhone)', blurb: 'O HEIC é o formato que iPhones e iPads usam por padrão desde o iOS 11. Ocupa cerca de metade de um JPG equivalente, mas o suporte fora do ecossistema Apple é irregular.', why: 'Converta fotos HEIC sempre que quiser compartilhá-las fora de dispositivos Apple: PCs com Windows, Android, formulários web.' },
    heif: { longName: 'imagem HEIF', blurb: 'O HEIF é o padrão por trás dos arquivos HEIC da Apple; as duas extensões são usadas quase como sinônimos. Oferece ótima qualidade em arquivos muito pequenos, mas com pouco suporte em outros lugares.', why: 'Converta arquivos HEIF para JPG ou PNG antes de enviá-los ou de abri-los em software antigo.' },
    avif: { longName: 'imagem AVIF', blurb: 'O AVIF é o formato de imagem mais novo, baseado no codec de vídeo AV1. Supera até o WebP em compressão, mas muitos programas e formulários ainda o rejeitam.', why: 'Converta AVIF para JPG ou PNG quando um programa ou site não conseguir abri-lo.' },
    gif: { longName: 'imagem GIF', blurb: 'O GIF é um formato de 1987 limitado a 256 cores por quadro, mantido vivo pela animação. Para imagens estáticas está obsoleto. Convertê-lo extrai o primeiro quadro.', why: 'Converta um GIF para PNG ou JPG quando quiser um quadro estático, um arquivo menor ou cor completa.' },
    bmp: { longName: 'imagem bitmap', blurb: 'O BMP (bitmap do Windows) guarda imagens sem nenhuma compressão, por isso os arquivos ficam enormes. Alguns programas antigos do Windows ainda o exigem.', why: 'Converta para BMP apenas se um programa antigo exigir; converta-o de volta para reduzir arquivos enormes.' },
    svg: { longName: 'imagem vetorial SVG', blurb: 'O SVG descreve imagens como formas e curvas em vez de pixels, então logotipos e ícones ficam nítidos em qualquer tamanho. Muitos apps só aceitam formatos de pixel.', why: 'Converta SVG para PNG para preservar a transparência em um tamanho fixo, ou para JPG em contextos fotográficos.' },
    ico: { longName: 'ícone ICO', blurb: 'O ICO é o formato de ícone do Windows, hoje conhecido como contêiner de favicons. Guarda uma imagem de até 256×256 pixels.', why: 'Converta para ICO para criar um favicon ou ícone de aplicativo do Windows a partir de um PNG ou JPG.' },
  },
};

/** Format copy for a locale: English from FORMATS, others from FORMAT_I18N. */
export function formatCopy(locale: Locale, id: string): FormatCopy {
  const f = FORMATS[id];
  if (locale === 'en' || !FORMAT_I18N[locale]?.[id]) {
    return { longName: f.longName, blurb: f.blurb, why: f.why };
  }
  return FORMAT_I18N[locale][id];
}
