export const profile = {
  name: 'Kauã Rodrigues',
  role: 'Desenvolvedor Full Stack',
  location: 'Feira de Santana, BA · Remoto',
  email: 'kauarodrigues.fn@gmail.com',
  github: 'https://github.com/rodrigueskaua',
  linkedin: 'https://www.linkedin.com/in/kau%C3%A3-rodrigues-7a0980213/',
  cv: 'cv/Kaua-Rodrigues-Desenvolvedor-Full-Stack.pdf'
}

export const tagline = 'Desenvolvedor Full Stack | PHP (Laravel), Python e Vue.js'

export const summary = [
  'Desenvolvedor Full Stack com mais de 3 anos de experiência em aplicações web (PHP, Laravel, JavaScript, Vue.js) e automações em Python.',
  'Hoje, como terceirizado na Affectum Grupo, desenvolvo integrações fiscais e automações. Como freelancer, fui responsável pelo backend do ProExtend e pelas integrações de IA do Prova Inteligente.'
]

export const highlights = [
  {
    figure: '400+',
    label: 'clientes buscam notas fiscais todo mês',
    context: 'Integrações com SEFAZ e e-CAC que desenvolvi na Affectum',
    href: '#affectum',
    action: 'Ver na experiência'
  },
  {
    figure: '4.600+',
    label: 'usuários em uma semana',
    context: 'ProExtend, na UNEX/Rede FTC, onde fui responsável pelo backend',
    href: '#proextend',
    action: 'Ver o ProExtend'
  },
  {
    figure: 'Destaque',
    label: 'do Quarter no Q3 de 2025',
    context: 'Contribuição em Projetos na Gabster',
    href: '#gabster',
    action: 'Ver fotos e publicação'
  }
]

export interface Mark {
  src: string
  initials: string
  dark?: boolean
}

export interface Recognition {
  text: string
  link: string
  linkLabel: string
  images: { src: string; alt: string }[]
}

export interface SubProject {
  name: string
  logo?: string
  initials: string
  dark?: boolean
  wide?: boolean
  xwide?: boolean
  text: string
  bullets: string[]
  tags: string[]
}

export interface Job {
  id: string
  company: string
  initials: string
  logo?: string
  darkLogo?: boolean
  photo?: boolean
  marks?: Mark[]
  role: string
  period: string
  where: string
  type?: string
  projects: string[]
  bullets: string[]
  subprojects?: SubProject[]
  highlight?: string
  recognition?: Recognition
  skills: string[]
}

export interface Project {
  name: string
  icon: string
  kind: string
  status: string
  text: string
  bullets: string[]
  stack: string[]
  links: { label: string; url: string }[]
  images: { src: string; alt: string }[]
  credit: string
  tall?: boolean
}

export const jobs: Job[] = [
  {
    id: 'affectum',
    company: 'Affectum Grupo',
    initials: 'AF',
    logo: 'logos/affectum.png',
    role: 'Desenvolvedor Full Stack',
    period: '04/2026 - atual',
    where: 'Remoto',
    type: 'Terceirizado (horista)',
    projects: ['Integrações SEFAZ e e-CAC', 'Automação fiscal', 'MCP'],
    bullets: [
      'Desenvolvi integrações com SEFAZ e e-CAC, com certificados digitais, usadas por mais de 400 clientes para buscar mensalmente suas notas fiscais (NF-e, CT-e, MDF-e e NFS-e).',
      'Desenvolvo sistemas internos para substituir sistemas de terceiros contratados, além de APIs, integrações e automações para processos contábeis, fiscais e operacionais.',
      'Automatizei a geração e o download de até 5 anos de extratos fiscais e financeiros para o setor tributário, trocando dias de trabalho manual por poucos minutos.',
      'Implementei o download e a distribuição automática de XMLs de documentos fiscais de entrada e saída.',
      'Desenvolvi integrações com MCP para consultar dados e executar operações em sistemas internos.'
    ],
    skills: ['PHP (Laravel)', 'Python', 'JavaScript', 'Vue.js', 'Nuxt', 'MySQL', 'APIs REST', 'Docker', 'Git']
  },
  {
    id: 'freela',
    company: 'Projetos para clientes',
    initials: 'KR',
    logo: 'logos/freelancer.svg',
    role: 'Desenvolvedor Full Stack Freelancer',
    period: '09/2024 - atual',
    where: 'Remoto',
    projects: ['ProExtend (rede FTC)', 'Prova Inteligente'],
    bullets: [],
    subprojects: [
      {
        name: 'ProExtend',
        logo: 'logos/proextend-wordmark.png',
        initials: 'PE',
        xwide: true,
        text: 'SaaS de extensão, eventos e cursos em todas as unidades da UNEX/Rede FTC (rede com 20 mil alunos e professores), com mais de 4.600 usuários e 11 mil acessos em uma semana.',
        bullets: [
          'Fui responsável pelo backend de toda a plataforma, em Laravel, incluindo a arquitetura e a organização do código.',
          'Criei a API que alimenta o front-end e a API de integração, que recebe os dados da instituição.',
          'Alinhei features em reuniões fora do horário comercial, desenvolvi as novas funcionalidades e atendi os chamados.'
        ],
        tags: ['Laravel', 'Arquitetura de backend', 'APIs', 'Cloudflare R2']
      },
      {
        name: 'Prova Inteligente',
        logo: 'logos/prova-inteligente.svg',
        initials: 'PI',
        dark: true,
        wide: true,
        text: 'Plataforma de provas presenciais e online para cursos pré-vestibulares.',
        bullets: [
          'Integrei APIs de LLMs para apoiar a geração das questões das avaliações.',
          'Desenvolvi em Python o serviço de leitura em lote de cartões-resposta impressos, que usa visão computacional para corrigir as provas automaticamente.',
          'Implementei as tarefas do dia a dia e corrigi erros na plataforma.'
        ],
        tags: ['LLMs', 'Python', 'Visão computacional', 'Leitura em lote']
      }
    ],
    skills: [
      'PHP (Laravel)',
      'Node.js',
      'Vue.js',
      'Nuxt',
      'React',
      'Python',
      'FastAPI',
      'Flask',
      'LLMs',
      'Visão computacional',
      'Cloudflare R2',
      'APIs REST'
    ]
  },
  {
    id: 'gabster',
    company: 'BeHub (Projectiva Holding) · Gabster',
    initials: 'BG',
    marks: [
      { src: 'logos/projectiva.png', initials: 'BH' },
      { src: 'logos/gabster.png', initials: 'GB' }
    ],
    role: 'Desenvolvedor Full Stack Júnior',
    period: '01/2025 - 04/2026',
    where: 'Remoto',
    type: 'Terceirizado, alocado na Gabster',
    projects: ['Portobello', 'G500', 'Sistema de recomendação com IA'],
    highlight: 'Destaque do Quarter, Q3 2025',
    bullets: [
      'Desenvolvi recursos do ecossistema Gabster (plataforma web em PHP e plugin SketchUp em Ruby), que conecta o design 3D de ambientes à produção industrial de móveis.',
      'Desenvolvi a funcionalidade Lista de Peças (Projeto G500): peças de projetos 3D finalizados passaram a ser alteradas direto, sem abrir o 3D e procurar cada uma, antes da produção.',
      'Implementei no plugin Ruby para SketchUp a especificação de furações e usinagem com exportação para arquivos CNC, reduzindo ajustes manuais na fábrica.',
      'Mantive o backend legado em Python (Django) e o plugin Ruby usados por clientes ativos.'
    ],
    recognition: {
      text: 'Recebi o reconhecimento de Destaque do Quarter por Contribuição em Projetos, pelo trabalho em Portobello, G500 e no sistema de recomendação com IA, no evento All Hands da Projectiva Holding.',
      link: 'https://www.linkedin.com/feed/update/urn:li:activity:7377737689443340288/',
      linkLabel: 'Ver a publicação no LinkedIn',
      images: [
        {
          src: 'projects/destaque/2.jpg',
          alt: 'Slide de Destaque Contribuição em Projetos com a foto de Kauã Rodrigues'
        },
        { src: 'projects/destaque/1.jpg', alt: 'Slide do Projeto Case IA com a equipe da Projectiva na Gabster' }
      ]
    },
    skills: ['PHP (CodeIgniter)', 'Ruby', 'Node.js', 'Python (Django)', 'Docker', 'Scrum']
  },
  {
    id: 'lince',
    company: 'Lince Web / Prefiro Delivery',
    initials: 'LW',
    logo: 'logos/prefiro.svg',
    role: 'Desenvolvedor Full Stack Júnior',
    period: '08/2024 - 11/2024',
    where: 'Feira de Santana, BA',
    projects: ['Prefiro Delivery'],
    bullets: [
      'Desenvolvi e publiquei uma extensão para Chrome integrada ao WhatsApp Web que exibe dados e histórico de pedidos para agilizar o atendimento.',
      'Implementei notificações baseadas no histórico de compras para recuperar carrinhos abandonados.',
      'Colaborei em um gerador de relatórios com IA em linguagem natural e em soluções Java de impressão automática de pedidos.'
    ],
    skills: ['Python', 'PHP (Laravel)', 'Java', 'Vue.js', 'Docker']
  },
  {
    id: 'hubsys',
    company: 'HubSys / Egali Intercâmbio',
    initials: 'HS',
    logo: 'logos/egali.png',
    role: 'Estagiário de Desenvolvimento de Software',
    period: '08/2023 - 08/2024',
    where: 'Remoto',
    type: 'Estágio',
    projects: ['ERP TM da Egali Intercâmbio'],
    bullets: [
      'Aprimorei o Gerador de Orçamentos 2.0 do ERP TM (Egali Intercâmbio) com descontos automáticos por variação cambial.',
      'Implementei a funcionalidade X-Ray, que integra dados de vistos, escolas e acomodações às propostas comerciais.',
      'Otimizei relatórios, adicionando métricas e reestruturando consultas SQL para melhorar desempenho e precisão.'
    ],
    skills: ['PHP (MVC)', 'JavaScript (Ajax)', 'MySQL', 'Git', 'Scrum']
  }
]

export const projects: Project[] = [
  {
    name: 'Pixima',
    icon: 'projects/pixima/icon.png',
    tall: true,
    kind: 'Extensão para Chrome, Edge, Brave e Firefox',
    status: 'Publicada na Chrome Web Store',
    text: 'Extensão de navegador criada para resolver a dificuldade de retirar fotos de algumas páginas para usar depois. Reúne todas as imagens do site num painel lateral, sem repetições, anúncios e rastreadores, e funciona sem conta e sem enviar imagens para servidor.',
    bullets: [
      'Desenvolvi a varredura da página, que encontra também fundos, SVGs, capas de vídeo e imagens carregadas depois e mantém só a melhor versão de cada uma.',
      'Implementei filtros por tipo, tamanho, formato e orientação, seleção em intervalo com Shift e escolha de imagem direto na página.',
      'Criei o download em ZIP com conversão para PNG, JPG ou WebP, ajuste de qualidade e padrão de nomes para os arquivos.',
      'Adicionei temas claro, escuro e automático, além de um tour para o primeiro uso.'
    ],
    stack: ['WXT', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'shadcn-vue', 'fflate'],
    links: [
      {
        label: 'Chrome Web Store',
        url: 'https://chromewebstore.google.com/detail/pixima/omdhkbejmhcaoofkpodmfhnajjafjpaf'
      },
      { label: 'Site', url: 'https://rodrigueskaua.github.io/pixima/' },
      { label: 'Código', url: 'https://github.com/rodrigueskaua/pixima' }
    ],
    images: [
      {
        src: 'projects/pixima/apresentacao.gif',
        alt: 'Demonstração de seleção, conversão para WebP e download em ZIP'
      },
      { src: 'projects/pixima/galeria.png', alt: 'Galeria com as imagens da página, no tema claro' },
      { src: 'projects/pixima/selecao.png', alt: 'Imagens selecionadas e botão de baixar em ZIP' },
      { src: 'projects/pixima/filtros.png', alt: 'Filtros por tamanho, formato, orientação e ordem' },
      { src: 'projects/pixima/exportar.png', alt: 'Exportação com formato, qualidade e nome dos arquivos' },
      { src: 'projects/pixima/galeria-escuro.png', alt: 'Galeria no tema escuro' }
    ],
    credit: 'Capturas feitas no artigo da Wikipédia sobre a Apollo 11, com imagens da NASA em domínio público e texto da Wikipédia sob licença CC BY-SA 4.0.'
  },
  {
    name: 'WizardDocs',
    icon: 'projects/wizarddocs/icon.png',
    kind: 'Base de conhecimento em PDF para LLMs',
    status: '',
    text: 'Aplicação web que usa PDFs como base de conhecimento para LLMs (RAG). A cada pergunta, busca os trechos mais relevantes dos documentos e os envia à IA (OpenAI ou Google Gemini), que responde a partir deles e cita a página de origem.',
    bullets: [
      'Construí a indexação dos documentos, com extração do texto por página, divisão em trechos com sobreposição e armazenamento dos vetores no ChromaDB.',
      'Implementei a busca semântica multilíngue com embeddings locais (sentence-transformers) ou pela API do Gemini.',
      'Criei o chat com histórico, que reescreve a pergunta de acompanhamento antes da busca e não chama o LLM quando não há trecho relevante.',
      'Desenvolvi a API REST em FastAPI, com upload que não reprocessa arquivos repetidos e documentação em Swagger.'
    ],
    stack: ['Python', 'FastAPI', 'ChromaDB', 'sentence-transformers', 'OpenAI', 'Gemini', 'Vue.js', 'MongoDB', 'Docker', 'pytest'],
    links: [
      { label: 'Código', url: 'https://github.com/rodrigueskaua/wizarddocs' }
    ],
    images: [
      { src: 'projects/wizarddocs/chat-resposta.png', alt: 'Resposta com citação da página de origem' },
      { src: 'projects/wizarddocs/upload.png', alt: 'Envio de PDF para indexação' }
    ],
    credit: 'Capturas com a Norma de Férias da Codevasf, documento público usado como exemplo.'
  },
  {
    name: 'LocalPlay',
    icon: 'projects/localplay/icon.png',
    kind: 'Aplicativo desktop para macOS',
    status: '',
    text: 'Aplicativo para macOS criado para assistir a cursos e aulas gravadas no computador como nas plataformas de curso conhecidas. Dá para voltar de onde parou, seguir a sequência das aulas e acompanhar o progresso, tudo offline e salvo na própria máquina.',
    bullets: [
      'Desenvolvi a biblioteca de cursos a partir de uma ou mais pastas, com capas geradas dos próprios vídeos.',
      'Implementei o progresso por aula, a retomada de onde parou, o avanço automático e a marcação de aulas concluídas.',
      'Adicionei o controle de velocidade e o material de apoio junto da aula, com leitura de arquivos de texto na própria tela.',
      'Publiquei os instaladores para Apple Silicon e Intel nos releases do GitHub.'
    ],
    stack: ['Electron', 'Nuxt', 'Vue.js', 'Fastify', 'SQLite', 'Drizzle ORM', 'Tailwind CSS'],
    links: [
      { label: 'Download', url: 'https://github.com/rodrigueskaua/localplay-desktop/releases/latest' },
      { label: 'Código', url: 'https://github.com/rodrigueskaua/localplay-desktop' }
    ],
    images: [
      {
        src: 'projects/localplay/apresentacao.gif',
        alt: 'Demonstração da biblioteca, do player com material de apoio e das preferências'
      },
      { src: 'projects/localplay/biblioteca.png', alt: 'Biblioteca de cursos' },
      { src: 'projects/localplay/curso.png', alt: 'Tela de um curso' }
    ],
    credit: ''
  }
]

export const skills = [
  {
    group: 'Linguagens',
    items: ['PHP', 'Python', 'JavaScript', 'Ruby', 'Java', 'SQL']
  },
  {
    group: 'Frameworks',
    items: ['Laravel', 'CodeIgniter', 'Django', 'FastAPI', 'Flask', 'Node.js', 'Vue.js', 'Nuxt', 'React']
  },
  {
    group: 'Dados, ferramentas e práticas',
    items: ['MySQL', 'APIs REST', 'Docker', 'Cloudflare R2', 'Git', 'Scrum']
  },
  {
    group: 'Integrações, automação e IA',
    items: [
      'Integração de sistemas',
      'Automação de processos',
      'Integração com LLMs',
      'MCP (Model Context Protocol)',
      'Visão computacional'
    ]
  },
  {
    group: 'Integrações fiscais',
    items: ['SEFAZ', 'e-CAC', 'Certificado digital', 'Documentos fiscais eletrônicos (NF-e, CT-e, MDF-e, NFS-e)']
  },
  {
    group: 'Idiomas',
    items: ['Inglês técnico para leitura de documentações']
  }
]

export const education = [
  { school: 'Infnet', initials: 'IN', logo: 'logos/infnet.png', course: 'Análise e Desenvolvimento de Sistemas', period: '02/2025 - 12/2027 (previsão)' },
  { school: 'UNEX', initials: 'UN', logo: 'logos/unex.svg', course: 'Sistemas de Informação (transferido)', period: '03/2023 - 11/2024' },
  { school: 'SENAI', initials: 'SE', logo: 'logos/senai.png', course: 'Técnico em Desenvolvimento de Sistemas', period: '08/2021 - 12/2022' }
]
