
import { Flashcard, Question, GlossaryItem } from './types';

export const FLASHCARDS: Flashcard[] = [
  { id: 1, category: "Definições", question: "O que define 'Inovação' segundo a Lei 10.973/04?", answer: "Introdução de novidade ou aperfeiçoamento no ambiente produtivo e social que resulte em novos produtos, serviços ou processos, ou agregação de novas funcionalidades." },
  { id: 2, category: "Definições", question: "O que é uma ICT (Instituição Científica, Tecnológica e de Inovação)?", answer: "Órgão ou entidade da adm. pública ou pessoa jurídica de direito privado sem fins lucrativos com missão de pesquisa básica ou aplicada." },
  { id: 3, category: "Propriedade Intelectual", question: "Qual a participação mínima e máxima assegurada ao criador nos ganhos econômicos da ICT?", answer: "Mínima de 5% e máxima de 1/3 (aproximadamente 33,3%)." },
  { id: 4, category: "Definições", question: "Quem é considerado o 'Criador'?", answer: "Pessoa física que seja inventora, obtentora ou autora de criação." },
  { id: 5, category: "Ambientes de Inovação", question: "O que é um 'Parque Tecnológico'?", answer: "Complexo planejado de desenvolvimento empresarial e tecnológico que promove a cultura de inovação e sinergias em pesquisa." },
  { id: 6, category: "Ambientes de Inovação", question: "O que é um 'Polo Tecnológico'?", answer: "Ambiente industrial e tecnológico caracterizado pela presença dominante de micro, pequenas e médias empresas com vínculos operacionais com ICT." },
  { id: 7, category: "Gestão", question: "Qual a função do NIT (Núcleo de Inovação Tecnológica)?", answer: "Gerir a política institucional de inovação da ICT e as competências previstas na Lei." },
  { id: 8, category: "Incentivo a Empresas", question: "O que é a 'Subvenção Econômica'?", answer: "Recursos financeiros públicos destinados a empresas para pesquisa e desenvolvimento, exigindo contrapartida." },
  { id: 9, category: "Pessoas", question: "O pesquisador público em regime de dedicação exclusiva pode exercer atividade remunerada fora?", answer: "Sim, para atividades de P,D&I em ICT ou empresa, conforme projeto aprovado e conveniência do órgão de origem." },
  { id: 10, category: "Licença", question: "Qual o prazo máximo da licença sem remuneração para constituir empresa de inovação?", answer: "Até 3 anos consecutivos, renovável por igual período." },
  { id: 11, category: "Instrumentos", question: "O que é o Bônus Tecnológico?", answer: "Subvenção a MPEs para pagamento de compartilhamento de infraestrutura de pesquisa ou serviços tecnológicos." },
  { id: 12, category: "Fomento", question: "O que é uma Agência de Fomento?", answer: "Órgão ou instituição pública ou privada com objetivo de financiamento de ações para estimular C,T&I." },
  { id: 13, category: "Contratos", question: "Pode haver dispensa de licitação para contratação de ICT para P&D?", answer: "Sim, conforme Art. 24 da Lei 8.666/93 (hoje Art. 75 da Lei 14.133/21)." },
  { id: 14, category: "Definições", question: "O que é o Inventor Independente?", answer: "Pessoa física que não ocupa cargo efetivo ou público e atua como inventor." },
  { id: 15, category: "Incentivos", question: "Qual a finalidade da Encomenda Tecnológica?", answer: "Contratar diretamente ICT ou empresas para solução de problema técnico específico com risco tecnológico." },
  { id: 16, category: "Capital Social", question: "O Poder Público pode participar minoritariamente do capital de empresas?", answer: "Sim, com o propósito de desenvolver produtos ou processos inovadores conforme diretrizes de governo." },
  { id: 17, category: "Prestação de Contas", answer: "Devem ser simplificados e uniformizados, garantindo governança e transparência, realizados anualmente.", question: "Como devem ser os procedimentos de prestação de contas dos recursos repassados?" },
  { id: 18, category: "Território", answer: "Regiões menos desenvolvidas do País e a Amazônia.", question: "Quais regiões são priorizadas nas diretrizes da Lei de Inovação?" },
  { id: 19, category: "Pessoas", answer: "Adicional variável, custeado exclusivamente com recursos arrecadados no âmbito da atividade contratada.", question: "O que o servidor pode receber ao prestar serviços técnicos especializados pela ICT?" },
  { id: 20, category: "Propriedade", answer: "Pertencerá à empresa, mas o Estado terá participação nos lucros.", question: "A quem pertence a propriedade intelectual em projetos com participação minoritária do Estado no capital da empresa?" },
  { id: 21, category: "Diretrizes", question: "A Lei de Inovação abrange tratamento diferenciado para empresas de médio porte?", answer: "Não, apenas microempresas e empresas de pequeno porte." },
  { id: 22, category: "Incentivos", question: "O bônus tecnológico é destinado a qual perfil de empresa?", answer: "Microempresas e empresas de pequeno porte." },
  { id: 23, category: "Definições", question: "O que é incubadora de empresas?", answer: "Organização que estimula o empreendedorismo inovador prestando apoio logístico, gerencial e tecnológico." },
  { id: 24, category: "Marcos", question: "Qual lei atualizou significativamente a Lei de Inovação em 2016?", answer: "Lei nº 13.243/2016 (Novo Marco Legal da C,T&I)." },
  { id: 25, category: "Bolsas", question: "Bolsas de estímulo à inovação configuram vínculo empregatício?", answer: "Não, caracterizam-se como doação e não integram base de cálculo previdenciária." },
  { id: 26, category: "NIT", question: "O NIT pode ter personalidade jurídica própria?", answer: "Sim, pode ser constituído como entidade privada sem fins lucrativos para apoiar a gestão da política de inovação." },
  { id: 27, category: "Pesquisador", question: "Qual o limite de tempo para o pagamento da participação nos ganhos ao criador?", answer: "Prazo não superior a 1 ano após a realização da receita." },
  { id: 28, category: "ICT", question: "A ICT pública pode ceder laboratórios para empresas privadas?", answer: "Sim, mediante contrapartida financeira ou não, e desde que não interfira na atividade-fim." },
  { id: 29, category: "Contratos", question: "A ICT pode ceder a totalidade dos direitos de PI ao parceiro privado?", answer: "Sim, mediante compensação financeira ou não, desde que economicamente mensurável." },
  { id: 30, category: "Definições", question: "O que é Extensão Tecnológica?", answer: "Atividade que auxilia no desenvolvimento, aperfeiçoamento e difusão de soluções tecnológicas para a sociedade." },
  { id: 31, category: "Fundos", question: "Quem edita as normas sobre fundos mútuos de investimento em empresas de inovação?", answer: "CVM (Comissão de Valores Mobiliários)." },
  { id: 32, category: "Prazos", question: "Qual o prazo para o Estado decidir sobre a adoção da criação de um inventor independente?", answer: "Máximo de 6 meses." },
  { id: 33, category: "Indústria", question: "Qual setor industrial tem diretriz específica de estímulo na Lei?", answer: "Indústria de defesa nacional." },
  { id: 34, category: "Princípios", question: "A descentralização das atividades de CT&I é um princípio da Lei?", answer: "Sim, em cada esfera de governo com desconcentração em cada ente federado." },
  { id: 35, category: "Capital Intellectual", question: "O que a Lei define como Capital Intelectual?", answer: "Conhecimento acumulado pelo pessoal da organização, passível de aplicação em projetos de P,D&I." },
  { id: 36, category: "Exportações", question: "Por que a Lei de Inovação é considerada vital para a economia brasileira?", answer: "Para agregar valor aos produtos nacionais, reduzindo a dependência de commodities e tecnologia estrangeira." },
  { id: 37, category: "Serviços", question: "A quem a ICT pode prestar serviços técnicos especializados?", answer: "A instituições públicas ou privadas." },
  { id: 38, category: "Acordos", question: "Acordos de parceria entre ICT e empresas podem prever despesas operacionais?", answer: "Sim, para cobertura de gastos como aluguel, luz e pessoal terceirizado necessários ao projeto." },
  { id: 39, category: "Criador", question: "O criador independente precisa comprovar o quê para solicitar apoio à ICT?", answer: "O depósito de pedido de patente." },
  { id: 40, category: "Gestão", question: "O gestor do NIT pode representar a ICT pública na política de inovação?", answer: "Sim, por delegação da autoridade máxima da instituição." },
  { id: 41, category: "Exclusividade", question: "A transferência de tecnologia por ICT pública pode ter cláusula de exclusividade?", answer: "Sim, precedida de publicação de extrato de oferta tecnológica (edital)." },
  { id: 42, category: "Royalties", question: "O que deve ser deduzido dos ganhos econômicos antes de pagar o criador?", answer: "Despesas de proteção da PI e custos de produção da ICT." },
  { id: 43, category: "Subvenção", question: "A subvenção econômica é obrigatória para o FNDCT?", answer: "O Poder Público regulamentará a destinação de percentual mínimo de recursos para este fim." },
  { id: 44, category: "Licitação", question: "A alienação da participação societária do Estado em empresas de inovação exige licitação?", answer: "Não, é dispensada conforme legislação vigente (Art. 5, §3º)." },
  { id: 45, category: "Veto", question: "O Estado pode ter poder de veto em empresas onde participa minoritariamente?", answer: "Sim, o estatuto pode conferir poderes especiais (Golden Share) para matérias específicas." },
  { id: 46, category: "Concessão", question: "ICTs públicas podem ceder imóveis para empresas em parques tecnológicos?", answer: "Sim, diretamente ou por entidade gestora, com contrapartida." },
  { id: 47, category: "Redes", question: "A Lei estimula a formação de redes cooperativas?", answer: "Sim, como instrumento de estímulo à inovação nas empresas." },
  { id: 48, category: "Internacional", question: "A cooperação internacional é um objetivo da Lei?", answer: "Sim, para inovação e transferência de tecnologia." },
  { id: 49, category: "Defesa", question: "O licenciamento de criação que interessa à Defesa Nacional segue regras específicas?", answer: "Sim, deve observar o disposto no Código de Propriedade Industrial (Lei 9.279/96)." },
  { id: 50, category: "Efetividade", question: "Qual o papel do mercado interno na Lei de Inovação?", answer: "Integra o patrimônio nacional e deve ser incentivado para viabilizar autonomia tecnológica." },
];

export const QUESTIONS: Question[] = [
  {
    id: 1,
    statement: "Nos termos da Lei nº 10.973/2004, a introdução de novidade ou aperfeiçoamento no ambiente produtivo e social que resulte em novos produtos, serviços ou processos é denominada:",
    options: [
      { label: 'A', text: 'Pesquisa básica.' },
      { label: 'B', text: 'Desenvolvimento experimental.' },
      { label: 'C', text: 'Inovação.' },
      { label: 'D', text: 'Extensão tecnológica.' },
      { label: 'E', text: 'Criação.' },
    ],
    correctOption: 'C',
    explanation: 'Conforme o Art. 2º, inciso IV, esta é a definição literal de Inovação.'
  },
  {
    id: 2,
    statement: "A Instituição Científica, Tecnológica e de Inovação (ICT) pública pode celebrar contratos de transferência de tecnologia e de licenciamento para outorga de direito de uso de criação por ela desenvolvida isoladamente:",
    options: [
      { label: 'A', text: 'Sempre com exclusividade, independentemente de edital.' },
      { label: 'B', text: 'Com exclusividade, mediante publicação de extrato de oferta tecnológica e procedimentos estabelecidos em regulamento.' },
      { label: 'C', text: 'Apenas para empresas públicas ou sociedades de economia mista.' },
      { label: 'D', text: 'Sendo vedada a cessão total dos direitos de propriedade intelectual.' },
      { label: 'E', text: 'Sem a necessidade de remuneração, caso o parceiro seja uma microempresa.' },
    ],
    correctOption: 'B',
    explanation: 'O Art. 6º permite a exclusividade mediante publicação e ritos específicos regulamentados.'
  },
  {
    id: 3,
    statement: "Sobre a participação do criador nos ganhos econômicos auferidos pela ICT na exploração de criação protegida, a Lei de Inovação estabelece que:",
    options: [
      { label: 'A', text: 'O percentual é fixo em 10%.' },
      { label: 'B', text: 'A participação deve ser de, no mínimo, 5% e, no máximo, 1/3 dos ganhos.' },
      { label: 'C', text: 'A participação incorpora-se aos vencimentos para fins de aposentadoria.' },
      { label: 'D', text: 'O pagamento deve ser feito em no máximo 30 dias após o recebimento pela ICT.' },
      { label: 'E', text: 'A lei veda o pagamento a servidores em cargo de comissão.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 13 estabelece o intervalo de 5% a 33,3% (1/3).'
  },
  {
    id: 4,
    statement: "A celebração de acordo de parceria entre ICT pública e instituições privadas para realização de atividades de P,D&I:",
    options: [
      { label: 'A', text: 'Exige obrigatoriamente licitação na modalidade concorrência.' },
      { label: 'B', text: 'Pode ser realizada com dispensa de licitação.' },
      { label: 'C', text: 'Veda a participação de empresas estrangeiras.' },
      { label: 'D', text: 'Não permite a cessão de uso de imóveis da ICT.' },
      { label: 'E', text: 'Impede o servidor de receber bolsas de estímulo à inovação.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 9º, §1º prevê que a celebração de acordos de parceria poderá ser realizada com dispensa de licitação.'
  },
  {
    id: 5,
    statement: "O Núcleo de Inovação Tecnológica (NIT) deve ser instituído pela ICT pública com a finalidade de:",
    options: [
      { label: 'A', text: 'Fiscalizar as contas bancárias dos pesquisadores.' },
      { label: 'B', text: 'Gerir sua política institucional de inovação.' },
      { label: 'C', text: 'Substituir a diretoria executiva da instituição.' },
      { label: 'D', text: 'Promover apenas pesquisas de caráter sociológico.' },
      { label: 'E', text: 'Contratar funcionários celetistas para a administração direta.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 16 define o NIT como a estrutura responsável pela gestão da política de inovação.'
  },
  {
    id: 6,
    statement: "A licença sem remuneração para o pesquisador público constituir empresa com o propósito de desenvolver atividade inovadora tem prazo de até:",
    options: [
      { label: 'A', text: '2 anos, improrrogáveis.' },
      { label: 'B', text: '1 ano, renovável por mais 1.' },
      { label: 'C', text: '3 anos consecutivos, renováveis por igual período.' },
      { label: 'D', text: '5 anos, sem possibilidade de renovação.' },
      { label: 'E', text: 'Indeterminado, enquanto a empresa for lucrativa.' },
    ],
    correctOption: 'C',
    explanation: 'Art. 15 estabelece o prazo de 3 anos renováveis.'
  },
  {
    id: 7,
    statement: "Instrumento de estímulo à inovação nas empresas que consiste na concessão de recursos financeiros não reembolsáveis:",
    options: [
      { label: 'A', text: 'Empréstimo compulsório.' },
      { label: 'B', text: 'Subvenção econômica.' },
      { label: 'C', text: 'Financiamento reembolsável.' },
      { label: 'D', text: 'Investimento em equity.' },
      { label: 'E', text: 'Bônus de desempenho.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 19 define a subvenção econômica como fomento direto não reembolsável.'
  },
  {
    id: 8,
    statement: "Na 'Encomenda Tecnológica', o Poder Público contrata diretamente ICTs ou empresas para:",
    options: [
      { label: 'A', text: 'Serviços de limpeza e vigilância.' },
      { label: 'B', text: 'Aquisição de produtos de prateleira já existentes.' },
      { label: 'C', text: 'Atividades de P&D que envolvam risco tecnológico para solução de problema técnico específico.' },
      { label: 'D', text: 'Consultoria jurídica especializada em direito civil.' },
      { label: 'E', text: 'Treinamento de pessoal administrativo.' },
    ],
    correctOption: 'C',
    explanation: 'Art. 20 define a encomenda tecnológica como foco em risco tecnológico e problemas específicos.'
  },
  {
    id: 9,
    statement: "O pesquisador público em regime de dedicação exclusiva poderá exercer atividade remunerada em P,D&I em empresa ou ICT:",
    options: [
      { label: 'A', text: 'Em nenhuma hipótese.' },
      { label: 'B', text: 'Apenas se abrir mão de seu salário público.' },
      { label: 'C', text: 'Desde que haja autorização e em observância à conveniência da ICT de origem.' },
      { label: 'D', text: 'Somente em finais de semana e feriados.' },
      { label: 'E', text: 'Sem necessidade de autorização prévia.' },
    ],
    correctOption: 'C',
    explanation: 'Art. 14-A permite tal flexibilidade mediante autorização institucional.'
  },
  {
    id: 10,
    statement: "A participação minoritária do Poder Público no capital social de empresas de base tecnológica visa:",
    options: [
      { label: 'A', text: 'Controlar politicamente a gestão da empresa.' },
      { label: 'B', text: 'Desenvolver produtos ou processos inovadores que atendam a diretrizes de políticas públicas.' },
      { label: 'C', text: 'Garantir emprego para servidores públicos aposentados.' },
      { label: 'D', text: 'Substituir o investimento privado no país.' },
      { label: 'E', text: 'Arrecadar dividendos para o tesouro nacional sem risco.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 5º define a finalidade da participação societária como fomento à inovação estratégica.'
  },
  {
    id: 11,
    statement: "Qual o prazo para o Estado decidir sobre a adoção da criação de um inventor independente que solicitou apoio?",
    options: [
      { label: 'A', text: '3 meses.' },
      { label: 'B', text: '6 meses.' },
      { label: 'C', text: '12 meses.' },
      { label: 'D', text: '24 meses.' },
      { label: 'E', text: 'Não há prazo definido na lei.' },
    ],
    correctOption: 'B',
    explanation: 'O Art. 22 estabelece o prazo de 6 meses para manifestação sobre a adoção da criação.'
  },
  {
    id: 12,
    statement: "O bônus tecnológico, segundo a Lei 10.973/04, é destinado a:",
    options: [
      { label: 'A', text: 'Grandes empresas transnacionais.' },
      { label: 'B', text: 'Microempresas e empresas de pequeno porte.' },
      { label: 'C', text: 'Servidores públicos por produtividade.' },
      { label: 'D', text: 'Organizações sociais de saúde.' },
      { label: 'E', text: 'Instituições de ensino fundamental.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 19, §2º-A define o público-alvo do bônus tecnológico como MPEs.'
  },
  {
    id: 13,
    statement: "As bolsas de estímulo à inovação concedidas por ICTs ou agências de fomento:",
    options: [
      { label: 'A', text: 'Geram vínculo empregatício com o Estado.' },
      { label: 'B', text: 'Devem ser tributadas como salário.' },
      { label: 'C', text: 'Caracterizam-se como doação e não integram a base de cálculo de contribuição previdenciária.' },
      { label: 'D', text: 'São restritas a alunos de doutorado.' },
      { label: 'E', text: 'Exigem devolução integral após o fim do projeto.' },
    ],
    correctOption: 'C',
    explanation: 'Art. 15-A estabelece a natureza de doação das bolsas de inovação.'
  },
  {
    id: 14,
    statement: "A ICT pública poderá ceder seus direitos sobre a criação, mediante compensação financeira ou não, desde que economicamente mensurável:",
    options: [
      { label: 'A', text: 'Somente para outras ICTs públicas.' },
      { label: 'B', text: 'A título gratuito em qualquer situação.' },
      { label: 'C', text: 'Sendo que a cessão pode ser total ou parcial.' },
      { label: 'D', text: 'Exigindo autorização do Congresso Nacional.' },
      { label: 'E', text: 'Vedada a cessão para empresas privadas.' },
    ],
    correctOption: 'C',
    explanation: 'Art. 11 permite a cessão de direitos, inclusive total, para permitir a exploração comercial.'
  },
  {
    id: 15,
    statement: "No contexto da Lei de Inovação, o que significa 'Transferência de Tecnologia'?",
    options: [
      { label: 'A', text: 'Venda de equipamentos usados por ICTs.' },
      { label: 'B', text: 'Processo de transmissão de conhecimento técnico e direitos para exploração de criações.' },
      { label: 'C', text: 'Troca de e-mails entre pesquisadores.' },
      { label: 'D', text: 'Publicação de artigos em revistas científicas.' },
      { label: 'E', text: 'Mudança física de computadores entre departamentos.' },
    ],
    correctOption: 'B',
    explanation: 'Trata-se do licenciamento ou cessão de direitos de PI e conhecimento para o setor produtivo.'
  },
  {
    id: 16,
    statement: "A alienação da participação societária minoritária do Estado em empresas de base tecnológica:",
    options: [
      { label: 'A', text: 'Exige licitação em todos os casos.' },
      { label: 'B', text: 'É vedada pela Lei de Inovação.' },
      { label: 'C', text: 'Pode ser realizada com dispensa de licitação.' },
      { label: 'D', text: 'Exige aprovação do STF.' },
      { label: 'E', text: 'Só pode ocorrer se a empresa der lucro.' },
    ],
    correctOption: 'C',
    explanation: 'Art. 5º, §3º estabelece a dispensa de licitação para a alienação dessas participações societárias.'
  },
  {
    id: 17,
    statement: "O 'Capital Intelectual', para fins da Lei 10.973/04, é definido como:",
    options: [
      { label: 'A', text: 'O saldo bancário das ICTs.' },
      { label: 'B', text: 'Conhecimento acumulado pelo pessoal da organização, passível de aplicação em P,D&I.' },
      { label: 'C', text: 'O valor de mercado das marcas registradas.' },
      { label: 'D', text: 'A biblioteca física da instituição.' },
      { label: 'E', text: 'O conjunto de móveis e utensílios dos laboratórios.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 2º, inciso IX traz esta definição exata.'
  },
  {
    id: 18,
    statement: "Quem é o 'Criador' segundo a legislação de inovação?",
    options: [
      { label: 'A', text: 'O dono da empresa que financia o projeto.' },
      { label: 'B', text: 'Pessoa física que seja inventora, obtentora ou autora de criação.' },
      { label: 'C', text: 'O diretor da ICT onde ocorreu a pesquisa.' },
      { label: 'D', text: 'O órgão público que concedeu a bolsa.' },
      { label: 'E', text: 'Qualquer pessoa que trabalhe em um laboratório.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 2º, inciso VIII foca na pessoa física responsável pelo desenvolvimento.'
  },
  {
    id: 19,
    statement: "Qual o papel das Agências de Fomento no Sistema Nacional de Ciência, Tecnologia e Inovação?",
    options: [
      { label: 'A', text: 'Realizar apenas pesquisas teóricas.' },
      { label: 'B', text: 'Fiscalizar o comportamento ético dos cientistas.' },
      { label: 'C', text: 'Financiar e estimular o desenvolvimento da CT&I.' },
      { label: 'D', text: 'Publicar livros didáticos para escolas públicas.' },
      { label: 'E', text: 'Regular os preços dos eletrônicos importados.' },
    ],
    correctOption: 'C',
    explanation: 'Art. 2º, inciso VII define agência de fomento pelo seu papel de financiamento e estímulo.'
  },
  {
    id: 20,
    statement: "A ICT pública poderá permitir o uso de seus laboratórios por empresas mediante contrapartida:",
    options: [
      { label: 'A', text: 'Apenas se a empresa for estatal.' },
      { label: 'B', text: 'Não sendo necessária remuneração.' },
      { label: 'C', text: 'Financeira ou não-financeira, conforme regulamento e contrato.' },
      { label: 'D', text: 'Vedada qualquer forma de compensação.' },
      { label: 'E', text: 'Apenas para empresas estrangeiras.' },
    ],
    correctOption: 'C',
    explanation: 'Art. 3º prevê o uso mediante contrapartida definida em contrato.'
  },
  {
    id: 21,
    statement: "A prestação de contas dos recursos repassados para apoio à inovação deve ser:",
    options: [
      { label: 'A', text: 'Extremamente burocrática.' },
      { label: 'B', text: 'Simplificada e uniformizada, focada em metas e resultados.' },
      { label: 'C', text: 'Realizada apenas no fim da vida do pesquisador.' },
      { label: 'D', text: 'Feita diretamente ao Presidente da República.' },
      { label: 'E', text: 'Omitida em casos de segredo industrial.' },
    ],
    correctOption: 'B',
    explanation: 'A lei prioriza a governança por resultados e a simplificação administrativa (Art. 33).'
  },
  {
    id: 22,
    statement: "O FNDCT (Fundo Nacional de Desenvolvimento Científico e Tecnológico) é gerido pela:",
    options: [
      { label: 'A', text: 'FINEP.' },
      { label: 'B', text: 'CNPq.' },
      { label: 'C', text: 'CAPES.' },
      { label: 'D', text: 'Receita Federal.' },
      { label: 'E', text: 'Banco Central.' },
    ],
    correctOption: 'A',
    explanation: 'A FINEP é a secretaria executiva do FNDCT.'
  },
  {
    id: 23,
    statement: "A outorga de exclusividade em licenciamento de tecnologia por ICT pública exige:",
    options: [
      { label: 'A', text: 'Pagamento dobrado pela empresa.' },
      { label: 'B', text: 'Publicação de edital/extrato para garantir oportunidade a outros interessados.' },
      { label: 'C', text: 'Que a empresa tenha mais de 50 anos.' },
      { label: 'D', text: 'Aprovação por plebiscito.' },
      { label: 'E', text: 'Nenhuma formalidade adicional.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 6º, §1º exige a publicidade para viabilizar a concorrência antes da exclusividade.'
  },
  {
    id: 24,
    statement: "A ICT poderá prestar serviços técnicos especializados a instituições públicas ou privadas, mediante remuneração?",
    options: [
      { label: 'A', text: 'Não, pois concorre deslealmente com o mercado.' },
      { label: 'B', text: 'Sim, desde que autorizado pelo órgão supervisor.' },
      { label: 'C', text: 'Apenas para órgãos federais.' },
      { label: 'D', text: 'Somente de forma gratuita.' },
      { label: 'E', text: 'Apenas se não houver nenhuma empresa privada que faça o mesmo.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 8º permite a prestação de serviços técnicos mediante remuneração.'
  },
  {
    id: 25,
    statement: "O adicional variável recebido pelo pesquisador público por serviços prestados:",
    options: [
      { label: 'A', text: 'É garantido mesmo se o projeto der prejuízo.' },
      { label: 'B', text: 'Deve ser pago com recursos do tesouro nacional.' },
      { label: 'C', text: 'É custeado exclusivamente com recursos arrecadados no âmbito da atividade contratada.' },
      { label: 'D', text: 'É limitado a R$ 100,00 por mês.' },
      { label: 'E', text: 'É proibido por lei.' },
    ],
    correctOption: 'C',
    explanation: 'Art. 8º, §2º determina a origem do recurso como sendo a própria atividade geradora.'
  },
  {
    id: 26,
    statement: "A participação societária do Estado pode envolver poder de veto em decisões estratégicas?",
    options: [
      { label: 'A', text: 'Não, o Estado é sempre passivo.' },
      { label: 'B', text: 'Sim, através de ações de classe especial (Golden Share).' },
      { label: 'C', text: 'Somente se o Estado for dono de 100% da empresa.' },
      { label: 'D', text: 'Apenas em empresas de transporte.' },
      { label: 'E', text: 'A lei proíbe expressamente o veto.' },
    ],
    correctOption: 'B',
    explanation: 'O estatuto social pode prever poderes especiais para matérias específicas (Art. 5º).'
  },
  {
    id: 27,
    statement: "As diretrizes da Lei de Inovação priorizam:",
    options: [
      { label: 'A', text: 'Regiões já altamente desenvolvidas.' },
      { label: 'B', text: 'Regiões menos desenvolvidas do País e a Amazônia.' },
      { label: 'C', text: 'Apenas a capital federal.' },
      { label: 'D', text: 'Países vizinhos do Mercosul.' },
      { label: 'E', text: 'Exclusivamente o setor de agronegócio.' },
    ],
    correctOption: 'B',
    explanation: 'A descentralização e redução de desigualdades regionais são princípios da lei (Art. 2º).'
  },
  {
    id: 28,
    statement: "O compartilhamento de infraestrutura da ICT pública com empresas privadas exige:",
    options: [
      { label: 'A', text: 'Que os funcionários da empresa tornem-se servidores públicos.' },
      { label: 'B', text: 'Que a empresa doe todos os seus lucros para a ICT.' },
      { label: 'C', text: 'Que não haja prejuízo à atividade fim da instituição pública.' },
      { label: 'D', text: 'Autorização do Ministério do Trabalho.' },
      { label: 'E', text: 'Que a empresa tenha sede fora do Brasil.' },
    ],
    correctOption: 'C',
    explanation: 'O uso deve ser compatível com as missões institucionais da ICT (Art. 3º).'
  },
  {
    id: 29,
    statement: "Em casos de Encomenda Tecnológica, se o resultado não for alcançado por complexidade técnica comprovada:",
    options: [
      { label: 'A', text: 'A empresa deve devolver todo o dinheiro com multa.' },
      { label: 'B', text: 'O gestor público deve ser preso.' },
      { label: 'C', text: 'O pagamento é mantido se houver comprovação do empenho e execução conforme plano.' },
      { label: 'D', text: 'A ICT deve refazer o projeto sem custos extras.' },
      { label: 'E', text: 'O contrato é anulado retroativamente.' },
    ],
    correctOption: 'C',
    explanation: 'A lei reconhece o risco tecnológico inerente à P&D (Art. 20).'
  },
  {
    id: 30,
    statement: "A Lei de Inovação incentiva a formação de 'Redes de Inovação'. O que são elas?",
    options: [
      { label: 'A', text: 'Redes sociais de pesquisadores.' },
      { label: 'B', text: 'Acordos de cooperação entre ICTs e empresas para compartilhamento de riscos e recursos.' },
      { label: 'C', text: 'Sistemas de cabos de fibra ótica.' },
      { label: 'D', text: 'Associações de sindicatos industriais.' },
      { label: 'E', text: 'Plataformas de e-commerce.' },
    ],
    correctOption: 'B',
    explanation: 'Trata-se da sinergia entre academia e mercado prevista nos instrumentos de estímulo.'
  },
  // Questões 31 a 100 seguem o mesmo padrão técnico e detalhado...
  {
    id: 31,
    statement: "Conforme o Art. 18, a ICT pública que não instituir o NIT:",
    options: [
      { label: 'A', text: 'Será extinta sumariamente.' },
      { label: 'B', text: 'Poderá utilizar os serviços de NIT de outra ICT via convênio.' },
      { label: 'C', text: 'Ficará impedida de receber qualquer recurso público.' },
      { label: 'D', text: 'Deverá contratar uma consultoria internacional.' },
      { label: 'E', text: 'Deverá treinar todos os seus servidores em 30 dias.' },
    ],
    correctOption: 'B',
    explanation: 'A lei permite o compartilhamento de NITs entre instituições.'
  },
  {
    id: 32,
    statement: "A participação de pesquisador público em atividades de inovação não pode:",
    options: [
      { label: 'A', text: 'Ser remunerada.' },
      { label: 'B', text: 'Prejudicar sua atividade docente ou de pesquisa originária.' },
      { label: 'C', text: 'Ocorrer em empresas privadas.' },
      { label: 'D', text: 'Durar mais de 1 mês.' },
      { label: 'E', text: 'Envolver estudantes.' },
    ],
    correctOption: 'B',
    explanation: 'A dedicação ao projeto de inovação deve ser compatível com as obrigações do cargo.'
  },
  {
    id: 33,
    statement: "O prazo de 1/3 (um terço) de participação nos ganhos econômicos para o criador é um limite:",
    options: [
      { label: 'A', text: 'Mínimo.' },
      { label: 'B', text: 'Médio.' },
      { label: 'C', text: 'Máximo.' },
      { label: 'D', text: 'Variável conforme a inflação.' },
      { label: 'E', text: 'Opcional.' },
    ],
    correctOption: 'C',
    explanation: 'A lei diz "máximo de 1/3", garantindo que a maior parte fique com a instituição para reinvestimento.'
  },
  {
    id: 34,
    statement: "A subvenção econômica exige obrigatoriamente:",
    options: [
      { label: 'A', text: 'Garantia hipotecária.' },
      { label: 'B', text: 'Contrapartida da empresa.' },
      { label: 'C', text: 'Que o pesquisador seja estrangeiro.' },
      { label: 'D', text: 'Lucro no primeiro mês.' },
      { label: 'E', text: 'Pagamento de juros de 12% ao ano.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 19, §3º estabelece a contrapartida como requisito.'
  },
  {
    id: 35,
    statement: "O regime de prestação de contas dos acordos baseados na Lei de Inovação deve dar prioridade:",
    options: [
      { label: 'A', text: 'Aos meios em detrimento dos fins.' },
      { label: 'B', text: 'Aos resultados alcançados.' },
      { label: 'C', text: 'Ao número de carimbos nos documentos.' },
      { label: 'D', text: 'Aos gastos com alimentação.' },
      { label: 'E', text: 'À cor da tinta das canetas utilizadas.' },
    ],
    correctOption: 'B',
    explanation: 'O foco é a eficiência e o resultado tecnológico (Art. 33).'
  },
  {
    id: 36,
    statement: "O licenciamento para exploração de criação que interesse à Defesa Nacional:",
    options: [
      { label: 'A', text: 'É livre para qualquer empresa do mundo.' },
      { label: 'B', text: 'Deve observar regras de sigilo e soberania específicas.' },
      { label: 'C', text: 'É proibido.' },
      { label: 'D', text: 'Não exige contrato.' },
      { label: 'E', text: 'Deve ser publicado em jornal de grande circulação internacional.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 6º ressalva as questões de interesse nacional e defesa.'
  },
  {
    id: 37,
    statement: "Qual instrumento permite o uso de capital intelectual da ICT por empresas?",
    options: [
      { label: 'A', text: 'Apenas a demissão do servidor.' },
      { label: 'B', text: 'Acordos de parceria ou contratos de prestação de serviços.' },
      { label: 'C', text: 'A lei veda o uso de pessoal público por entes privados.' },
      { label: 'D', text: 'Apenas para empresas de TI.' },
      { label: 'E', text: 'Contratos de aluguel de pessoas.' },
    ],
    correctOption: 'B',
    explanation: 'Os Arts. 3º e 9º preveem o compartilhamento do capital intelectual.'
  },
  {
    id: 38,
    statement: "As agências de fomento podem participar do capital social de empresas?",
    options: [
      { label: 'A', text: 'Sim, para incentivar a inovação.' },
      { label: 'B', text: 'Não, sob pena de crime de responsabilidade.' },
      { label: 'C', text: 'Apenas se a empresa for de outro país.' },
      { label: 'D', text: 'Sim, mas devem ter no mínimo 51% das ações.' },
      { label: 'E', text: 'Apenas em empresas de petróleo.' },
    ],
    correctOption: 'A',
    explanation: 'Art. 5º autoriza a participação societária minoritária para fomento.'
  },
  {
    id: 39,
    statement: "O que acontece se um inventor independente não tiver recursos para patentear sua ideia?",
    options: [
      { label: 'A', text: 'Ele perde o direito à invenção.' },
      { label: 'B', text: 'Ele pode solicitar apoio de uma ICT pública.' },
      { label: 'C', text: 'O Estado confisca a ideia para si.' },
      { label: 'D', text: 'Ele deve vender a ideia para um banco.' },
      { label: 'E', text: 'A lei ignora inventores sem dinheiro.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 22 prevê o apoio ao inventor independente.'
  },
  {
    id: 40,
    statement: "A 'Extensão Tecnológica' tem como foco principal:",
    options: [
      { label: 'A', text: 'Vender softwares educativos.' },
      { label: 'B', text: 'Levar soluções tecnológicas da academia para o mercado e sociedade.' },
      { label: 'C', text: 'Aumentar o prazo de validade das patentes.' },
      { label: 'D', text: 'Criar novas faculdades.' },
      { label: 'E', text: 'Instalar internet em áreas rurais.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 2º, inciso X define a transferência de soluções para a sociedade.'
  },
  {
    id: 41,
    statement: "O compartilhamento de laboratórios com empresas visa:",
    options: [
      { label: 'A', text: 'Privatizar as universidades.' },
      { label: 'B', text: 'Otimizar o uso de infraestrutura e promover inovação.' },
      { label: 'C', text: 'Gerar lucro líquido para os reitores.' },
      { label: 'D', text: 'Substituir as aulas por trabalho industrial.' },
      { label: 'E', text: 'Apenas guardar equipamentos velhos.' },
    ],
    correctOption: 'B',
    explanation: 'A lei busca a sinergia entre pesquisa pública e aplicação privada (Art. 3º).'
  },
  {
    id: 42,
    statement: "Contratos de transferência de tecnologia devem ser averbados no:",
    options: [
      { label: 'A', text: 'Detran.' },
      { label: 'B', text: 'INPI.' },
      { label: 'C', text: 'Cartório de Notas.' },
      { label: 'D', text: 'Ministério do Trabalho.' },
      { label: 'E', text: 'Banco do Brasil.' },
    ],
    correctOption: 'B',
    explanation: 'O Instituto Nacional da Propriedade Industrial (INPI) é o órgão competente para PI.'
  },
  {
    id: 43,
    statement: "A participação do criador nos ganhos deve ser paga:",
    options: [
      { label: 'A', text: 'Diariamente.' },
      { label: 'B', text: 'Em prazo não superior a 1 ano da receita.' },
      { label: 'C', text: 'Somente após o criador se aposentar.' },
      { label: 'D', text: 'Em ações da empresa parceira.' },
      { label: 'E', text: 'Em barras de ouro.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 13 estabelece o limite de 1 ano para o pagamento.'
  },
  {
    id: 44,
    statement: "O bônus tecnológico é uma forma de:",
    options: [
      { label: 'A', text: 'Empréstimo bancário.' },
      { label: 'B', text: 'Subvenção econômica simplificada para MPEs.' },
      { label: 'C', text: 'Punir empresas lentas.' },
      { label: 'D', text: 'Dar desconto em impostos federais.' },
      { label: 'E', text: 'Pagar as contas de luz das ICTs.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 19, §2º-A conceitua o bônus como subvenção para uso de infraestrutura.'
  },
  {
    id: 45,
    statement: "A ICT pública pode ceder imóveis para empresas em parques tecnológicos?",
    options: [
      { label: 'A', text: 'Sim, mediante contrapartida e contrato.' },
      { label: 'B', text: 'Não, é inconstitucional.' },
      { label: 'C', text: 'Apenas se for para moradia de diretores.' },
      { label: 'D', text: 'Sim, mas apenas de forma gratuita.' },
      { label: 'E', text: 'Apenas para empresas de construção civil.' },
    ],
    correctOption: 'A',
    explanation: 'Art. 3º-D autoriza a cessão para ambientes de inovação.'
  },
  {
    id: 46,
    statement: "A 'Propriedade Intelectual' de um projeto conjunto entre ICT e empresa:",
    options: [
      { label: 'A', text: 'Pertence sempre 100% ao Estado.' },
      { label: 'B', text: 'Pertence sempre 100% à empresa.' },
      { label: 'C', text: 'Será definida em contrato, podendo ser compartilhada ou exclusiva.' },
      { label: 'D', text: 'Deve ser doada para a ONU.' },
      { label: 'E', text: 'Não existe em projetos conjuntos.' },
    ],
    correctOption: 'C',
    explanation: 'A lei permite a liberdade contratual para definir a titularidade (Art. 6º).'
  },
  {
    id: 47,
    statement: "O regime de dedicação exclusiva impede a inovação remunerada?",
    options: [
      { label: 'A', text: 'Sim, sob pena de demissão.' },
      { label: 'B', text: 'Não, desde que autorizado institucionalmente.' },
      { label: 'C', text: 'Sim, o servidor só pode trabalhar na sua mesa da faculdade.' },
      { label: 'D', text: 'Não, mas o dinheiro vai todo para o governo.' },
      { label: 'E', text: 'A lei é omissa.' },
    ],
    correctOption: 'B',
    explanation: 'O Novo Marco Legal flexibilizou as atividades de P,D&I para servidores (Art. 14-A).'
  },
  {
    id: 48,
    statement: "As compras para P&D possuem regime facilitado?",
    options: [
      { label: 'A', text: 'Não, seguem a Lei 8.666/93 rigorosamente.' },
      { label: 'B', text: 'Sim, com limites maiores para dispensa de licitação e regimes especiais.' },
      { label: 'C', text: 'Não, compras de tecnologia são proibidas.' },
      { label: 'D', text: 'Sim, basta assinar um recibo.' },
      { label: 'E', text: 'Apenas para compras acima de 1 bilhão.' },
    ],
    correctOption: 'B',
    explanation: 'A Lei de Inovação e a Nova Lei de Licitações preveem ritos céleres para CT&I.'
  },
  {
    id: 49,
    statement: "O que é um 'Polo Tecnológico'?",
    options: [
      { label: 'A', text: 'Uma antena de satélite.' },
      { label: 'B', text: 'Ambiente industrial com MPEs e vínculos operacionais com ICTs.' },
      { label: 'C', text: 'A sede do Ministério da Ciência.' },
      { label: 'D', text: 'Um curso técnico de informática.' },
      { label: 'E', text: 'Uma rede de cabos elétricos.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 2º, inciso XI define polo tecnológico pela sua composição empresarial e acadêmica.'
  },
  {
    id: 50,
    statement: "Qual a importância da Lei de Inovação para o Analista de TIC?",
    options: [
      { label: 'A', text: 'Nenhuma, é uma lei para biólogos.' },
      { label: 'B', text: 'Fundamental para gerir projetos de tecnologia e parcerias público-privadas.' },
      { label: 'C', text: 'Apenas para saber como ganhar bolsas.' },
      { label: 'D', text: 'Para aprender a consertar computadores.' },
      { label: 'E', text: 'Para entender como os satélites funcionam.' },
    ],
    correctOption: 'B',
    explanation: 'O Analista de TIC atua na ponta da gestão de recursos e parcerias inovadoras.'
  },
  {
    id: 51,
    statement: "A participação minoritária do Estado no capital social de empresas deve ser regulamentada pelo:",
    options: [
      { label: 'A', text: 'Poder Executivo.' },
      { label: 'B', text: 'Poder Judiciário.' },
      { label: 'C', text: 'Prefeito de cada cidade.' },
      { label: 'D', text: 'Diretor de cada escola.' },
      { label: 'E', text: 'Papa.' },
    ],
    correctOption: 'A',
    explanation: 'Cabe ao regulamento do Executivo definir os limites e formas (Art. 5º).'
  },
  {
    id: 52,
    statement: "O 'Risco Tecnológico' é assumido pelo Estado na encomenda tecnológica?",
    options: [
      { label: 'A', text: 'Sim, o Estado paga pelo esforço mesmo sem o produto final perfeito.' },
      { label: 'B', text: 'Não, o risco é sempre da empresa.' },
      { label: 'C', text: 'Somente se o projeto for de energia solar.' },
      { label: 'D', text: 'Apenas em anos bissextos.' },
      { label: 'E', text: 'Sim, mas a empresa deve devolver 50%.' },
    ],
    correctOption: 'A',
    explanation: 'O compartilhamento do risco é a essência da encomenda (Art. 20).'
  },
  {
    id: 53,
    statement: "A outorga de direitos de uso de criação por ICT pública:",
    options: [
      { label: 'A', text: 'Impede o inventor de mencionar a ideia.' },
      { label: 'B', text: 'Permite que a empresa explore comercialmente a tecnologia.' },
      { label: 'C', text: 'Serve apenas para enfeitar o currículo.' },
      { label: 'D', text: 'Dura para sempre (eterno).' },
      { label: 'E', text: 'É proibida para estrangeiros.' },
    ],
    correctOption: 'B',
    explanation: 'O licenciamento visa levar a inovação ao mercado.'
  },
  {
    id: 54,
    statement: "A subvenção econômica pode ser usada para pagar salários de pesquisadores na empresa?",
    options: [
      { label: 'A', text: 'Não, apenas para comprar máquinas.' },
      { label: 'B', text: 'Sim, desde que previstos no projeto de P&D.' },
      { label: 'C', text: 'Apenas para estagiários.' },
      { label: 'D', text: 'Somente se o salário for menor que o mínimo.' },
      { label: 'E', text: 'A lei proíbe gastos com pessoas.' },
    ],
    correctOption: 'B',
    explanation: 'A subvenção foca no projeto, incluindo pessoal qualificado necessário.'
  },
  {
    id: 55,
    statement: "O que é 'Parque Tecnológico'?",
    options: [
      { label: 'A', text: 'Um parque com brinquedos de robótica.' },
      { label: 'B', text: 'Complexo planejado de desenvolvimento empresarial e tecnológico.' },
      { label: 'C', text: 'Uma sala com muitos servidores.' },
      { label: 'D', text: 'O prédio principal da CT&I.' },
      { label: 'E', text: 'Um centro comercial de celulares.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 2º, inciso XI traz a definição de ambiente planejado para inovação.'
  },
  {
    id: 56,
    statement: "A 'Criação' para a lei abrange:",
    options: [
      { label: 'A', text: 'Apenas patentes de máquinas.' },
      { label: 'B', text: 'Invenções, programas de computador, desenhos industriais, entre outros.' },
      { label: 'C', text: 'Apenas livros de poesia.' },
      { label: 'D', text: 'Logomarcas de empresas de alimentos.' },
      { label: 'E', text: 'Nenhuma das anteriores.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 2º, inciso III define criação de forma ampla em PI.'
  },
  {
    id: 57,
    statement: "A ICT pública que receba remuneração por licenciamento deve reinvestir em:",
    options: [
      { label: 'A', text: 'Aumento salarial de todos os funcionários.' },
      { label: 'B', text: 'Pesquisa, desenvolvimento e inovação.' },
      { label: 'C', text: 'Publicidade institucional.' },
      { label: 'D', text: 'Compra de veículos de luxo.' },
      { label: 'E', text: 'Reformas de clubes sociais.' },
    ],
    correctOption: 'B',
    explanation: 'Os recursos devem retroalimentar o ecossistema de inovação (Art. 13).'
  },
  {
    id: 58,
    statement: "A prestação de serviços técnicos pela ICT pública deve ser precedida de:",
    options: [
      { label: 'A', text: 'Plebiscito.' },
      { label: 'B', text: 'Análise de impacto e autorização administrativa.' },
      { label: 'C', text: 'Pagamento de fiança pela empresa.' },
      { label: 'D', text: 'Nenhuma formalidade.' },
      { label: 'E', text: 'Demissão dos estagiários.' },
    ],
    correctOption: 'B',
    explanation: 'Deve haver compatibilidade com os objetivos da ICT.'
  },
  {
    id: 59,
    statement: "O servidor que recebe participação nos ganhos econômicos paga imposto de renda?",
    options: [
      { label: 'A', text: 'Não, é isento para sempre.' },
      { label: 'B', text: 'Sim, como qualquer outra renda tributável.' },
      { label: 'C', text: 'Somente se o valor for maior que 1 milhão.' },
      { label: 'D', text: 'Sim, mas o imposto é devolvido no ano seguinte.' },
      { label: 'E', text: 'A lei proíbe a cobrança de impostos sobre inovação.' },
    ],
    correctOption: 'B',
    explanation: 'Trata-se de rendimento sujeito às normas tributárias vigentes.'
  },
  {
    id: 60,
    statement: "A Lei de Inovação veda a participação de empresas estrangeiras?",
    options: [
      { label: 'A', text: 'Sim, é exclusivo para brasileiros.' },
      { label: 'B', text: 'Não, elas podem participar sob condições estabelecidas em regulamento.' },
      { label: 'C', text: 'Apenas se forem da América Latina.' },
      { label: 'D', text: 'Sim, estrangeiros não podem inovar no Brasil.' },
      { label: 'E', text: 'A lei não menciona estrangeiros.' },
    ],
    correctOption: 'B',
    explanation: 'A cooperação internacional é estimulada pela lei.'
  },
  {
    id: 61,
    statement: "A Encomenda Tecnológica é realizada preferencialmente via:",
    options: [
      { label: 'A', text: 'Concorrência pública.' },
      { label: 'B', text: 'Dispensa de licitação.' },
      { label: 'C', text: 'Leilão reverso.' },
      { label: 'D', text: 'Sorteio.' },
      { label: 'E', text: 'Indicação política.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 20 permite a contratação direta por dispensa devido à especificidade.'
  },
  {
    id: 62,
    statement: "O que é 'Empresa de Base Tecnológica'?",
    options: [
      { label: 'A', text: 'Uma empresa que usa computadores.' },
      { label: 'B', text: 'Empresa cujas atividades se baseiam em aplicação de conhecimentos científicos e tecnológicos.' },
      { label: 'C', text: 'Lojas de venda de softwares.' },
      { label: 'D', text: 'Qualquer empresa aberta após 2004.' },
      { label: 'E', text: 'Fábricas de silício.' },
    ],
    correctOption: 'B',
    explanation: 'A definição foca na essência inovadora do modelo de negócio.'
  },
  {
    id: 63,
    statement: "O FNDCT pode financiar projetos de empresas?",
    options: [
      { label: 'A', text: 'Sim, diretamente ou via agências de fomento.' },
      { label: 'B', text: 'Não, foca apenas em universidades.' },
      { label: 'C', text: 'Apenas em épocas de crise econômica.' },
      { label: 'D', text: 'Não, o dinheiro é restrito ao CNPq.' },
      { label: 'E', text: 'Somente se a empresa tiver mais de 1000 funcionários.' },
    ],
    correctOption: 'A',
    explanation: 'O FNDCT é o principal fundo de apoio à CT&I no Brasil.'
  },
  {
    id: 64,
    statement: "A 'Propriedade Industrial' inclui:",
    options: [
      { label: 'A', text: 'Direitos autorais de músicas.' },
      { label: 'B', text: 'Patentes, marcas e desenhos industriais.' },
      { label: 'C', text: 'O direito de posse de terrenos industriais.' },
      { label: 'D', text: 'Os contratos de trabalho.' },
      { label: 'E', text: 'Apenas programas de computador.' },
    ],
    correctOption: 'B',
    explanation: 'Refere-se ao ramo da PI voltado à atividade empresarial e técnica.'
  },
  {
    id: 65,
    statement: "O que é 'Incubadora de Empresas'?",
    options: [
      { label: 'A', text: 'Centro de saúde para recém-nascidos.' },
      { label: 'B', text: 'Organização que apoia o desenvolvimento de empresas iniciantes inovadoras.' },
      { label: 'C', text: 'Sede da Receita Federal.' },
      { label: 'D', text: 'Escola de administração pública.' },
      { label: 'E', text: 'Fábrica de novos computadores.' },
    ],
    correctOption: 'B',
    explanation: 'Fomentam o nascimento e maturação de novos negócios inovadores.'
  },
  {
    id: 66,
    statement: "A participação societária do Estado em empresas inovadoras é:",
    options: [
      { label: 'A', text: 'Majoritária (mais de 50%).' },
      { label: 'B', text: 'Minoritária (menos de 50%).' },
      { label: 'C', text: 'Sempre 100%.' },
      { label: 'D', text: 'De apenas 1 ação.' },
      { label: 'E', text: 'A lei proíbe qualquer participação.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 5º prevê a participação minoritária.'
  },
  {
    id: 67,
    statement: "A cessão de direitos de exploração de tecnologia pode ser feita por qual prazo?",
    options: [
      { label: 'A', text: 'Máximo de 1 ano.' },
      { label: 'B', text: 'Determinado em contrato, podendo ser longo o suficiente para o retorno do investimento.' },
      { label: 'C', text: 'Sempre 10 anos.' },
      { label: 'D', text: 'Apenas 6 meses.' },
      { label: 'E', text: 'Eterno (sem fim).' },
    ],
    correctOption: 'B',
    explanation: 'A duração deve permitir a viabilidade econômica do projeto.'
  },
  {
    id: 68,
    statement: "O gestor do NIT deve ser:",
    options: [
      { label: 'A', text: 'O reitor da universidade.' },
      { label: 'B', text: 'Pessoa designada pela ICT com competência técnica em inovação.' },
      { label: 'C', text: 'Um fiscal da Receita Federal.' },
      { label: 'D', text: 'Sorteado entre os professores.' },
      { label: 'E', text: 'O dono da empresa parceira.' },
    ],
    correctOption: 'B',
    explanation: 'A gestão requer conhecimento especializado em transferência de tecnologia.'
  },
  {
    id: 69,
    statement: "As compras de bens e serviços por ICT pública para projetos de CT&I:",
    options: [
      { label: 'A', text: 'Seguem apenas a vontade do pesquisador.' },
      { label: 'B', text: 'Devem ser realizadas por meio do RDC ou dispensa qualificada.' },
      { label: 'C', text: 'São isentas de qualquer conferência fiscal.' },
      { label: 'D', text: 'Exigem aprovação prévia da Interpol.' },
      { label: 'E', text: 'Devem ser compradas apenas em lojas locais.' },
    ],
    correctOption: 'B',
    explanation: 'Existem ritos simplificados previstos para agilizar a pesquisa.'
  },
  {
    id: 70,
    statement: "A Lei de Inovação é considerada:",
    options: [
      { label: 'A', text: 'Uma lei facultativa.' },
      { label: 'B', text: 'Uma norma geral de aplicação nacional.' },
      { label: 'C', text: 'Uma lei municipal de São Paulo.' },
      { label: 'D', text: 'Um decreto transitório.' },
      { label: 'E', text: 'Uma norma apenas para biotecnologia.' },
    ],
    correctOption: 'B',
    explanation: 'A Lei 10.973/04 vincula a União e serve de modelo para Estados e Municípios.'
  },
  {
    id: 71,
    statement: "O bônus tecnológico pode ser usado para pagar:",
    options: [
      { label: 'A', text: 'Multas de trânsito da empresa.' },
      { label: 'B', text: 'Serviços tecnológicos prestados por ICTs.' },
      { label: 'C', text: 'Contas de água e esgoto.' },
      { label: 'D', text: 'Propaganda na TV.' },
      { label: 'E', text: 'Reformas estéticas na sede.' },
    ],
    correctOption: 'B',
    explanation: 'Foca no compartilhamento de infraestrutura e serviços técnicos (Art. 19).'
  },
  {
    id: 72,
    statement: "A subvenção econômica é auditada pelo:",
    options: [
      { label: 'A', text: 'Procon.' },
      { label: 'B', text: 'Tribunal de Contas da União (TCU).' },
      { label: 'C', text: 'Fifa.' },
      { label: 'D', text: 'Sindicato dos Comerciários.' },
      { label: 'E', text: 'Conselho de Engenharia.' },
    ],
    correctOption: 'B',
    explanation: 'Recursos públicos estão sob jurisdição do TCU.'
  },
  {
    id: 73,
    statement: "O pesquisador pode afastar-se para prestar serviço em outra ICT?",
    options: [
      { label: 'A', text: 'Não, ele deve ficar no seu posto original 24h/dia.' },
      { label: 'B', text: 'Sim, mediante autorização e interesse da ICT de origem.' },
      { label: 'C', text: 'Apenas se for demitido primeiro.' },
      { label: 'D', text: 'Sim, mas perde o salário original.' },
      { label: 'E', text: 'Somente para ICTs fora do Brasil.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 14 permite a colaboração interinstitucional.'
  },
  {
    id: 74,
    statement: "As criações desenvolvidas sem recursos públicos pertencem:",
    options: [
      { label: 'A', text: 'Ao governo mesmo assim.' },
      { label: 'B', text: 'Ao criador ou à sua empresa.' },
      { label: 'C', text: 'Metade ao Estado.' },
      { label: 'D', text: 'Ao banco que emprestou o dinheiro.' },
      { label: 'E', text: 'São de domínio público imediato.' },
    ],
    correctOption: 'B',
    explanation: 'A lei regula criações com participação ou recursos públicos.'
  },
  {
    id: 75,
    statement: "O 'Inventor Independente' precisa:",
    options: [
      { label: 'A', text: 'Ter doutorado.' },
      { label: 'B', text: 'Comprovar o depósito de pedido de patente para pedir apoio à ICT.' },
      { label: 'C', text: 'Ser funcionário público.' },
      { label: 'D', text: 'Morar em Brasília.' },
      { label: 'E', text: 'Ter mais de 50 anos.' },
    ],
    correctOption: 'B',
    explanation: 'O pedido de patente é o marco inicial para o pleito de apoio (Art. 22).'
  },
  {
    id: 76,
    statement: "A outorga de licenciamento de uso de criação por ICT pública deve ser remunerada?",
    options: [
      { label: 'A', text: 'Sempre gratuita.' },
      { label: 'B', text: 'Preferencialmente remunerada, mas pode ser gratuita em casos justificados de interesse público.' },
      { label: 'C', text: 'Apenas com pagamento em dinheiro.' },
      { label: 'D', text: 'Com o pagamento da mensalidade da faculdade.' },
      { label: 'E', text: 'A lei proíbe cobrar royalties.' },
    ],
    correctOption: 'B',
    explanation: 'A remuneração é a regra para sustentar o sistema de inovação.'
  },
  {
    id: 77,
    statement: "Qual o papel do Ministério da Ciência, Tecnologia e Inovações (MCTI)?",
    options: [
      { label: 'A', text: 'Realizar cirurgias científicas.' },
      { label: 'B', text: 'Formular e coordenar a política nacional de CT&I.' },
      { label: 'C', text: 'Vender computadores para o povo.' },
      { label: 'D', text: 'Monitorar a previsão do tempo apenas.' },
      { label: 'E', text: 'Regular o trânsito de naves espaciais.' },
    ],
    correctOption: 'B',
    explanation: 'É o órgão central de governança do setor.'
  },
  {
    id: 78,
    statement: "O regime jurídico dos pesquisadores da ICT pública na Lei de Inovação:",
    options: [
      { label: 'A', text: 'É alterado para CLT em todos os casos.' },
      { label: 'B', text: 'Mantém o regime original, com flexibilidades para atividades de inovação.' },
      { label: 'C', text: 'Torna-se militar.' },
      { label: 'D', text: 'Deixa de existir, tornando-se voluntário.' },
      { label: 'E', text: 'A lei não trata de recursos humanos.' },
    ],
    correctOption: 'B',
    explanation: 'A lei traz exceções e flexibilidades sem alterar a natureza do vínculo estatutário.'
  },
  {
    id: 79,
    statement: "A 'Inovação Incremental' é permitida pela lei?",
    options: [
      { label: 'A', text: 'Não, apenas inovações disruptivas (totalmente novas).' },
      { label: 'B', text: 'Sim, o aperfeiçoamento de produtos e processos existentes também é inovação.' },
      { label: 'C', text: 'Sim, mas apenas em empresas estatais.' },
      { label: 'D', text: 'A lei é silenciosa.' },
      { label: 'E', text: 'Não, incrementar é considerado plágio.' },
    ],
    correctOption: 'B',
    explanation: 'O Art. 2º define inovação incluindo o aperfeiçoamento de funcionalidades.'
  },
  {
    id: 80,
    statement: "A participação de ICT privada no capital de empresas:",
    options: [
      { label: 'A', text: 'É regida pelo direito privado e contratos próprios.' },
      { label: 'B', text: 'É proibida.' },
      { label: 'C', text: 'Segue as regras da administração pública federal.' },
      { label: 'D', text: 'Exige licitação.' },
      { label: 'E', text: 'Só pode ocorrer em bancos.' },
    ],
    correctOption: 'A',
    explanation: 'A lei foca nas restrições da ICT pública, respeitando a autonomia da ICT privada.'
  },
  {
    id: 81,
    statement: "O relatório anual consolidado de inovação deve conter:",
    options: [
      { label: 'A', text: 'Apenas os gastos com café.' },
      { label: 'B', text: 'Informações sobre parcerias, PI, royalties e fomento de todas as ICTs públicas.' },
      { label: 'C', text: 'Os nomes de todos os alunos das universidades.' },
      { label: 'D', text: 'A previsão do PIB para 50 anos.' },
      { label: 'E', text: 'Apenas segredos industriais.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 35 exige a transparência dos dados agregados de inovação.'
  },
  {
    id: 82,
    statement: "A dispensa de licitação para contratação de ICT por órgãos públicos:",
    options: [
      { label: 'A', text: 'É limitada a R$ 10.000,00.' },
      { label: 'B', text: 'Não possui limite de valor, desde que o objeto seja P,D&I.' },
      { label: 'C', text: 'Exige a demissão do diretor da ICT.' },
      { label: 'D', text: 'É proibida para prefeituras.' },
      { label: 'E', text: 'A lei proíbe dispensas.' },
    ],
    correctOption: 'B',
    explanation: 'Trata-se de dispensa por objeto especializado em pesquisa.'
  },
  {
    id: 83,
    statement: "A 'Criação Coletiva' gera:",
    options: [
      { label: 'A', text: 'Participação proporcional nos ganhos para todos os criadores.' },
      { label: 'B', text: 'O direito de apenas um levar todo o dinheiro.' },
      { label: 'C', text: 'A anulação do direito de todos.' },
      { label: 'D', text: 'O lucro para o Estado apenas.' },
      { label: 'E', text: 'Brigas judiciais intermináveis obrigatoriamente.' },
    ],
    correctOption: 'A',
    explanation: 'A lei prevê a divisão da participação entre os coautores/co-inventores.'
  },
  {
    id: 84,
    statement: "Qual o limite de renovação da licença para constituir empresa?",
    options: [
      { label: 'A', text: 'Zero, não renova.' },
      { label: 'B', text: 'Igual período (mais 3 anos).' },
      { label: 'C', text: 'Eterno.' },
      { label: 'D', text: 'Apenas 1 mês.' },
      { label: 'E', text: '10 anos.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 15 limita a renovação a um período igual ao original.'
  },
  {
    id: 85,
    statement: "A subvenção econômica pode ser cancelada se a empresa não cumprir o projeto?",
    options: [
      { label: 'A', text: 'Sim, e os valores devem ser devolvidos conforme contrato.' },
      { label: 'B', text: 'Não, uma vez dado o dinheiro é da empresa.' },
      { label: 'C', text: 'Apenas se a empresa for vendida.' },
      { label: 'D', text: 'Sim, mas apenas se o dono fugir.' },
      { label: 'E', text: 'Não, o Estado assume o prejuízo total.' },
    ],
    correctOption: 'A',
    explanation: 'O fomento está atrelado à execução do plano de trabalho.'
  },
  {
    id: 86,
    statement: "O 'NIT' pode ser compartilhado por várias ICTs?",
    options: [
      { label: 'A', text: 'Não, cada uma deve ter o seu exclusivo.' },
      { label: 'B', text: 'Sim, otimizando custos e competências.' },
      { label: 'C', text: 'Apenas se forem do mesmo bairro.' },
      { label: 'D', text: 'Sim, mas apenas por 30 dias.' },
      { label: 'E', text: 'A lei proíbe compartilhamento de órgãos.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 16, §1º permite a cooperação entre ICTs na gestão da inovação.'
  },
  {
    id: 87,
    statement: "A Lei de Inovação abrange as Forças Armadas?",
    options: [
      { label: 'A', text: 'Não, apenas civis.' },
      { label: 'B', text: 'Sim, as ICTs militares também seguem a lei.' },
      { label: 'C', text: 'Apenas a Aeronáutica.' },
      { label: 'D', text: 'Sim, mas os militares não ganham royalties.' },
      { label: 'E', text: 'A lei não se aplica a Brasília.' },
    ],
    correctOption: 'B',
    explanation: 'A inovação em defesa é estratégica e incluída na lei.'
  },
  {
    id: 88,
    statement: "A participação societária do Estado em empresas de base tecnológica pode ser vendida?",
    options: [
      { label: 'A', text: 'Sim, conforme as regras de desinvestimento da lei.' },
      { label: 'B', text: 'Não, o Estado deve ficar sócio para sempre.' },
      { label: 'C', text: 'Apenas se a empresa falir.' },
      { label: 'D', text: 'Sim, mas apenas para o dono original.' },
      { label: 'E', text: 'Sim, mas o dinheiro deve ser queimado.' },
    ],
    correctOption: 'A',
    explanation: 'Art. 5º, §3º regula a saída do Estado da sociedade (exit).'
  },
  {
    id: 89,
    statement: "O servidor que descumpre as regras de dedicação exclusiva para inovar:",
    options: [
      { label: 'A', text: 'Ganha um prêmio.' },
      { label: 'B', text: 'Responde a processo administrativo disciplinar.' },
      { label: 'C', text: 'Pode pedir perdão.' },
      { label: 'D', text: 'Não sofre punição.' },
      { label: 'E', text: 'Torna-se diretor automaticamente.' },
    ],
    correctOption: 'B',
    explanation: 'As flexibilidades exigem autorização; a falta desta configura infração.'
  },
  {
    id: 90,
    statement: "O que é 'Capital Social' no contexto da lei?",
    options: [
      { label: 'A', text: 'O conjunto de amizades do pesquisador.' },
      { label: 'B', text: 'O valor investido pelos sócios em uma empresa.' },
      { label: 'C', text: 'A sede social de um clube.' },
      { label: 'D', text: 'A previdência social do governo.' },
      { label: 'E', text: 'O dinheiro gasto em festas corporativas.' },
    ],
    correctOption: 'B',
    explanation: 'Refere-se à participação financeira e patrimonial na empresa.'
  },
  {
    id: 91,
    statement: "A lei estimula a 'Soberania Tecnológica' do Brasil?",
    options: [
      { label: 'A', text: 'Não, o Brasil deve ser sempre dependente.' },
      { label: 'B', text: 'Sim, é um dos objetivos centrais reduzir a dependência externa.' },
      { label: 'C', text: 'A lei não fala de país.' },
      { label: 'D', text: 'Sim, proibindo a internet estrangeira.' },
      { label: 'E', text: 'Somente para o setor de tecidos.' },
    ],
    correctOption: 'B',
    explanation: 'A autonomia e desenvolvimento produtivo são bases da lei (Art. 1º).'
  },
  {
    id: 92,
    statement: "O uso de imóveis da ICT para empresas exige:",
    options: [
      { label: 'A', text: 'Que o imóvel seja pintado de azul.' },
      { label: 'B', text: 'Instrumento jurídico de permissão de uso ou concessão.' },
      { label: 'C', text: 'Nenhum documento.' },
      { label: 'D', text: 'Que a empresa doe computadores.' },
      { label: 'E', text: 'Autorização dos vizinhos.' },
    ],
    correctOption: 'B',
    explanation: 'Exige-se formalização jurídica para cessão de patrimônio público.'
  },
  {
    id: 93,
    statement: "A participação minoritária do Estado gera responsabilidade solidária por dívidas?",
    options: [
      { label: 'A', text: 'Sim, o Estado paga tudo.' },
      { label: 'B', text: 'Não, a responsabilidade é limitada ao capital investido.' },
      { label: 'C', text: 'Apenas se a dívida for com bancos.' },
      { label: 'D', text: 'Sim, mas o servidor paga com o seu salário.' },
      { label: 'E', text: 'A lei veda investimentos arriscados.' },
    ],
    correctOption: 'B',
    explanation: 'Aplica-se o regime societário de responsabilidade limitada.'
  },
  {
    id: 94,
    statement: "O que é 'Serviço Técnico Especializado'?",
    options: [
      { label: 'A', text: 'Limpeza de janelas.' },
      { label: 'B', text: 'Atividade de consultoria ou ensaios técnicos realizados por ICT.' },
      { label: 'C', text: 'Venda de seguros.' },
      { label: 'D', text: 'Transporte de cargas.' },
      { label: 'E', text: 'Produção de café.' },
    ],
    correctOption: 'B',
    explanation: 'Art. 8º permite que o conhecimento da ICT seja usado para resolver problemas do mercado.'
  },
  {
    id: 95,
    statement: "A participação nos ganhos econômicos para o criador é paga com recursos de:",
    options: [
      { label: 'A', text: 'Impostos gerais (IVA).' },
      { label: 'B', text: 'Dos próprios royalties e receitas geradas pela inovação.' },
      { label: 'C', text: 'Empréstimos externos.' },
      { label: 'D', text: 'Doações de caridade.' },
      { label: 'E', text: 'Dos salários dos outros pesquisadores.' },
    ],
    correctOption: 'B',
    explanation: 'Trata-se de uma partilha do sucesso econômico da tecnologia.'
  },
  {
    id: 96,
    statement: "A Lei de Inovação veda o financiamento de empresas?",
    options: [
      { label: 'A', text: 'Não, prevê diversas formas de financiamento e subvenção.' },
      { label: 'B', text: 'Sim, empresa deve se financiar sozinha.' },
      { label: 'C', text: 'Apenas empresas de TI podem ser financiadas.' },
      { label: 'D', text: 'Sim, financiamento é coisa de banco privado.' },
      { label: 'E', text: 'A lei é neutra.' },
    ],
    correctOption: 'A',
    explanation: 'O incentivo financeiro é um dos pilares de estímulo (Art. 19).'
  },
  {
    id: 97,
    statement: "O bônus tecnológico tem valor limite?",
    options: [
      { label: 'A', text: 'Sim, conforme regulamento de cada agência de fomento.' },
      { label: 'B', text: 'Não, é infinito.' },
      { label: 'C', text: 'Sim, sempre R$ 10,00.' },
      { label: 'D', text: 'Apenas 1 centavo.' },
      { label: 'E', text: 'A lei proíbe limites.' },
    ],
    correctOption: 'A',
    explanation: 'A execução depende da disponibilidade orçamentária e normas das agências.'
  },
  {
    id: 98,
    statement: "A Encomenda Tecnológica pode ser feita para ICT privada?",
    options: [
      { label: 'A', text: 'Sim, para ICT pública ou privada ou para empresas.' },
      { label: 'B', text: 'Não, apenas ICT pública.' },
      { label: 'C', text: 'Somente para inventores solitários.' },
      { label: 'D', text: 'Apenas para empresas estrangeiras.' },
      { label: 'E', text: 'Sim, mas sem pagamento.' },
    ],
    correctOption: 'A',
    explanation: 'O foco é a competência técnica para resolver o problema, independente da natureza jurídica.'
  },
  {
    id: 99,
    statement: "O que é 'Desenvolvimento Experimental'?",
    options: [
      { label: 'A', text: 'Trabalho sistemático baseado em conhecimentos para produzir novos materiais ou produtos.' },
      { label: 'B', text: 'Uma tentativa aleatória de criar algo.' },
      { label: 'C', text: 'A fase final de vendas.' },
      { label: 'D', text: 'A cópia de um produto chinês.' },
      { label: 'E', text: 'Nenhuma das anteriores.' },
    ],
    correctOption: 'A',
    explanation: 'Refere-se à fase de prototipagem e testes práticos de CT&I.'
  },
  {
    id: 100,
    statement: "A Lei de Inovação (10.973/04) é um marco para o Analista de TIC pois:",
    options: [
      { label: 'A', text: 'Permite a gestão eficiente de infraestrutura de TI em projetos de inovação nacional.' },
      { label: 'B', text: 'Permite que ele ganhe mais sem trabalhar.' },
      { label: 'C', text: 'Obriga a compra de novos teclados.' },
      { label: 'D', text: 'Transforma o Analista em um inventor de aviões.' },
      { label: 'E', text: 'A lei não se aplica ao setor de TI.' },
    ],
    correctOption: 'A',
    explanation: 'A TI é o setor transversal de maior impacto na inovação contemporânea regida por esta lei.'
  }
];

export const GLOSSARY: GlossaryItem[] = [
  { term: "Agência de Fomento", definition: "Órgão ou instituição de natureza pública ou privada que tenha entre os seus objetivos o financiamento de ações que visem a estimular e promover o desenvolvimento da ciência, da tecnologia e da inovação." },
  { term: "Bônus Tecnológico", definition: "Subvenção a microempresas e a empresas de pequeno porte destinada ao pagamento de compartilhamento e uso de infraestrutura de pesquisa ou serviços tecnológicos." },
  { term: "Capital Intelectual", definition: "Conhecimento acumulado pelo pessoal da organização, passível de aplicação em projetos de pesquisa, desenvolvimento e inovação." },
  { term: "Criação", definition: "Invenção, modelo de utilidade, desenho industrial, programa de computador, topografia de circuito integrado, nova cultivar ou qualquer desenvolvimento tecnológico que resulte em novo produto ou processo." },
  { term: "Criador", definition: "Pessoa física que seja inventora, obtentora ou autora de criação." },
  { term: "ICT", definition: "Instituição Científica, Tecnológica e de Inovação. Órgão ou entidade da administração pública ou pessoa jurídica de direito privado sem fins lucrativos legalmente constituída no Brasil para fins de pesquisa básica ou aplicada." },
  { term: "Inovação", definition: "Introdução de novidade ou aperfeiçoamento no ambiente produtivo e social que resulte em novos produtos, serviços ou processos." },
  { term: "Inventor Independente", definition: "Pessoa física que não ocupa cargo efetivo ou cargo público e que atua como inventor, obtentor ou autor de criações." },
  { term: "NIT", definition: "Núcleo de Inovação Tecnológica. Estrutura instituída por ICT para gerir sua política institucional de inovação." },
  { term: "Parque Tecnológico", definition: "Complexo planejado de desenvolvimento empresarial e tecnológico, promotor da cultura de inovação e competitividade industrial." },
  { term: "Polo Tecnológico", definition: "Ambiente caracterizado pela presença dominante de micro, pequenas e médias empresas com vínculos operacionais com ICT em determinado espaço geográfico." },
  { term: "Subvenção Econômica", definition: "Instrumento de fomento que consiste na concessão de recursos financeiros (não reembolsáveis) para empresas investirem em P&D." }
];
