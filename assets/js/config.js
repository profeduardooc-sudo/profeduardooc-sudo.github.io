/* =====================================================================
   CONFIGURAÇÕES DO SITE: Eduardo Siqueira
   ---------------------------------------------------------------------
   Este é o ÚNICO arquivo que você precisa mexer para ligar WhatsApp,
   e-mail, formulários, vídeos, links de compra e Google Analytics.

   Regras simples:
   • Escreva sempre ENTRE as aspas: 'assim'
   • Não apague vírgulas, chaves { } ou colchetes [ ]
   • Campo vazio ('') = o site mostra a versão provisória
   ===================================================================== */

window.SITE_CONFIG = {

  /* ---------- WHATSAPP ----------
     Número com 55 + DDD + número, só algarismos. Ex.: '5521987654321' */
  whatsapp: {
    numero: '5521989774602',
    // Mensagens que já aparecem escritas quando a pessoa clica no botão.
    // Funcionam como uma "ficha": o cliente completa e você recebe o resumo pronto.
    // (\n = nova linha; *texto* = negrito no WhatsApp)
    mensagemPadrao: 'Olá, Eduardo! Vim pelo site.\n*Assunto (projeto, automação, treinamento, curso/e-book):* \n*Cidade/bairro:* \n*Resumo do que preciso:* ',
    mensagemOrcamento: 'Olá, Eduardo! Vim pelo site e quero um orçamento.\n*Serviço (projeto, automação, treinamento):* \n*Imóvel ou empresa:* \n*Cidade/bairro:* \n*Resumo do que preciso:* ',
    mensagemCursos: 'Olá, Eduardo! Vim pelo site e quero saber sobre cursos e e-books.\n*Interesse (e-book Vol. 1, Vol. 2, minicursos):* \n*Minha dúvida:* '
  },

  /* ---------- E-MAIL ---------- */
  email: 'profeduardooc@gmail.com',

  /* ---------- REDES SOCIAIS (endereço completo) ---------- */
  redes: {
    instagram: 'https://www.instagram.com/ce_solucoeseletricas/',
    youtube: 'https://www.youtube.com/@EduardoSiqueira_Aulas',
    linkedin: 'https://www.linkedin.com/in/carlos-eduardo-siqueira-a44920192/'
  },

  /* ---------- FORMULÁRIOS ----------
     Chave gratuita do Web3Forms (https://web3forms.com): você digita o
     e-mail que vai receber as mensagens e eles mandam a chave.
     Enquanto estiver vazia, os formulários enviam pelo WhatsApp. */
  formulario: {
    web3formsKey: ''
  },

  /* ---------- GOOGLE ANALYTICS ----------
     Código da propriedade GA4, começa com G-. Ex.: 'G-AB12CD34EF'
     Só é ativado depois que o visitante aceita os cookies (LGPD). */
  googleAnalytics: '',

  /* ---------- LINKS DE COMPRA (Hotmart, Kiwify etc.) ----------
     Cada produto tem um apelido. Cole o link de venda ao lado. */
  linksDeCompra: {
    // Kiwify
    'ebook-eletricidade-basica-1': 'https://pay.kiwify.com.br/aORjf3k',
    'ebook-eletricidade-basica-2': 'https://pay.kiwify.com.br/JNH4bzB',
    // Hotmart
    'ebook-eletricidade-basica-1-hotmart': 'https://go.hotmart.com/J108858109A',
    'ebook-eletricidade-basica-2-hotmart': 'https://go.hotmart.com/B108858006N'
  },

  /* ---------- REELS DO INSTAGRAM ----------
     Copie o link do Reel no Instagram (… > Copiar link).
     tag: NR-10, NBR 5410, Automação, Educação ou Dicas
     Os 3 primeiros aparecem na página inicial; todos aparecem em Conteúdos. */
  reels: [
    // { url: 'https://www.instagram.com/reel/XXXXXXXX/', titulo: 'O teste de ausência de tensão', tag: 'NR-10' },
  ],

  /* ---------- VÍDEOS DO YOUTUBE ----------
     id = o código depois de "watch?v=" no link do vídeo.
     Ex.: em youtube.com/watch?v=AbCdEf12345 o id é 'AbCdEf12345'
     O primeiro da lista aparece em destaque. */
  youtube: [
    // { id: 'AbCdEf12345', titulo: 'Comandos elétricos do zero: aula 1' },
  ]
};
