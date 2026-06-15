import { pick } from '../seed';
import type { Messages, FaqT } from './en';

const de: Messages = {
  htmlLang: 'de',
  toWord: 'in',

  chrome: {
    skip: 'Zum Inhalt springen',
    allConverters: 'Alle Konverter',
    universalConverter: 'Universal-Konverter',
    toggleTheme: 'Dunkelmodus umschalten',
    openMenu: 'Menü öffnen',
    closeMenu: 'Menü schließen',
    language: 'Sprache',
    footerWhyHeading: 'Warum dieser Konverter',
    footerWhy: [
      'Deine Dateien verlassen nie dein Gerät',
      'Ohne Anmeldung, ohne Limits, ohne Wasserzeichen',
      'Stapelweise konvertieren und als ZIP herunterladen',
      'Funktioniert offline, sobald die Seite geladen ist',
    ],
    footerPopularHeading: 'Beliebte Umwandlungen',
    footerSiteHeading: 'Seite',
    about: 'Über uns',
    privacy: 'Datenschutz',
    contact: 'Kontakt',
    legal:
      'Alle Umwandlungen laufen lokal in deinem Browser; wir empfangen, speichern oder sehen deine Dateien nie.',
    shortcutsBtn: 'Tastenkürzel',
  },

  shortcuts: {
    title: 'Tastenkürzel',
    intro: 'Steuere den gesamten Konverter per Tastatur. Beim Tippen in Textfelder werden Kürzel ignoriert.',
    close: 'Schließen',
    rows: [
      { keys: 'D', label: 'Zwischen hellem und dunklem Modus wechseln' },
      { keys: 'U', label: 'Dateien hinzufügen (Dateiauswahl öffnen)' },
      { keys: '1 – 6', label: 'Ausgabeformat wählen (JPG, PNG, WebP, JPEG, BMP, ICO)' },
      { keys: '+ / −', label: 'Qualität um 5 % erhöhen oder senken' },
      { keys: 'C', label: 'Alle Dateien in der Warteschlange umwandeln' },
      { keys: 'Z', label: 'Alle als ZIP herunterladen' },
      { keys: 'X', label: 'Liste leeren' },
      { keys: '?', label: 'Diese Hilfe ein- oder ausblenden' },
    ],
  },

  converter: {
    dropTitle: (label) => `${label} hierher ziehen und ablegen`,
    dropSub: 'oder klicken, um zu durchsuchen. Einfügen geht auch. Keine Dateilimits.',
    imagesLabel: 'Bilder',
    formatFilesLabel: (name) => `${name}-Dateien`,
    lockBadge: 'Deine Dateien verlassen nie dein Gerät',
    convertTo: 'Umwandeln in',
    quality: 'Qualität',
    clear: 'Leeren',
    convertAll: 'Alle umwandeln',
    reconvert: 'Alle erneut umwandeln',
    downloadZip: 'Alle herunterladen (.zip)',
    zipping: 'Wird gepackt…',
    download: 'Herunterladen',
    removeFile: 'Datei entfernen',
    queued: 'in Warteschlange',
    converting: 'Wird umgewandelt…',
    statusConverting: (name) => `${name} wird umgewandelt`,
    allFinished: 'Alle Umwandlungen abgeschlossen.',
    errorDecode: 'Dieses Bild konnte nicht dekodiert werden.',
    errorEncode: (ext) => `Dein Browser kann ${ext} nicht kodieren.`,
    proof:
      'Kein bloßes Versprechen: Schalte dein Internet ab und wandle trotzdem um. Es funktioniert, weil es keinen Server gibt, an den etwas gesendet werden könnte.',
    offlineConfirm:
      'Du bist offline und es funktioniert weiterhin. Das ist der Beweis: Diese Dateien haben das Internet nie berührt.',
    techNote: 'Die Umwandlungen laufen mit WebAssembly auf deinem eigenen Gerät. Danke nicht uns, danke deinem Browser.',
  },

  home: {
    metaTitle: 'Kostenloser Bildkonverter: privat, ohne Upload (HEIC, WebP, PNG, JPG)',
    metaDescription:
      'HEIC, WebP, AVIF, PNG, JPG, GIF, BMP, SVG und ICO kostenlos umwandeln, komplett im Browser. Dateien verlassen nie dein Gerät. Stapelweise, ohne Limits, ohne Anmeldung.',
    heroH1: 'Wandle jedes Bildformat um. Privat.',
    heroSub:
      'HEIC, WebP, AVIF, PNG, JPG und mehr, direkt im Browser umgewandelt. Deine Dateien werden nirgendwohin hochgeladen.',
    trustHeading: 'Warum Menschen diesen Konverter nutzen',
    trust: [
      {
        h: 'Kein Upload. Niemals.',
        p: 'Andere Konverter senden deine Fotos an ihre Server und versprechen, sie später zu löschen. Hier läuft die Umwandlung in deinem Browser, es gibt also nichts zu löschen: Deine Dateien verlassen nie dein Gerät.',
      },
      {
        h: 'Ohne Limits, ohne Anmeldung',
        p: 'Wandle eine Datei oder zweihundert um. Kein 3-Dateien-Limit, kein Bezahlmodell, kein Wasserzeichen, kein Konto. Alles auf dieser Seite ist kostenlos.',
      },
      {
        h: 'Stapel + ZIP-Download',
        p: 'Lege einen ganzen Ordner mit Bildern ab, wandle alle auf einmal um und lade jedes Ergebnis in einem einzigen ZIP herunter. Kein Klicken Datei für Datei.',
      },
      {
        h: 'Beweise statt Versprechen',
        p: 'Jede andere Seite sagt „deine Dateien verlassen nie dein Gerät“. Teste unsere: Schalte das WLAN ab und wandle trotzdem um. Es funktioniert weiterhin, weil kein Server beteiligt ist.',
      },
    ],
    popularHeading: 'Beliebte Umwandlungen',
    allN: (n) => `Alle ${n} Konverter`,
    howHeading: 'So funktioniert es',
    how: [
      { h: 'Bilder hinzufügen', p: 'Ziehen und ablegen, einfügen oder durchsuchen. Füge so viele Dateien hinzu, wie du möchtest, in beliebiger Formatmischung.' },
      { h: 'Format wählen', p: 'Wähle JPG, PNG, WebP, BMP oder ICO und stelle die Qualität für verlustbehaftete Formate ein.' },
      { h: 'Herunterladen', p: 'Jede Datei wird in Sekunden auf deinem Gerät umgewandelt. Speichere sie einzeln oder als ein einziges ZIP.' },
    ],
    formatsHeading: 'Bildformate, erklärt',
    faqHeading: 'Häufige Fragen',
    faqs: [
      {
        q: 'Wie unterscheidet sich das von anderen Bildkonvertern?',
        a: 'Fast jeder Konverter lädt deine Dateien auf einen Server, wandelt sie dort um und lässt dich das Ergebnis herunterladen. Dieser führt die Umwandlung in deinem Browser auf deinem eigenen Gerät aus, deine Bilder werden also nie übertragen, gespeichert oder von jemandem gesehen. Deshalb gibt es auch keine Warteschlangen nach Dateigröße und keine Tageslimits.',
      },
      {
        q: 'Welche Formate kann ich umwandeln?',
        a: 'Eingaben: HEIC, HEIF, WebP, AVIF, PNG, JPG/JPEG, GIF, BMP, SVG und ICO. Ausgaben: JPG, PNG, WebP, BMP und ICO. Das deckt die Umwandlungen ab, die Menschen wirklich brauchen, einschließlich iPhone-HEIC-Fotos und moderner WebP/AVIF-Webbilder.',
      },
      {
        q: 'Gibt es ein Größen- oder Anzahllimit?',
        a: 'Keine festen Limits. Da die Umwandlung auf deinem Gerät läuft, ist die einzige praktische Grenze dessen Arbeitsspeicher. Hunderte normaler Fotos in einem Stapel sind kein Problem.',
      },
      {
        q: 'Wie kann ich sicher sein, dass meine Bilder privat bleiben?',
        a: 'Lade die Seite, trenne dann die Internetverbindung und wandle eine Datei um. Es funktioniert weiterhin, was beweist, dass nichts hochgeladen wird. Die Seite ist statisch, ohne serverseitige Verarbeitung und ohne Speicherung.',
      },
      {
        q: 'Funktioniert es auf meinem Handy?',
        a: 'Ja. Es läuft in jedem modernen Browser auf iPhone, Android, Tablets und Computern. HEIC-Fotos direkt vom iPhone werden ohne installierte App umgewandelt.',
      },
      {
        q: 'Ist es wirklich kostenlos?',
        a: 'Ja. Kein Bezahlmodell, keine Testphase, keine Wasserzeichen. Die Seite finanziert sich über etwas Werbung, die nie Zugriff auf deine Dateien hat.',
      },
    ],
  },

  hub: {
    metaTitle: 'Alle Bildkonverter: jedes Formatpaar, kostenlos und privat',
    metaDescription:
      'Alle Bildumwandlungen dieser Seite an einem Ort: HEIC, WebP, AVIF, PNG, JPG, GIF, BMP, SVG und ICO. Kostenlos und im Browser, ohne Upload.',
    h1: 'Alle Bildkonverter',
    intro: (n) =>
      `${n} Formatumwandlungen, alle kostenlos und komplett in deinem Browser ausgeführt: ohne Upload, ohne Anmeldung, ohne Limits. Wähle unten eine Umwandlung oder nutze den`,
    universalLinkText: 'Universal-Konverter',
    groupHeading: (name, longName) => `${name} umwandeln (${longName})`,
  },

  pair: {
    title: (from, to) => `${from} in ${to} Konverter (kostenlos, privat, ohne Upload)`,
    description: (from, to, slug) =>
      pick(
        [
          `Wandle ${from} in ${to} kostenlos um, direkt in deinem Browser. Dateien verlassen nie dein Gerät: ohne Upload, ohne Anmeldung, ohne Limits. Stapelweise umwandeln und als ZIP herunterladen.`,
          `Kostenloser ${from}-in-${to}-Konverter, der zu 100 % auf deinem Gerät läuft. Ohne Upload, ohne Server, ohne Limits. Wandle mehrere Dateien gleichzeitig um und lade sie als ZIP herunter.`,
        ],
        slug,
      ),
    heroH1: (from, to) => `${from} in ${to} umwandeln`,
    heroSub: (from) =>
      `Kostenlos, privat und unbegrenzt. Deine ${from}-Dateien werden in deinem Browser umgewandelt und nie hochgeladen.`,
    introLead: (from, to, slug) =>
      pick(
        [
          `Lege deine ${from}-Dateien unten ab und erhalte in Sekunden ${to}-Dateien zurück. Anders als fast jeder andere Konverter läuft dieser komplett in deinem Browser: Deine Bilder werden nie an einen Server gesendet, was ihn von Grund auf privat und selbst bei großen Stapeln schnell macht.`,
          `Dieses kostenlose Tool wandelt ${from}-Bilder direkt auf deinem Gerät in ${to} um. Es gibt überhaupt keinen Upload-Schritt; die Umwandlung läuft in deinem Browser, funktioniert also offline, sobald die Seite geladen ist, und deine Dateien bleiben deine.`,
        ],
        slug,
      ),
    stepsHeading: (from, to) => `So wandelst du ${from} in ${to} um`,
    steps: (from, to, lossyTo) => [
      `Füge deine ${from}-Dateien hinzu: per Ziehen und Ablegen, Einfügen oder Klick auf das Feld zum Durchsuchen. Du kannst so viele hinzufügen, wie du willst.`,
      `Prüfe die Ausgabeeinstellungen. ${to} ist vorausgewählt${lossyTo ? ', und du kannst den Qualitätsregler anpassen, wenn du kleinere Dateien willst' : ''}.`,
      `Drücke Umwandeln. Jede Datei wird in einem Moment auf deinem Gerät umgewandelt.`,
      `Lade Dateien einzeln herunter oder nutze „Alle herunterladen“, um alles in einem ZIP zu erhalten.`,
    ],
    faqsHeading: (from, to) => `FAQ: ${from} in ${to}`,
    faqs: (from, to, slug, flags) => {
      const faqs: FaqT[] = [
        {
          q: `Ist es sicher, ${from} hier in ${to} umzuwandeln?`,
          a: `Ja, im strengsten Sinn: Deine Dateien werden nie hochgeladen. Die Umwandlung läuft komplett in deinem Browser mit dem Prozessor deines eigenen Geräts, es wird also nichts an einen Server gesendet, gespeichert oder von jemandem gesehen. Du kannst die Internetverbindung nach dem Laden der Seite trennen, und es funktioniert weiterhin.`,
        },
        {
          q: `Kann ich mehrere ${from}-Dateien gleichzeitig umwandeln?`,
          a: `Ja. Füge auf einmal so viele Dateien hinzu, wie du willst; es gibt kein 3-Dateien-Limit und kein Bezahlmodell. Jede Datei wird auf deinem Gerät umgewandelt, und die Schaltfläche „Alle herunterladen“ packt jedes umgewandelte ${to} in ein einziges ZIP.`,
        },
        {
          q: `Ist dieser ${from}-in-${to}-Konverter wirklich kostenlos?`,
          a: pick(
            [
              'Vollständig. Kein Bezahlmodell, keine Größenschranke, kein Wasserzeichen, kein Konto. Die Seite finanziert sich über etwas Werbung.',
              'Ja: ohne Anmeldung, ohne Wasserzeichen, ohne Gebühren pro Datei und ohne den „erste 3 Dateien gratis“-Trick. Werbung hält die Seite am Laufen.',
            ],
            slug + 'free',
          ),
        },
        {
          q: `Verliere ich Qualität beim Umwandeln von ${from} in ${to}?`,
          a: flags.lossyTo
            ? `${to} nutzt verlustbehaftete Kompression, daher gibt es eine Qualitätseinstellung (Standard 90 %), die Detailtreue und Dateigröße abwägt. Ab 90 % ist der Unterschied bei Fotos im normalen Gebrauch unsichtbar.`
            : `${to} ist verlustfrei, beim Kodieren geht also keine Qualität verloren. Das Ergebnis ist eine pixelgenaue, originalgetreue Kopie des dekodierten ${from}.`,
        },
      ];
      if (flags.heicFrom) {
        faqs.push({
          q: `Warum öffnen sich meine ${from}-Fotos nicht auf Windows oder Android?`,
          a: `${from} ist Apples Standard-Fotoformat, und die Unterstützung außerhalb von Apple-Geräten ist uneinheitlich. Die Umwandlung in ${to} liefert dir eine Datei, die sich überall öffnet. Auf dem iPhone kannst du die Kameraeinstellung auch auf „Maximale Kompatibilität“ stellen, um direkt JPG aufzunehmen.`,
        });
      }
      if (flags.gifFrom) {
        faqs.push({
          q: 'Was passiert mit der Animation?',
          a: `Die Umwandlung eines GIF erzeugt ein statisches ${to} des ersten Frames. ${to} unterstützt keine Animation, daher kann die Bewegung nicht übernommen werden.`,
        });
      }
      if (flags.icoTo) {
        faqs.push({
          q: 'Welche Größe hat mein ICO-Symbol?',
          a: 'Das Bild wird in ein Symbol von 256×256 Pixeln eingepasst, die größte vom ICO-Format unterstützte Größe und die, die moderne Browser für Favicons bevorzugen. Kleinere Quellen behalten ihre native Größe.',
        });
      }
      return faqs;
    },
    relatedHeading: 'Verwandte Konverter',
    relatedFrom: (from) => `${from} in ein anderes Format umwandeln`,
    relatedTo: (to) => `Andere Wege zu ${to}`,
    crumbHome: 'Start',
    crumbConverters: 'Konverter',
  },
};

export default de;
