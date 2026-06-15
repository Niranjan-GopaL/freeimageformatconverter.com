import { pick } from '../seed';
import type { Messages, FaqT } from './en';

const pt: Messages = {
  htmlLang: 'pt',
  toWord: 'para',

  chrome: {
    skip: 'Ir para o conteúdo',
    allConverters: 'Todos os conversores',
    universalConverter: 'Conversor universal',
    toggleTheme: 'Alternar modo escuro',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    language: 'Idioma',
    footerWhyHeading: 'Por que este conversor',
    footerWhy: [
      'Seus arquivos nunca saem do seu dispositivo',
      'Sem cadastro, sem limites, sem marca d’água',
      'Converta em lote e baixe em ZIP',
      'Funciona offline depois que a página carrega',
    ],
    footerPopularHeading: 'Conversões populares',
    footerSiteHeading: 'Site',
    about: 'Sobre',
    privacy: 'Política de privacidade',
    contact: 'Contato',
    legal:
      'Todas as conversões são executadas localmente no seu navegador; nunca recebemos, armazenamos ou vemos seus arquivos.',
    shortcutsBtn: 'Atalhos de teclado',
  },

  shortcuts: {
    title: 'Atalhos de teclado',
    intro: 'Controle todo o conversor pelo teclado. Os atalhos são ignorados ao digitar em campos de texto.',
    close: 'Fechar',
    rows: [
      { keys: 'D', label: 'Alternar entre modo claro e escuro' },
      { keys: 'U', label: 'Adicionar arquivos (abrir o explorador)' },
      { keys: '1 – 6', label: 'Escolher o formato de saída (JPG, PNG, WebP, JPEG, BMP, ICO)' },
      { keys: '+ / −', label: 'Aumentar ou diminuir a qualidade em 5%' },
      { keys: 'C', label: 'Converter todos os arquivos na fila' },
      { keys: 'Z', label: 'Baixar tudo em um ZIP' },
      { keys: 'X', label: 'Limpar a lista' },
      { keys: '?', label: 'Mostrar ou ocultar esta ajuda' },
    ],
  },

  converter: {
    dropTitle: (label) => `Arraste e solte ${label} aqui`,
    dropSub: 'ou clique para procurar. Colar também funciona. Sem limites de arquivos.',
    imagesLabel: 'imagens',
    formatFilesLabel: (name) => `arquivos ${name}`,
    lockBadge: 'Seus arquivos nunca saem do seu dispositivo',
    convertTo: 'Converter para',
    quality: 'Qualidade',
    clear: 'Limpar',
    convertAll: 'Converter tudo',
    reconvert: 'Reconverter tudo',
    downloadZip: 'Baixar tudo (.zip)',
    zipping: 'Compactando…',
    download: 'Baixar',
    removeFile: 'Remover arquivo',
    queued: 'na fila',
    converting: 'Convertendo…',
    statusConverting: (name) => `Convertendo ${name}`,
    allFinished: 'Todas as conversões foram concluídas.',
    errorDecode: 'Não foi possível decodificar esta imagem.',
    errorEncode: (ext) => `Seu navegador não consegue codificar ${ext}.`,
    proof:
      'Não é só uma promessa: desligue a internet e converta mesmo assim. Funciona porque não há servidor algum para onde enviar nada.',
    offlineConfirm:
      'Você está offline e continua funcionando. Essa é a prova: estes arquivos nunca tocaram a internet.',
    techNote: 'As conversões rodam no seu próprio dispositivo com WebAssembly. Não agradeça a nós, agradeça ao seu navegador.',
  },

  home: {
    metaTitle: 'Conversor de imagens grátis: privado, sem upload (HEIC, WebP, PNG, JPG)',
    metaDescription:
      'Converta HEIC, WebP, AVIF, PNG, JPG, GIF, BMP, SVG e ICO grátis, tudo no seu navegador. Os arquivos nunca saem do seu dispositivo. Conversão em lote, sem limites, sem cadastro.',
    heroH1: 'Converta qualquer formato de imagem. Com privacidade.',
    heroSub:
      'HEIC, WebP, AVIF, PNG, JPG e mais, convertidos direto no seu navegador. Seus arquivos nunca são enviados para lugar nenhum.',
    trustHeading: 'Por que as pessoas usam este conversor',
    trust: [
      {
        h: 'Sem upload. Nunca.',
        p: 'Outros conversores enviam suas fotos para os servidores deles e prometem apagá-las depois. Aqui a conversão acontece no seu navegador, então não há nada a apagar: seus arquivos nunca saem do seu dispositivo.',
      },
      {
        h: 'Sem limites, sem cadastro',
        p: 'Converta um arquivo ou duzentos. Não há limite de 3 arquivos, nem plano pago, nem marca d’água, nem conta. Tudo neste site é grátis.',
      },
      {
        h: 'Lote + download em ZIP',
        p: 'Solte uma pasta inteira de imagens, converta todas de uma vez e baixe cada resultado em um único ZIP. Sem clicar arquivo por arquivo.',
      },
      {
        h: 'Provas, não promessas',
        p: 'Todos os outros sites dizem “seus arquivos nunca saem do seu dispositivo”. Teste o nosso: desligue o Wi-Fi e converta mesmo assim. Continua funcionando, porque não há servidor envolvido.',
      },
    ],
    popularHeading: 'Conversões populares',
    allN: (n) => `Todos os ${n} conversores`,
    howHeading: 'Como funciona',
    how: [
      { h: 'Adicione imagens', p: 'Arraste e solte, cole ou procure. Adicione quantos arquivos quiser, em qualquer mistura de formatos.' },
      { h: 'Escolha um formato', p: 'Escolha JPG, PNG, WebP, BMP ou ICO e ajuste a qualidade para os formatos com perda.' },
      { h: 'Baixe', p: 'Cada arquivo é convertido no seu dispositivo em instantes. Salve um a um ou em um único ZIP.' },
    ],
    formatsHeading: 'Os formatos de imagem, explicados',
    faqHeading: 'Perguntas frequentes',
    faqs: [
      {
        q: 'Qual a diferença para outros conversores de imagem?',
        a: 'Quase todo conversor envia seus arquivos para um servidor, converte por lá e deixa você baixar o resultado. Este faz a conversão dentro do seu navegador, usando o seu próprio dispositivo, então suas imagens nunca são transmitidas, armazenadas ou vistas por ninguém. É também por isso que não há filas por tamanho nem limites diários.',
      },
      {
        q: 'Quais formatos posso converter?',
        a: 'Entradas: HEIC, HEIF, WebP, AVIF, PNG, JPG/JPEG, GIF, BMP, SVG e ICO. Saídas: JPG, PNG, WebP, BMP e ICO. Cobre as conversões que as pessoas realmente precisam, incluindo fotos HEIC do iPhone e imagens web modernas WebP/AVIF.',
      },
      {
        q: 'Existe limite de tamanho ou de quantidade de arquivos?',
        a: 'Sem limites fixos. Como a conversão acontece no seu dispositivo, o único limite prático é a memória dele. Centenas de fotos normais em um único lote não são problema.',
      },
      {
        q: 'Como posso ter certeza de que minhas imagens são privadas?',
        a: 'Carregue a página, depois desconecte da internet e converta um arquivo. Continua funcionando, o que prova que nada é enviado. O site é estático, sem processamento no servidor e sem armazenamento.',
      },
      {
        q: 'Funciona no meu celular?',
        a: 'Sim. Funciona em qualquer navegador moderno no iPhone, Android, tablets e computadores. Fotos HEIC direto do iPhone são convertidas sem instalar nenhum app.',
      },
      {
        q: 'É realmente grátis?',
        a: 'Sim. Sem plano pago, sem teste, sem marca d’água. O site é mantido por um pouco de publicidade, que nunca tem acesso aos seus arquivos.',
      },
    ],
  },

  hub: {
    metaTitle: 'Todos os conversores de imagem: cada formato, grátis e privado',
    metaDescription:
      'Todas as conversões de imagem do site em um só lugar: HEIC, WebP, AVIF, PNG, JPG, GIF, BMP, SVG e ICO. Grátis e no seu navegador, sem upload.',
    h1: 'Todos os conversores de imagem',
    intro: (n) =>
      `${n} conversões de formato, todas grátis e executadas inteiramente no seu navegador: sem upload, sem cadastro, sem limites. Escolha uma conversão abaixo, ou use o`,
    universalLinkText: 'conversor universal',
    groupHeading: (name, longName) => `Converter ${name} (${longName})`,
  },

  pair: {
    title: (from, to) => `Conversor de ${from} para ${to} (grátis, privado, sem upload)`,
    description: (from, to, slug) =>
      pick(
        [
          `Converta ${from} para ${to} grátis, direto no seu navegador. Os arquivos nunca saem do seu dispositivo: sem upload, sem cadastro, sem limites. Converta em lote e baixe em ZIP.`,
          `Conversor de ${from} para ${to} grátis que funciona 100% no seu dispositivo. Sem upload, sem servidores, sem limites. Converta vários arquivos de uma vez e baixe todos em um ZIP.`,
        ],
        slug,
      ),
    heroH1: (from, to) => `Converter ${from} para ${to}`,
    heroSub: (from) =>
      `Grátis, privado e ilimitado. Seus arquivos ${from} são convertidos no seu navegador e nunca são enviados.`,
    introLead: (from, to, slug) =>
      pick(
        [
          `Solte seus arquivos ${from} abaixo e receba arquivos ${to} em segundos. Ao contrário de quase todos os outros conversores, este funciona inteiramente no seu navegador: suas imagens nunca são enviadas a um servidor, o que o torna privado por concepção e rápido mesmo em lotes grandes.`,
          `Esta ferramenta grátis converte imagens ${from} para ${to} direto no seu dispositivo. Não há etapa de upload alguma; a conversão acontece no seu navegador, então funciona offline depois que a página carrega e seus arquivos continuam sendo seus.`,
        ],
        slug,
      ),
    stepsHeading: (from, to) => `Como converter ${from} para ${to}`,
    steps: (from, to, lossyTo) => [
      `Adicione seus arquivos ${from}: arraste e solte, cole ou clique na caixa para procurar. Você pode adicionar quantos quiser.`,
      `Confira as configurações de saída. ${to} já vem selecionado${lossyTo ? ', e você pode ajustar o controle de qualidade se quiser arquivos menores' : ''}.`,
      `Pressione Converter. Cada arquivo é convertido no seu dispositivo em instantes.`,
      `Baixe os arquivos um a um, ou use “Baixar tudo” para obter tudo em um único ZIP.`,
    ],
    faqsHeading: (from, to) => `Perguntas frequentes: ${from} para ${to}`,
    faqs: (from, to, slug, flags) => {
      const faqs: FaqT[] = [
        {
          q: `É seguro converter ${from} para ${to} aqui?`,
          a: `Sim, no sentido mais estrito: seus arquivos nunca são enviados. A conversão é executada inteiramente no seu navegador usando o processador do seu próprio dispositivo, então nada é enviado a um servidor, armazenado ou visto por ninguém. Você pode desconectar da internet depois que a página carregar e ainda assim funciona.`,
        },
        {
          q: `Posso converter vários arquivos ${from} de uma vez?`,
          a: `Sim. Adicione quantos arquivos quiser de uma vez; não há limite de 3 arquivos nem plano pago. Cada arquivo é convertido no seu dispositivo, e o botão “Baixar tudo” reúne cada ${to} convertido em um único ZIP.`,
        },
        {
          q: `Este conversor de ${from} para ${to} é realmente grátis?`,
          a: pick(
            [
              'Totalmente. Sem plano pago, sem barreira por tamanho, sem marca d’água, sem conta. O site é mantido por um pouco de publicidade.',
              'Sim: sem cadastro, sem marca d’água, sem taxas por arquivo e sem o truque dos “3 primeiros arquivos grátis”. A publicidade mantém o site.',
            ],
            slug + 'free',
          ),
        },
        {
          q: `Vou perder qualidade ao converter ${from} para ${to}?`,
          a: flags.lossyTo
            ? `${to} usa compressão com perda, por isso há um ajuste de qualidade (90% por padrão) que equilibra fidelidade e tamanho do arquivo. Em 90% ou mais, a diferença é invisível em fotos de uso normal.`
            : `${to} é sem perda, então nenhuma qualidade é perdida na etapa de codificação. O resultado é uma cópia fiel, píxel a píxel, do ${from} decodificado.`,
        },
      ];
      if (flags.heicFrom) {
        faqs.push({
          q: `Por que minhas fotos ${from} não abrem no Windows ou Android?`,
          a: `${from} é o formato de foto padrão da Apple, e a compatibilidade fora dos dispositivos Apple é irregular. Converter para ${to} dá um arquivo que abre em qualquer lugar. No iPhone, você também pode mudar a configuração da câmera para “Mais compatível” e fotografar direto em JPG.`,
        });
      }
      if (flags.gifFrom) {
        faqs.push({
          q: 'O que acontece com a animação?',
          a: `Converter um GIF produz um ${to} estático do primeiro quadro. ${to} não suporta animação, então o movimento não pode ser mantido.`,
        });
      }
      if (flags.icoTo) {
        faqs.push({
          q: 'Qual será o tamanho do meu ícone ICO?',
          a: 'A imagem é ajustada a um ícone de 256×256 pixels, o maior tamanho que o formato ICO suporta e o que os navegadores modernos preferem para favicons. Fontes menores mantêm seu tamanho original.',
        });
      }
      return faqs;
    },
    relatedHeading: 'Conversores relacionados',
    relatedFrom: (from) => `Converter ${from} para outro formato`,
    relatedTo: (to) => `Outras formas de obter ${to}`,
    crumbHome: 'Início',
    crumbConverters: 'Conversores',
  },
};

export default pt;
