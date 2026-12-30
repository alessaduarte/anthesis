/* ============================================================
   DADOS DO SITE
   É o único arquivo que você precisa mexer para incluir, corrigir
   ou tirar uma oportunidade. Cada bloco { ... } é um cartão.
   Os nomes dos campos são em inglês; os textos, em português.

   id            nome curto e único, sem espaço nem acento (vira o
                 endereço da página da oportunidade)
   title         título
   organization  instituição ou empresa
   summary       uma ou duas frases para a página da oportunidade
   keywords      termos que a busca deve encontrar, mesmo sem aparecer
                 na tela. É aqui que entram especialidades, por exemplo
                 'computação quântica física'
   areas         uma ou mais: 'science' 'technology' 'engineering' 'math'
   category      só uma:      'job' 'course' 'graduate' 'event'
   careerStages  um ou mais:  'student' 'transition' 'junior' 'senior'
                 'research' (null = o anúncio não informa)
   badge         selo: só quando o anúncio informar o público
   deadline      último dia de inscrição, no formato 'AAAA-MM-DD'
   eventStart / eventEnd   datas do evento, no mesmo formato
   location      local e modalidade
   amountLabel   'Salário', 'Bolsa' ou 'Custo', conforme o caso
   amount        o valor, por exemplo 'R$ 800 por mês'
   requirement   requisito principal
   link          endereço oficial
   verifiedAt    dia em que você conferiu o anúncio, 'AAAA-MM-DD'
   Se não souber um campo, apague a linha: o site escreve "Não informado".
   (areas e category são obrigatórios.)
   ============================================================ */

/* Cole aqui, entre as aspas, o link do Google Forms de sugestões */
export const SUGGESTION_FORM_URL = '';

export const AREAS = {
  science: 'Ciências',
  technology: 'Tecnologia',
  engineering: 'Engenharia',
  math: 'Matemática'
};

export const CATEGORIES = {
  job: 'Vagas, estágios e trainee',
  course: 'Cursos e capacitações',
  graduate: 'Pós-graduação, pesquisa e bolsas',
  event: 'Eventos e hackathons'
};

export const CAREER_STAGES = {
  student: 'Estudante ou primeira oportunidade',
  transition: 'Em transição para a área',
  junior: 'Júnior e pleno',
  senior: 'Sênior e liderança',
  research: 'Pesquisa e docência'
};

export const OPPORTUNITIES = [
  {
    id: 'workshop-sbm',
    title: 'III Workshop da SBM de Mulheres na Matemática',
    organization: 'Sociedade Brasileira de Matemática',
    summary: 'Terceira edição do encontro da SBM. Por enquanto, o calendário da SBM informa só a data e o local.',
    keywords: 'congresso pesquisa',
    areas: ['math'],
    category: 'event',
    careerStages: null,
    eventStart: '2027-10-13',
    eventEnd: '2027-10-15',
    location: 'UEPB, Campina Grande/PB',
    amountLabel: 'Custo',
    link: 'https://sbm.org.br/cronograma-de-eventos-sbm/'
  },
  {
    id: 'itau-software',
    title: 'Especialista em Engenharia de Software I',
    organization: 'Itaú',
    summary: 'Área de bancos clientes, riscos, contas e core banking. Código da vaga: 838434.',
    keywords: 'programação banco finanças',
    areas: ['technology'],
    category: 'job',
    careerStages: null,
    badge: 'Vaga afirmativa para mulheres',
    amountLabel: 'Salário'
  },
  {
    id: 'wisewomencode',
    title: 'WiseWomenCode São Paulo',
    organization: 'Wise',
    summary: 'Programa de um dia com oficinas, acompanhamento de profissionais no trabalho e contatos no setor de tecnologia financeira.',
    keywords: 'fintech programação dados',
    areas: ['technology'],
    category: 'event',
    careerStages: ['student', 'transition'],
    badge: 'Para mulheres e pessoas não binárias',
    deadline: '2027-01-08',
    eventStart: '2027-02-17',
    eventEnd: '2027-02-17',
    location: 'Presencial, São Paulo/SP',
    amountLabel: 'Custo',
    requirement: 'Noções de engenharia ou análise de dados',
    link: 'https://wise.jobs/job/wisewomencode-sao-paulo-in-sao-paulo-jid-4536'
  },
  {
    id: 'trainee-pagbank',
    title: 'Programa Trainee PagBank 2027: AI que rende',
    organization: 'PagBank',
    summary: 'Programa de 12 meses para aplicar inteligência artificial em desafios da área de Tecnologia.',
    keywords: 'ia dados python sql banco',
    areas: ['technology'],
    category: 'job',
    careerStages: ['junior'],
    deadline: '2027-01-05',
    location: 'Híbrido, São Paulo/SP',
    amountLabel: 'Salário',
    requirement: 'Graduação concluída entre dez/2019 e dez/2024',
    link: 'https://traineepagbank.com.br/'
  },
  {
    id: 'futuras-cientistas',
    title: 'Imersão Científica 2027 do Programa Futuras Cientistas',
    organization: 'CETENE',
    summary: 'Participação em projetos de pesquisa em ciência, tecnologia, engenharia e matemática.',
    keywords: 'laboratório escola pública',
    areas: ['science', 'technology', 'engineering', 'math'],
    category: 'course',
    careerStages: ['student', 'research'],
    badge: 'Para alunas e professoras da rede estadual',
    deadline: '2026-10-26',
    location: 'Presencial ou remoto',
    amountLabel: 'Custo',
    amount: 'Inscrição gratuita',
    requirement: 'Ser aluna do 2º ano ou professora do ensino médio na rede estadual',
    link: 'https://www.gov.br/cetene/pt-br/edital_imersao_cientifica_2027_-_estudantes_e_prof_260925_150333.pdf'
  },
  {
    id: 'cnpq-biodiversidade',
    title: 'Chamada CNPq/MCTI nº 36/2026: apoio a cursos de curta duração em biodiversidade',
    organization: 'CNPq e MCTI',
    summary: 'Apoia a realização de cursos em nível de pós-graduação, com professores ou pesquisadores do Brasil e da França.',
    keywords: 'biologia ecologia amazônia edital',
    areas: ['science'],
    category: 'graduate',
    careerStages: ['research'],
    deadline: '2027-02-12',
    location: 'Cursos presenciais ou híbridos',
    amountLabel: 'Financiamento',
    amount: 'Para quem vai organizar um curso, não para quem quer fazer um',
    requirement: 'Parceria com uma instituição francesa',
    link: 'https://www.gov.br/cnpq/pt-br/chamadas/todas-as-chamadas/chamadas-2026/chamada-no-36-2026/Retificao1Chamada36_2026_CFBBA.pdf'
  },
  {
    id: 'mulheres-da-energia',
    title: '5º Congresso Brasileiro Mulheres da Energia',
    organization: 'Mulheres da Energia',
    summary: 'Congresso voltado a mulheres do setor de energia.',
    keywords: 'elétrica solar renovável',
    areas: ['engineering'],
    category: 'event',
    careerStages: null,
    eventStart: '2027-03-08',
    eventEnd: '2027-03-08',
    location: 'Teatro Santander, São Paulo/SP',
    amountLabel: 'Custo',
    amount: 'R$ 350 (1º lote, só o evento)',
    link: 'https://www.mulheresdaenergia.com.br/'
  },
  {
    id: 'pos-ia-ifgoiano',
    title: 'Pós-graduação lato sensu em Inteligência Artificial Aplicada a Dados Corporativos',
    organization: 'IF Goiano',
    summary: 'Especialização de 360 horas em 12 meses. A seleção é só por análise de currículo.',
    keywords: 'ia especialização ead gratuito',
    areas: ['technology'],
    category: 'graduate',
    careerStages: ['transition', 'junior', 'senior'],
    deadline: '2027-01-18',
    location: '100% a distância, com aulas ao vivo',
    amountLabel: 'Custo',
    amount: 'Gratuita',
    requirement: 'Graduação em qualquer área',
    link: 'https://ps.ifgoiano.edu.br/edital/visualizar/729/'
  },
  {
    id: 'komune-ufrn',
    title: 'Projeto KOMUNE: bolsas para estudantes de graduação da UFRN',
    organization: 'Instituto Metrópole Digital, UFRN',
    summary: 'Cinco bolsas e cadastro de reserva, com 20 horas semanais por 12 meses.',
    keywords: 'ia inteligência artificial ux design produto',
    areas: ['technology'],
    category: 'graduate',
    careerStages: ['student'],
    deadline: '2026-12-29',
    location: 'Presencial, Natal/RN',
    amountLabel: 'Bolsa',
    amount: 'R$ 800 por mês',
    requirement: 'Estar na graduação da UFRN, em curso aceito pelo edital',
    link: 'https://www.metropoledigital.ufrn.br/portal/visualizar/912'
  },
  {
    id: 'mecanica-ufpb',
    title: 'Mestrado e doutorado em Engenharia Mecânica',
    organization: 'UFPB',
    summary: 'São 37 vagas de mestrado e 26 de doutorado, com inscrição sem taxa pelo SIGAA.',
    keywords: 'pesquisa stricto sensu',
    areas: ['engineering'],
    category: 'graduate',
    careerStages: ['research'],
    deadline: '2027-01-07',
    amountLabel: 'Bolsa',
    link: 'https://www.ufpb.br/oportunidades/ufpb-abre-selecao-para-mestrado-e-doutorado-em-engenharia-mecanica/'
  }
];
