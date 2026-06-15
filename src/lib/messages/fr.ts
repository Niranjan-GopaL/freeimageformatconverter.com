import { pick } from '../seed';
import type { Messages, FaqT } from './en';

const fr: Messages = {
  htmlLang: 'fr',
  toWord: 'en',

  chrome: {
    skip: 'Aller au contenu',
    allConverters: 'Tous les convertisseurs',
    universalConverter: 'Convertisseur universel',
    toggleTheme: 'Basculer le mode sombre',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    language: 'Langue',
    footerWhyHeading: 'Pourquoi ce convertisseur',
    footerWhy: [
      'Vos fichiers ne quittent jamais votre appareil',
      'Sans inscription, sans limites, sans filigrane',
      'Conversion par lots et téléchargement en ZIP',
      'Fonctionne hors ligne une fois la page chargée',
    ],
    footerPopularHeading: 'Conversions populaires',
    footerSiteHeading: 'Site',
    about: 'À propos',
    privacy: 'Politique de confidentialité',
    contact: 'Contact',
    legal:
      'Toutes les conversions s’exécutent localement dans votre navigateur ; nous ne recevons, ne stockons et ne voyons jamais vos fichiers.',
    shortcutsBtn: 'Raccourcis clavier',
  },

  shortcuts: {
    title: 'Raccourcis clavier',
    intro: 'Pilotez tout le convertisseur au clavier. Les raccourcis sont ignorés lorsque vous saisissez du texte.',
    close: 'Fermer',
    rows: [
      { keys: 'D', label: 'Basculer entre mode clair et sombre' },
      { keys: 'U', label: 'Ajouter des fichiers (ouvrir l’explorateur)' },
      { keys: '1 – 6', label: 'Choisir le format de sortie (JPG, PNG, WebP, JPEG, BMP, ICO)' },
      { keys: '+ / −', label: 'Augmenter ou réduire la qualité de 5 %' },
      { keys: 'C', label: 'Convertir tous les fichiers en file d’attente' },
      { keys: 'Z', label: 'Tout télécharger en ZIP' },
      { keys: 'X', label: 'Vider la liste' },
      { keys: '?', label: 'Afficher ou masquer cette aide' },
    ],
  },

  converter: {
    dropTitle: (label) => `Glissez-déposez ${label} ici`,
    dropSub: 'ou cliquez pour parcourir. Le collage fonctionne aussi. Aucune limite de fichiers.',
    imagesLabel: 'des images',
    formatFilesLabel: (name) => `des fichiers ${name}`,
    lockBadge: 'Vos fichiers ne quittent jamais votre appareil',
    convertTo: 'Convertir en',
    quality: 'Qualité',
    clear: 'Vider',
    convertAll: 'Tout convertir',
    reconvert: 'Tout reconvertir',
    downloadZip: 'Tout télécharger (.zip)',
    zipping: 'Compression…',
    download: 'Télécharger',
    removeFile: 'Retirer le fichier',
    queued: 'en attente',
    converting: 'Conversion…',
    statusConverting: (name) => `Conversion de ${name}`,
    allFinished: 'Toutes les conversions sont terminées.',
    errorDecode: 'Impossible de décoder cette image.',
    errorEncode: (ext) => `Votre navigateur ne peut pas encoder le ${ext}.`,
    proof:
      'Pas seulement une promesse : coupez votre connexion et convertissez quand même. Ça marche, car il n’y a aucun serveur à qui envoyer quoi que ce soit.',
    offlineConfirm:
      'Vous êtes hors ligne et ça fonctionne toujours. C’est la preuve : ces fichiers n’ont jamais touché internet.',
    techNote: 'Les conversions s’exécutent sur votre appareil avec WebAssembly. Ne nous remerciez pas, remerciez votre navigateur.',
  },

  home: {
    metaTitle: 'Convertisseur d’images gratuit : privé, sans envoi (HEIC, WebP, PNG, JPG)',
    metaDescription:
      'Convertissez HEIC, WebP, AVIF, PNG, JPG, GIF, BMP, SVG et ICO gratuitement, entièrement dans votre navigateur. Les fichiers ne quittent jamais votre appareil. Conversion par lots, sans limites, sans inscription.',
    heroH1: 'Convertissez n’importe quel format d’image. En privé.',
    heroSub:
      'HEIC, WebP, AVIF, PNG, JPG et plus, convertis directement dans votre navigateur. Vos fichiers ne sont jamais envoyés nulle part.',
    trustHeading: 'Pourquoi les gens utilisent ce convertisseur',
    trust: [
      {
        h: 'Aucun envoi. Jamais.',
        p: 'Les autres convertisseurs envoient vos photos sur leurs serveurs et promettent de les supprimer ensuite. Ici, la conversion a lieu dans votre navigateur : il n’y a donc rien à supprimer, car vos fichiers ne quittent jamais votre appareil.',
      },
      {
        h: 'Sans limites, sans inscription',
        p: 'Convertissez un fichier ou deux cents. Pas de limite à 3 fichiers, pas d’offre payante, pas de filigrane, pas de compte. Tout est gratuit sur ce site.',
      },
      {
        h: 'Lots + téléchargement ZIP',
        p: 'Déposez un dossier entier d’images, convertissez-les toutes d’un coup et téléchargez chaque résultat dans un seul ZIP. Sans cliquer fichier par fichier.',
      },
      {
        h: 'Des preuves, pas des promesses',
        p: 'Tous les autres sites disent « vos fichiers ne quittent jamais votre appareil ». Testez le nôtre : coupez le Wi-Fi et convertissez quand même. Ça marche toujours, car aucun serveur n’intervient.',
      },
    ],
    popularHeading: 'Conversions populaires',
    allN: (n) => `Les ${n} convertisseurs`,
    howHeading: 'Comment ça marche',
    how: [
      { h: 'Ajoutez des images', p: 'Glissez-déposez, collez ou parcourez. Ajoutez autant de fichiers que vous voulez, dans n’importe quel mélange de formats.' },
      { h: 'Choisissez un format', p: 'Choisissez JPG, PNG, WebP, BMP ou ICO, et réglez la qualité pour les formats avec perte.' },
      { h: 'Téléchargez', p: 'Chaque fichier est converti sur votre appareil en un instant. Enregistrez-les un par un ou dans un seul ZIP.' },
    ],
    formatsHeading: 'Les formats d’image, expliqués',
    faqHeading: 'Questions fréquentes',
    faqs: [
      {
        q: 'En quoi est-ce différent des autres convertisseurs d’images ?',
        a: 'Presque tous les convertisseurs envoient vos fichiers sur un serveur, les convertissent là-bas et vous laissent télécharger le résultat. Celui-ci effectue la conversion dans votre navigateur, sur votre propre appareil : vos images ne sont donc jamais transmises, stockées ni vues par qui que ce soit. C’est aussi pour cela qu’il n’y a ni file d’attente liée à la taille ni limite quotidienne.',
      },
      {
        q: 'Quels formats puis-je convertir ?',
        a: 'Entrées : HEIC, HEIF, WebP, AVIF, PNG, JPG/JPEG, GIF, BMP, SVG et ICO. Sorties : JPG, PNG, WebP, BMP et ICO. Cela couvre les conversions dont les gens ont réellement besoin, y compris les photos HEIC d’iPhone et les images web modernes WebP/AVIF.',
      },
      {
        q: 'Y a-t-il une limite de taille ou de nombre de fichiers ?',
        a: 'Aucune limite fixe. Comme la conversion a lieu sur votre appareil, la seule contrainte pratique est sa mémoire. Des centaines de photos ordinaires dans un même lot ne posent aucun problème.',
      },
      {
        q: 'Comment être sûr que mes images restent privées ?',
        a: 'Chargez la page, puis coupez votre connexion et convertissez un fichier. Ça fonctionne toujours, ce qui prouve que rien n’est envoyé. Le site est statique, sans traitement côté serveur ni stockage.',
      },
      {
        q: 'Est-ce que ça marche sur mon téléphone ?',
        a: 'Oui. Cela fonctionne dans tout navigateur moderne sur iPhone, Android, tablettes et ordinateurs. Les photos HEIC directement issues d’un iPhone se convertissent sans installer d’application.',
      },
      {
        q: 'Est-ce vraiment gratuit ?',
        a: 'Oui. Pas d’offre payante, pas d’essai, pas de filigrane. Le site est financé par un peu de publicité, qui n’a jamais accès à vos fichiers.',
      },
    ],
  },

  hub: {
    metaTitle: 'Tous les convertisseurs d’images : chaque format, gratuit et privé',
    metaDescription:
      'Toutes les conversions d’images du site au même endroit : HEIC, WebP, AVIF, PNG, JPG, GIF, BMP, SVG et ICO. Gratuit et dans votre navigateur, sans rien envoyer.',
    h1: 'Tous les convertisseurs d’images',
    intro: (n) =>
      `${n} conversions de format, toutes gratuites et entièrement exécutées dans votre navigateur : sans envoi, sans inscription, sans limites. Choisissez une conversion ci-dessous, ou utilisez le`,
    universalLinkText: 'convertisseur universel',
    groupHeading: (name, longName) => `Convertir le ${name} (${longName})`,
  },

  pair: {
    title: (from, to) => `Convertisseur ${from} en ${to} (gratuit, privé, sans envoi)`,
    description: (from, to, slug) =>
      pick(
        [
          `Convertissez ${from} en ${to} gratuitement, directement dans votre navigateur. Les fichiers ne quittent jamais votre appareil : sans envoi, sans inscription, sans limites. Conversion par lots et téléchargement en ZIP.`,
          `Convertisseur ${from} en ${to} gratuit qui fonctionne à 100 % sur votre appareil. Sans envoi, sans serveurs, sans limites. Convertissez plusieurs fichiers à la fois et récupérez-les en ZIP.`,
        ],
        slug,
      ),
    heroH1: (from, to) => `Convertir ${from} en ${to}`,
    heroSub: (from) =>
      `Gratuit, privé et illimité. Vos fichiers ${from} sont convertis dans votre navigateur et jamais envoyés.`,
    introLead: (from, to, slug) =>
      pick(
        [
          `Déposez vos fichiers ${from} ci-dessous et récupérez des fichiers ${to} en quelques secondes. Contrairement à presque tous les autres convertisseurs, celui-ci fonctionne entièrement dans votre navigateur : vos images ne sont jamais envoyées à un serveur, ce qui le rend privé par conception et rapide même pour de gros lots.`,
          `Cet outil gratuit convertit les images ${from} en ${to} directement sur votre appareil. Il n’y a aucune étape d’envoi ; la conversion a lieu dans votre navigateur, elle fonctionne donc hors ligne une fois la page chargée, et vos fichiers restent les vôtres.`,
        ],
        slug,
      ),
    stepsHeading: (from, to) => `Comment convertir ${from} en ${to}`,
    steps: (from, to, lossyTo) => [
      `Ajoutez vos fichiers ${from} : glissez-déposez-les, collez-les ou cliquez sur la zone pour parcourir. Vous pouvez en ajouter autant que vous voulez.`,
      `Vérifiez les réglages de sortie. ${to} est présélectionné${lossyTo ? ', et vous pouvez ajuster le curseur de qualité pour des fichiers plus petits' : ''}.`,
      `Appuyez sur Convertir. Chaque fichier est converti sur votre appareil en un instant.`,
      `Téléchargez les fichiers un par un, ou utilisez « Tout télécharger » pour les obtenir dans un seul ZIP.`,
    ],
    faqsHeading: (from, to) => `FAQ : ${from} en ${to}`,
    faqs: (from, to, slug, flags) => {
      const faqs: FaqT[] = [
        {
          q: `Est-il sûr de convertir ${from} en ${to} ici ?`,
          a: `Oui, au sens le plus strict : vos fichiers ne sont jamais envoyés. La conversion s’exécute entièrement dans votre navigateur avec le processeur de votre propre appareil : rien n’est envoyé à un serveur, stocké ou vu par qui que ce soit. Vous pouvez couper votre connexion après le chargement de la page et cela fonctionnera toujours.`,
        },
        {
          q: `Puis-je convertir plusieurs fichiers ${from} à la fois ?`,
          a: `Oui. Ajoutez autant de fichiers que vous voulez d’un coup ; pas de limite à 3 fichiers ni d’offre payante. Chaque fichier est converti sur votre appareil, et le bouton « Tout télécharger » regroupe chaque ${to} converti dans un seul ZIP.`,
        },
        {
          q: `Ce convertisseur ${from} en ${to} est-il vraiment gratuit ?`,
          a: pick(
            [
              'Entièrement. Pas d’offre payante, pas de barrière liée à la taille, pas de filigrane, pas de compte. Le site est financé par un peu de publicité.',
              'Oui : sans inscription, sans filigrane, sans frais par fichier et sans l’astuce des « 3 premiers fichiers gratuits ». La publicité fait vivre le site.',
            ],
            slug + 'free',
          ),
        },
        {
          q: `Vais-je perdre en qualité en convertissant ${from} en ${to} ?`,
          a: flags.lossyTo
            ? `${to} utilise une compression avec perte : il y a donc un réglage de qualité (90 % par défaut) qui équilibre fidélité et taille de fichier. À 90 % ou plus, la différence est invisible pour des photos en usage normal.`
            : `${to} est sans perte : aucune qualité n’est perdue lors de l’encodage. Le résultat est une copie fidèle, pixel par pixel, du ${from} décodé.`,
        },
      ];
      if (flags.heicFrom) {
        faqs.push({
          q: `Pourquoi mes photos ${from} ne s’ouvrent-elles pas sur Windows ou Android ?`,
          a: `${from} est le format photo par défaut d’Apple, et sa prise en charge en dehors des appareils Apple est irrégulière. Convertir en ${to} vous donne un fichier qui s’ouvre partout. Sur iPhone, vous pouvez aussi régler l’appareil photo sur « Plus compatible » pour prendre directement des JPG.`,
        });
      }
      if (flags.gifFrom) {
        faqs.push({
          q: 'Qu’advient-il de l’animation ?',
          a: `Convertir un GIF produit un ${to} fixe de la première image. ${to} ne prend pas en charge l’animation, le mouvement ne peut donc pas être conservé.`,
        });
      }
      if (flags.icoTo) {
        faqs.push({
          q: 'Quelle sera la taille de mon icône ICO ?',
          a: 'L’image est ajustée à une icône de 256×256 pixels, la taille maximale du format ICO et celle que préfèrent les navigateurs modernes pour les favicons. Les sources plus petites conservent leur taille d’origine.',
        });
      }
      return faqs;
    },
    relatedHeading: 'Convertisseurs associés',
    relatedFrom: (from) => `Convertir ${from} vers un autre format`,
    relatedTo: (to) => `Autres façons d’obtenir du ${to}`,
    crumbHome: 'Accueil',
    crumbConverters: 'Convertisseurs',
  },
};

export default fr;
