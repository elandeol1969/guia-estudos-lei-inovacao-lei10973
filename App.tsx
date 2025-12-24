
import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { BookOpen, CreditCard, ClipboardList, BookText, ChevronLeft, ChevronRight, RotateCcw, Shuffle, CheckCircle2, XCircle, Info, Menu, X, Landmark, ShieldCheck, Scale, Zap } from 'lucide-react';
import { TabType, Flashcard, Question, GlossaryItem } from './types';
import { FLASHCARDS, QUESTIONS, GLOSSARY } from './data';

// --- Components ---

const Header: React.FC<{ activeTab: TabType; setTab: (t: TabType) => void }> = ({ activeTab, setTab }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuItems = [
    { id: 'guide', label: 'Guia Técnico', icon: BookOpen },
    { id: 'flashcards', label: 'Flashcards', icon: CreditCard },
    { id: 'quiz', label: 'Simulado FCC', icon: ClipboardList },
    { id: 'glossary', label: 'Glossário', icon: BookText },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <span className="text-xl font-bold text-blue-700 tracking-tight">Guia Inovação <span className="text-gray-400 font-normal">TIC</span></span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 items-center">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id as TabType)}
                className={`flex items-center px-3 py-2 text-sm font-medium transition-colors ${
                  activeTab === item.id 
                    ? 'text-blue-600 border-b-2 border-blue-600' 
                    : 'text-gray-500 hover:text-blue-600'
                }`}
              >
                <item.icon className="w-4 h-4 mr-2" />
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-500 p-2">
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setTab(item.id as TabType);
                  setIsMenuOpen(false);
                }}
                className={`flex items-center w-full px-3 py-3 text-base font-medium ${
                  activeTab === item.id ? 'bg-blue-50 text-blue-600' : 'text-gray-600'
                }`}
              >
                <item.icon className="w-5 h-5 mr-3" />
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const GuideSection: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-8">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-4 text-center">Guia Exaustivo de Estudo: Lei de Inovação (Lei 10.973/04)</h1>
          <p className="text-gray-600 mb-8 leading-relaxed text-center">
            Análise técnica e detalhada para o cargo de Analista em Gestão de TIC. Este guia prioriza o rigor conceitual exigido pela banca FCC, incorporando as alterações do Novo Marco Legal (Lei 13.243/2016) e do Decreto 9.283/2018.
          </p>

          <section className="mb-12 border-l-4 border-blue-600 pl-6">
            <h2 className="text-2xl font-bold text-blue-900 mb-4 flex items-center italic">
              <Landmark className="mr-3 text-blue-600" /> I. Conceitos Fundamentais e Taxonomia (Art. 2º)
            </h2>
            <div className="space-y-4 text-gray-700 text-sm md:text-base">
              <p>A FCC frequentemente cobra a literalidade das definições. Memorize os termos-chave:</p>
              <ul className="space-y-4">
                <li className="bg-gray-50 p-3 rounded border border-gray-100">
                  <strong className="text-blue-700">Inovação:</strong> Introdução de novidade ou aperfeiçoamento no ambiente produtivo e social que resulte em novos produtos, serviços ou processos, ou que compreenda a agregação de novas funcionalidades ou características a produto, serviço ou processo já existente, que possa resultar em melhorias e em efetivo ganho de qualidade ou desempenho.
                </li>
                <li className="bg-gray-50 p-3 rounded border border-gray-100">
                  <strong className="text-blue-700">ICT:</strong> Instituição Científica, Tecnológica e de Inovação. Órgão ou entidade da administração pública direta ou indireta ou pessoa jurídica de direito privado sem fins lucrativos legalmente constituída sob as leis brasileiras, com sede e foro no País, que inclua em sua missão institucional ou em seu objetivo social ou estatutário a pesquisa básica ou aplicada de caráter científico ou tecnológico ou o desenvolvimento de novos produtos, serviços ou processos.
                </li>
                <li className="bg-gray-50 p-3 rounded border border-gray-100">
                  <strong className="text-blue-700">Inventor Independente:</strong> Pessoa física, não ocupante de cargo efetivo, cargo militar ou emprego público, que seja inventor, obtentor ou autor de criação.
                </li>
                <li className="bg-gray-50 p-3 rounded border border-gray-100">
                  <strong className="text-blue-700">Capital Intelectual:</strong> Conhecimento acumulado pelo pessoal da organização, passível de aplicação em projetos de pesquisa, desenvolvimento e inovação.
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-12 border-l-4 border-emerald-600 pl-6">
            <h2 className="text-2xl font-bold text-emerald-900 mb-4 flex items-center italic">
              <Scale className="mr-3 text-emerald-600" /> II. Cooperação ICT-Empresa (Art. 3º ao 9º)
            </h2>
            <div className="space-y-4 text-gray-700">
              <p>A Lei permite flexibilidade para que ICTs públicas atuem no mercado. Pontos cruciais para prova:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-100">
                  <h4 className="font-bold text-emerald-800 flex items-center"><Zap className="w-4 h-4 mr-1"/> Uso de Laboratórios</h4>
                  <p className="text-sm">A ICT pública pode, mediante remuneração e por prazo determinado, permitir a utilização de seus laboratórios, equipamentos e capital intelectual por empresas ou inventores independentes para P,D&I.</p>
                </div>
                <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-100">
                  <h4 className="font-bold text-emerald-800 flex items-center"><Zap className="w-4 h-4 mr-1"/> Acordos de Parceria</h4>
                  <p className="text-sm">Possibilidade de realizar projetos conjuntos com transferência de tecnologia. A titularidade da PI pode ser da ICT, da empresa ou compartilhada.</p>
                </div>
              </div>
              <p className="bg-red-50 p-3 text-xs text-red-800 rounded border border-red-200 mt-2">
                <strong>PEGADINHA FCC:</strong> A celebração de acordo de parceria NÃO exige licitação (Art. 9º, §1º), mas deve ser precedida de publicação de extrato no Diário Oficial.
              </p>
            </div>
          </section>

          <section className="mb-12 border-l-4 border-purple-600 pl-6">
            <h2 className="text-2xl font-bold text-purple-900 mb-4 flex items-center italic">
              <ShieldCheck className="mr-3 text-purple-600" /> III. Propriedade Intelectual e Criador (Art. 11 ao 13)
            </h2>
            <div className="space-y-4 text-gray-700">
              <p>O tratamento da PI é tema recorrente em concursos de gestão:</p>
              <ul className="list-disc list-inside space-y-2">
                <li><strong>Cessão de Direitos:</strong> A ICT pública pode ceder seus direitos sobre a criação, mediante compensação financeira ou não-financeira economicamente mensurável.</li>
                <li><strong>Participação do Criador:</strong> É assegurada ao criador (servidor/pesquisador) participação nos ganhos econômicos (royalties).</li>
                <li><strong>Percentuais (DECOREBA):</strong> Mínimo de <strong>5%</strong> e máximo de <strong>1/3 (33,3%)</strong>.</li>
                <li><strong>Pagamento:</strong> Deve ser realizado pela ICT no prazo máximo de <strong>1 ano</strong> após a realização da receita.</li>
              </ul>
              <div className="bg-purple-50 p-4 rounded-lg border border-purple-200 text-sm">
                <strong>Nota Importante:</strong> A participação do criador não se incorpora aos vencimentos e não serve de base para cálculo de benefícios previdenciários.
              </div>
            </div>
          </section>

          <section className="mb-12 border-l-4 border-amber-600 pl-6">
            <h2 className="text-2xl font-bold text-amber-900 mb-4 flex items-center italic">
              <Info className="mr-3 text-amber-600" /> IV. O Núcleo de Inovação Tecnológica (Art. 16)
            </h2>
            <div className="space-y-4 text-gray-700">
              <p>O NIT é o órgão executor da política de inovação dentro da ICT. Suas competências são alvo de questões de múltipla escolha:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <ul className="space-y-2">
                  <li className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-2 text-green-600"/> Gestão da política institucional de inovação;</li>
                  <li className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-2 text-green-600"/> Proteção das criações (patentes, registros);</li>
                  <li className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-2 text-green-600"/> Avaliação de resultados para licenciamento;</li>
                </ul>
                <ul className="space-y-2">
                  <li className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-2 text-green-600"/> Negociação de transferência de tecnologia;</li>
                  <li className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-2 text-green-600"/> Promoção da cultura de inovação;</li>
                  <li className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-2 text-green-600"/> Apoio ao inventor independente.</li>
                </ul>
              </div>
              <p className="italic text-gray-500 text-xs">O NIT pode ser constituído com personalidade jurídica própria, como fundação de apoio ou associação privada sem fins lucrativos.</p>
            </div>
          </section>

          <section className="mb-12 border-l-4 border-indigo-600 pl-6">
            <h2 className="text-2xl font-bold text-indigo-900 mb-4 flex items-center italic">
              <ClipboardList className="mr-3 text-indigo-600" /> V. Estímulos e Subvenções (Art. 19 ao 21)
            </h2>
            <div className="space-y-6 text-gray-700">
              <div className="border border-indigo-100 rounded-lg overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-indigo-600 text-white">
                    <tr>
                      <th className="p-3 text-left">Instrumento</th>
                      <th className="p-3 text-left">Características Principais</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr>
                      <td className="p-3 font-bold">Subvenção Econômica</td>
                      <td className="p-3">Recursos financeiros públicos para P&D em empresas. Exige contrapartida obrigatória.</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">Bônus Tecnológico</td>
                      <td className="p-3">Subvenção para MPEs (Micro e Pequenas Empresas) pagarem serviços em ICTs.</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">Encomenda Tecnológica</td>
                      <td className="p-3">Contratação direta para solução de problema técnico complexo com alto risco tecnológico.</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">Financiamento</td>
                      <td className="p-3">Empréstimos com taxas favorecidas via agências de fomento (FINEP, BNDES).</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>O <strong>Art. 20</strong> detalha a Encomenda Tecnológica, onde o Estado assume o risco do insucesso da pesquisa se o esforço for comprovado.</p>
            </div>
          </section>

          <section className="mb-12 border-l-4 border-rose-600 pl-6">
            <h2 className="text-2xl font-bold text-rose-900 mb-4 flex items-center italic">
              <BookOpen className="mr-3 text-rose-600" /> VI. Governança e Transparência (Art. 33 ao 35)
            </h2>
            <div className="space-y-4 text-gray-700">
              <p>A Lei de Inovação exige mecanismos de controle rigorosos para os recursos públicos aplicados:</p>
              <ul className="list-disc list-inside space-y-2">
                <li><strong>Prestação de Contas:</strong> Deve ser simplificada e focar no atingimento de metas e resultados (governança por resultados).</li>
                <li><strong>Relatório Anual:</strong> O Ministério da Ciência, Tecnologia e Inovações (MCTI) deve consolidar os dados de inovação anualmente.</li>
                <li><strong>Simplificação Administrativa:</strong> É diretriz da Lei a redução da burocracia para processos de P,D&I, inclusive em importações de bens para pesquisa.</li>
              </ul>
              <div className="bg-gray-900 text-white p-6 rounded-xl mt-8 shadow-inner">
                <h4 className="text-yellow-400 font-black mb-2 uppercase text-xs tracking-widest">Dica Estratégica TIC</h4>
                <p className="text-sm">Foque nos artigos sobre <strong>participação societária do Estado em empresas de base tecnológica (Art. 5º)</strong>. A administração pública pode participar minoritariamente do capital social de empresas para desenvolver produtos inovadores que atendam a políticas públicas.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

const FlashcardSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [cards, setCards] = useState<Flashcard[]>(FLASHCARDS);

  const nextCard = useCallback(() => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  }, [cards.length]);

  const prevCard = useCallback(() => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  }, [cards.length]);

  const shuffleCards = useCallback(() => {
    setIsFlipped(false);
    setCards([...cards].sort(() => Math.random() - 0.5));
    setCurrentIndex(0);
  }, [cards]);

  return (
    <div className="max-w-xl mx-auto py-12 px-4">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Memorização: 50 Flashcards Técnicos</h2>
        <p className="text-gray-500">Toque no card para revelar a resposta</p>
      </div>

      <div className="relative h-80 w-full perspective-1000 mb-8">
        <div 
          onClick={() => setIsFlipped(!isFlipped)}
          className={`card-inner w-full h-full relative cursor-pointer ${isFlipped ? 'card-flipped' : ''}`}
        >
          {/* Front */}
          <div className="card-face absolute inset-0 bg-white border-2 border-blue-500 rounded-2xl flex flex-col items-center justify-center p-8 text-center shadow-xl">
            <span className="absolute top-4 left-4 text-xs font-bold text-blue-500 uppercase tracking-widest">{cards[currentIndex].category}</span>
            <p className="text-xl font-semibold text-gray-800">{cards[currentIndex].question}</p>
            <div className="absolute bottom-4 right-4 flex items-center text-gray-400 text-xs">
              <RotateCcw className="w-3 h-3 mr-1" /> Virar
            </div>
          </div>
          {/* Back */}
          <div className="card-face card-back absolute inset-0 bg-blue-600 rounded-2xl flex items-center justify-center p-8 text-center shadow-xl text-white">
            <p className="text-lg font-medium">{cards[currentIndex].answer}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-6">
        <div className="flex items-center space-x-4">
          <button onClick={prevCard} className="p-3 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition-colors shadow-sm"><ChevronLeft /></button>
          <span className="text-sm font-mono font-bold bg-gray-100 px-3 py-1 rounded-full">{currentIndex + 1} / {cards.length}</span>
          <button onClick={nextCard} className="p-3 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition-colors shadow-sm"><ChevronRight /></button>
        </div>
        <button 
          onClick={shuffleCards}
          className="flex items-center px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm font-medium"
        >
          <Shuffle className="w-4 h-4 mr-2" /> Embaralhar Deque
        </button>
      </div>
    </div>
  );
};

const QuizSection: React.FC = () => {
  const [answers, setAnswers] = useState<Map<number, string>>(new Map());
  const [showFeedback, setShowFeedback] = useState<number | null>(null);

  const handleOptionSelect = (questionId: number, optionLabel: string) => {
    if (answers.has(questionId)) return;
    setAnswers(new Map(answers.set(questionId, optionLabel)));
    setShowFeedback(questionId);
  };

  const score = useMemo(() => {
    let s = 0;
    answers.forEach((ans, id) => {
      if (QUESTIONS.find(q => q.id === id)?.correctOption === ans) s++;
    });
    return s;
  }, [answers]);

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8 sticky top-20 z-40 flex justify-between items-center">
        <div>
          <h2 className="text-lg font-bold text-gray-800">Progresso do Simulado</h2>
          <p className="text-sm text-gray-500">Questões Respondidas: {answers.size} / {QUESTIONS.length}</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-gray-600">Pontuação Atual</p>
          <p className="text-2xl font-black text-blue-600">{score} pts</p>
        </div>
      </div>

      <div className="space-y-8">
        {QUESTIONS.map((q, idx) => (
          <div key={q.id} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-start mb-4">
              <span className="bg-blue-100 text-blue-700 font-bold px-2 py-1 rounded text-xs mr-3 mt-1">Q.{q.id}</span>
              <p className="text-gray-800 font-medium leading-relaxed">{q.statement}</p>
            </div>
            
            <div className="grid grid-cols-1 gap-3 ml-10">
              {q.options.map((opt) => {
                const isSelected = answers.get(q.id) === opt.label;
                const isCorrect = q.correctOption === opt.label;
                const hasAnswered = answers.has(q.id);

                let buttonClass = "flex items-center p-4 border rounded-lg text-left transition-all ";
                if (!hasAnswered) {
                  buttonClass += "border-gray-100 hover:border-blue-300 hover:bg-blue-50";
                } else if (isSelected) {
                  buttonClass += isCorrect ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50";
                } else if (isCorrect && hasAnswered) {
                  buttonClass += "border-green-500 bg-green-50 opacity-60";
                } else {
                  buttonClass += "border-gray-100 opacity-40";
                }

                return (
                  <button
                    key={opt.label}
                    disabled={hasAnswered}
                    onClick={() => handleOptionSelect(q.id, opt.label)}
                    className={buttonClass}
                  >
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 shrink-0 ${
                      isSelected ? (isCorrect ? 'bg-green-600 text-white' : 'bg-red-600 text-white') : 'bg-gray-100 text-gray-500'
                    }`}>
                      {opt.label}
                    </span>
                    <span className="text-gray-700">{opt.text}</span>
                    {hasAnswered && isCorrect && <CheckCircle2 className="ml-auto w-5 h-5 text-green-600" />}
                    {hasAnswered && isSelected && !isCorrect && <XCircle className="ml-auto w-5 h-5 text-red-600" />}
                  </button>
                );
              })}
            </div>

            {answers.has(q.id) && (
              <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-100 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center mb-2">
                  <Info className="w-4 h-4 mr-2 text-blue-600" />
                  <span className="font-bold text-sm text-blue-900">Fundamentação Técnica:</span>
                </div>
                <p className="text-sm text-gray-700 italic">{q.explanation}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const GlossarySection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredGlossary = useMemo(() => {
    return GLOSSARY.filter(item => 
      item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.definition.toLowerCase().includes(searchTerm.toLowerCase())
    ).sort((a, b) => a.term.localeCompare(b.term));
  }, [searchTerm]);

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Glossário de Termos Técnicos</h2>
        <input 
          type="text" 
          placeholder="Pesquisar termo ou definição..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all shadow-sm"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredGlossary.map((item, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-lg font-bold text-blue-700 mb-2">{item.term}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{item.definition}</p>
          </div>
        ))}
        {filteredGlossary.length === 0 && (
          <div className="col-span-full text-center py-12 text-gray-400 italic">
            Nenhum termo encontrado para "{searchTerm}"
          </div>
        )}
      </div>
    </div>
  );
};

// --- Main App ---

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('guide');

  // Auto scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header activeTab={activeTab} setTab={setActiveTab} />
      
      <main className="flex-grow">
        <div className="bg-blue-600 text-white py-12 px-4 mb-8">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-blue-100 font-bold uppercase tracking-widest text-xs mb-2">Preparatório Analista de TIC</p>
            <h1 className="text-4xl font-black mb-4">Estudo Rigoroso: Lei 10.973/2004</h1>
            <p className="text-lg text-blue-50 max-w-2xl mx-auto opacity-90">
              Conteúdo exaustivo baseado no marco legal da ciência, tecnologia e inovação para excelência na banca FCC.
            </p>
          </div>
        </div>

        {activeTab === 'guide' && <GuideSection />}
        {activeTab === 'flashcards' && <FlashcardSection />}
        {activeTab === 'quiz' && <QuizSection />}
        {activeTab === 'glossary' && <GlossarySection />}
      </main>

      <footer className="bg-gray-900 text-gray-400 py-12 px-4 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h4 className="text-white font-bold mb-4">Sobre o Guia</h4>
            <p className="text-sm">Instrumento de preparação intensiva focado na legislação de fomento à C,T&I no ambiente produtivo brasileiro.</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Banca Sugerida</h4>
            <p className="text-sm">Fundação Carlos Chagas (FCC)<br />Foco: Literalidade e Decoreba de Percentuais e Prazos.</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Copyright</h4>
            <p className="text-sm">Conteúdo Educativo Gratuito para Concurseiros de TIC.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
