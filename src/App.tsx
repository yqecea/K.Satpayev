/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent, useEffect } from "react";
import { 
  Play, 
  User, 
  Mail, 
  Send, 
  CheckCircle, 
  ExternalLink,
  ArrowUp,
  Palette
} from "lucide-react";

const satbayevPortrait = "https://www.image2url.com/r2/default/images/1781758939985-d7a76179-47f2-42c4-bf83-3485936d7b7f.jpg";
const audioUrl = "https://www.image2url.com/r2/default/audio/1781760898676-fbaef9d5-ff48-4414-89f6-5633e96d8554.m4a";

import { FactItem, UsefulLink, WorkCardItem, FeedbackData, SourceLink } from "./types";

export default function App() {
  const [activeSection, setActiveSection] = useState<string>("hero");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "mono");
  }, []);

  // Student details customization 
  const [isEditingStudent, setIsEditingStudent] = useState<boolean>(false);
  const [studentName, setStudentName] = useState<string>("Йусуф Кабиден");
  const [studentClass, setStudentClass] = useState<string>("Бк2503");
  const [studentEmail, setStudentEmail] = useState<string>("yqecea@gmail.com");

  // Temporary edit states
  const [tempName, setTempName] = useState<string>(studentName);
  const [tempClass, setTempClass] = useState<string>(studentClass);
  const [tempEmail, setTempEmail] = useState<string>(studentEmail);

  // Video state 
  const [isVideoLoaded, setIsVideoLoaded] = useState<boolean>(false);

  // Feedback form state
  const [feedback, setFeedback] = useState<FeedbackData>({
    name: "",
    email: "",
    comment: ""
  });
  const [isFeedbackSubmitted, setIsFeedbackSubmitted] = useState<boolean>(false);

  // References list
  const facts: FactItem[] = [
    { id: "f1", text: "Ғалым-геолог, минерология ғылымдарының докторы" },
    { id: "f2", text: "Қазақ КСР Ғылым академиясының тұңғыш президенті" },
    { id: "f3", text: "Қазақстан ғылымын дамытуға орасан зор үлес қосты" },
    { id: "f4", text: "Геология саласындағы іргелі еңбектерімен әлемге танымал" }
  ];

  const usefulLinks: UsefulLink[] = [
    { id: "link1", text: "Өмірбаяны", targetId: "Biography" },
    { id: "link2", text: "Негізгі еңбектері", targetId: "Works" },
    { id: "link3", text: "Медиа", targetId: "Media" }
  ];

  const works: WorkCardItem[] = [
    {
      id: "w1",
      title: "Жезқазған кен орнын зерттеу",
      text: "Қаныш Сәтбаев Жезқазған аймағындағы пайдалы қазбаларды зерттеуге үлкен үлес қосып, оның әлемдегі ең ірі мыс кен орындарының бірі екенін ғылыми дәлелдеді.",
      iconName: "01"
    },
    {
      id: "w2",
      title: "Геология ғылымын дамыту",
      text: "Ол Қазақстандағы металлогениялық ғылым мен болжамдық карталар әдістемесін жасап, геология ғылымының қалыптасуына жетекшілік етті.",
      iconName: "02"
    },
    {
      id: "w3",
      title: "Ғылымды ұйымдастыру",
      text: "Қазақ КСР Ғылым Академиясын құру және оны басқару арқылы қазақ ғылымын дамытуда маңызды ұйымдастырушылық рөл атқарды.",
      iconName: "03"
    }
  ];

  const sources: SourceLink[] = [
    { id: "s1", text: "Мектеп оқулығы", url: "https://e-history.kz" },
    { id: "s2", text: "Мұғалім берген материалдар", url: "https://bilimland.kz" },
    { id: "s3", text: "Қосымша ақпарат көздері (Wikipedia)", url: "https://kk.wikipedia.org/wiki/%D2%9A%D0%B0%D0%BD%D1%8B%D1%88_%D0%98%D0%BC%D0%B0%D0%BD%D1%82%D0%B0%D0%B9%D2%B1%D0%BB%D1%8B_%D0%A1%D3%99%D1%82%D0%B1%D0%B0%D0%B5%D0%B2" }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  const saveStudentDetails = (e: FormEvent) => {
    e.preventDefault();
    setStudentName(tempName || "Йусуф Кабиден");
    setStudentClass(tempClass || "Бк2503");
    setStudentEmail(tempEmail || "yqecea@gmail.com");
    setIsEditingStudent(false);
  };

  const handleFeedbackSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!feedback.name.trim() || !feedback.email.trim() || !feedback.comment.trim()) {
      alert("Барлық жолдарды толтырыңыз!");
      return;
    }
    setIsFeedbackSubmitted(true);
  };

  const resetFeedbackForm = () => {
    setFeedback({ name: "", email: "", comment: "" });
    setIsFeedbackSubmitted(false);
  };

  return (
    <div className="bg-bg-base text-gray-900 font-sans min-h-screen flex flex-col transition-colors duration-300">
      
      {/* 1. HEADER Layer */}
      <header id="Header" className="bg-bg-panel border-b border-border-ui transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Brand/Logo Title */}
          <div 
            onClick={() => scrollToSection("Hero")} 
            className="flex flex-col cursor-pointer hover:opacity-80 transition-opacity"
          >
            <span className="font-serif font-bold text-2xl tracking-wide text-primary block transition-colors leading-none">
              Қ.Сәтбаев
            </span>
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mt-1">
              Танымдық жоба
            </span>
          </div>

          {/* Interactive Navigation menu */}
          <nav className="flex flex-wrap items-center justify-center gap-1 md:gap-3">
            {[
              { id: "Hero", text: "Басты бет" },
              { id: "Biography", text: "Өмірбаяны" },
              { id: "Works", text: "Еңбектері" },
              { id: "Media", text: "Медиа" },
              { id: "Contacts", text: "Байланыс" }
            ].map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`px-3 py-1.5 text-sm transition-colors duration-200 border-b-2 hover:text-primary hover:border-primary rounded-none ${
                  activeSection === section.id 
                    ? "text-primary border-primary font-semibold" 
                    : "text-gray-600 border-transparent font-medium"
                }`}
              >
                {section.text}
              </button>
            ))}
          </nav>

          {/* Prompt Action buttons */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => scrollToSection("FeedbackForm")}
              className="bg-primary text-white hover:bg-primary-hover transition-colors px-4 py-2 text-xs font-semibold tracking-wide uppercase duration-200 cursor-pointer rounded-none border border-primary"
            >
              Кері байланыс
            </button>
          </div>

        </div>
      </header>

      {/* 2. HERO Layer */}
      <section 
        id="Hero" 
        className="relative bg-bg-panel border-b border-border-ui py-12 md:py-18 overflow-hidden transition-colors"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-7 flex flex-col items-start text-left gap-6">
            <div className="bg-bg-base text-primary px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider transition-colors">
              Тұңғыш академикке арналады
            </div>
            
            <h1 className="font-serif text-4xl md:text-5xl lg:text-5xl font-bold text-primary leading-tight tracking-tight transition-colors">
              Қаныш Сәтбаев – қазақтың тұңғыш академигі
            </h1>
            
            <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
              Қазақ геология ғылымының дамуына үлкен үлес қосқан, Жезқазған мыс кен орнын зерттеген ұлы ғалым, қоғам қайраткері.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-2">
              <button 
                onClick={() => scrollToSection("Biography")}
                className="bg-primary hover:bg-primary-hover active:scale-95 text-white font-medium px-6 py-3 text-sm transition-colors duration-150 rounded-none cursor-pointer inline-flex items-center gap-2"
              >
                Толығырақ оқу
              </button>
              
              <button 
                onClick={() => scrollToSection("Media")}
                className="bg-transparent border-2 border-primary text-primary hover:bg-bg-base px-6 py-3 text-sm font-medium transition-colors duration-150 rounded-none cursor-pointer"
              >
                Медиа көру
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-sm bg-bg-panel border-4 border-primary p-3 transition-transform hover:scale-[1.01] duration-300">
              <div className="bg-bg-base border border-border-ui relative overflow-hidden aspect-[4/3]">
                {satbayevPortrait ? (
                  <img 
                    src={satbayevPortrait} 
                    alt="Қаныш Сәтбаев" 
                    className="w-full h-full object-cover select-none grayscale"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gray-200 text-gray-500 font-mono text-xs">
                    Кескін табылмады
                  </div>
                )}
              </div>
              <div className="pt-3 pb-1 border-t border-border-ui mt-3 bg-bg-base px-3 transition-colors">
                <p className="text-sm font-sans italic text-center text-gray-700 font-medium">
                  “Қ. Сәтбаевтың портреті”
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Main Container Wrapper */}
      <div className="max-w-7xl mx-auto px-6 w-full py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* 3. MAIN CONTENT (Biography) */}
        <div id="Biography" className="lg:col-span-8 flex flex-col gap-6 scroll-mt-24">
          <div className="pb-3 flex items-center justify-between transition-colors">
            <h2 className="text-3xl font-bold text-primary tracking-tight transition-colors">Өмірбаяны</h2>
          </div>

          <article id="MainContent" className="bg-bg-panel border border-border-ui p-6 md:p-8 flex flex-col gap-6 text-gray-800 leading-relaxed text-base transition-colors">
            
            {/* Removed the left border block that revealed AI look */}
            <p className="font-semibold text-lg text-primary italic transition-colors">
              «Қаныш Имантайұлы Сәтбаев — көрнекті ғалым-геолог, академик және ғылым ұйымдастырушысы. Ол Қазақстандағы пайдалы қазбаларды зерттеуге көп еңбек сіңірді. Ғалымның аты Жезқазған кен орнын зерттеу және қазақ геология мектебін дамытуымен байланысты.»
            </p>

            <p>
              Қаныш Сәтбаев (1899–1964) — Қазақ КСР Ғылым академиясының тұңғыш президенті, геология-минералогия ғылымдарының докторы. Оның жетекшілігімен Жезқазған ауданында кең ауқымды геологиялық-барлау жұмыстары жүргізілді. Оның зерттеулері өлке маңызы бар көптеген кен көздерін ашуға негіз болды.
            </p>

            <p>
              Ол металлогения саласының негізін салып, Қазақстанның кешенді болжамдық карталарын жасады. Бұл бағдарлама Орталық Қазақстанның өндірістік қуатын ондаған жылдарға қамтамасыз етті. Сонымен қатар ұлы тұлға қазақ мәдени мұрасын сақтауға, оның ішінде «Ер Едіге» секілді эпостық жырларды басып шығаруға айрықша үлес қосты.
            </p>

            {/* Removed AI-style boxed border list for historic facts, changed to clean typography */}
            <div className="mt-4 pt-4 border-t border-border-ui transition-colors">
              <span className="font-mono font-bold block text-primary uppercase tracking-wider mb-3 text-sm transition-colors">Негізгі тарихи белестер:</span>
              <ul className="list-none space-y-2 text-sm">
                <li className="flex gap-2 items-start"><span className="text-accent font-bold">—</span> <span className="pt-0.5">1940 жылы Мемлекеттік сыйлықтың лауреаты атанды</span></li>
                <li className="flex gap-2 items-start"><span className="text-accent font-bold">—</span> <span className="pt-0.5">1946 жылы жаңадан құрылған Қазақ КСР Ғылым академиясының тұңғыш президенті болып сайланды</span></li>
                <li className="flex gap-2 items-start"><span className="text-accent font-bold">—</span> <span className="pt-0.5">Ұлы Отан соғысы жылдарында геологиялық майданды басқарды</span></li>
              </ul>
            </div>
          </article>
        </div>

        {/* 4. SIDEBAR */}
        <aside id="Sidebar" className="lg:col-span-4 flex flex-col gap-6">
          <div className="pb-3 flex items-center justify-between transition-colors">
            <h2 className="text-xl font-bold text-primary uppercase tracking-wide transition-colors">Қосымша ақпарат</h2>
          </div>

          <div className="bg-bg-panel border border-border-ui p-6 flex flex-col gap-4 transition-colors">
            <h3 className="font-serif font-bold text-lg text-primary border-b border-border-ui pb-2 transition-colors">
              Қысқа фактілер
            </h3>
            <ul className="flex flex-col gap-3">
              {facts.map((fact) => (
                <li key={fact.id} className="flex gap-3 items-start text-sm">
                  <span className="w-1.5 h-1.5 bg-accent mt-2 shrink-0 transition-colors" />
                  <span className="text-gray-700 leading-normal">{fact.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-bg-panel border border-border-ui p-6 flex flex-col gap-4 transition-colors">
            <h3 className="font-serif font-bold text-lg text-primary border-b border-border-ui pb-2 transition-colors">
              Пайдалы сілтемелер
            </h3>
            <div className="flex flex-col gap-1">
              {usefulLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.targetId)}
                  className="text-left py-2 px-1 text-sm text-primary font-medium hover:text-primary-hover hover:underline transition-colors duration-150 flex items-center justify-between group"
                >
                  {link.text}
                </button>
              ))}
            </div>
          </div>
        </aside>

      </div>

      {/* 5. WORKS CARDS */}
      <section 
        id="Works" 
        className="bg-bg-panel border-y border-border-ui py-16 scroll-mt-24 transition-colors"
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
            <h2 className="text-3xl font-bold text-primary uppercase tracking-wide transition-colors">Негізгі еңбектері</h2>
            <p className="text-gray-600 text-sm">
              Академик Сәтбаевтың қазақ елінің ғылымы мен экономикасына қалдырған басты мұралары мен жетістіктері.
            </p>
          </div>

          <div id="WorksCards" className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {works.map((work) => (
              <div 
                key={work.id} 
                className="bg-bg-base border border-border-ui p-8 hover:border-primary transition-colors flex flex-col gap-4"
              >
                {/* Replaced generic AI-slop icons with elegant typography numbers */}
                <div className="font-serif text-3xl font-bold text-accent mb-2 transition-colors">
                  {work.iconName}
                </div>
                
                <h3 className="font-sans font-bold text-lg text-primary transition-colors">
                  {work.title}
                </h3>
                
                <p className="text-sm text-gray-600 leading-relaxed">
                  {work.text}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. EXCERPT SECTION */}
      <section 
        id="Excerpt" 
        className="py-16 bg-bg-base scroll-mt-24 transition-colors"
      >
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-primary transition-colors">Еңбектерінен үзінді</h2>
          </div>

          <div className="bg-bg-panel border border-border-ui p-8 md:p-10 relative transition-colors">
            <div className="absolute top-4 left-6 text-6xl text-border-ui font-serif select-none pointer-events-none transition-colors">
              “
            </div>

            <div className="relative z-10 text-center flex flex-col gap-4">
              <p className="font-serif text-lg text-gray-800 italic leading-relaxed px-4">
                «Біздің Жезқазған – қазақ даласының байлығы ғана емес, ол болашақ ұрпаққа қалдыратын өлшеусіз қазынамыз. Бұл жердің қойнауында тұнып жатқан металл халық игілігіне жұмсалып, ел экономикасының тірегіне айналуы тиіс. Ең бастысы – бұл байлықты игеру үшін бізге терең білім мен табанды еңбек қажет.»
              </p>
              <div className="w-16 h-px bg-border-ui mx-auto my-2 transition-colors" />
              <div>
                <span className="block font-sans font-bold text-sm text-primary uppercase tracking-wider transition-colors">
                  Қаныш Имантайұлы Сәтбаев
                </span>
                <span className="block text-[11px] font-mono text-gray-500 uppercase tracking-widest mt-0.5">
                  Ғылыми жазбалар жинағы
                </span>
              </div>
            </div>

            <div className="absolute bottom-4 right-6 text-6xl text-border-ui font-serif select-none pointer-events-none transition-colors">
              ”
            </div>
          </div>
        </div>
      </section>

      {/* 7. MEDIA Section */}
      <section 
        id="Media" 
        className="bg-bg-panel border-t border-border-ui py-16 scroll-mt-24 transition-colors"
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          
          <div className="flex flex-col gap-3">
            <h2 className="text-3xl font-bold text-primary transition-colors">Медиа материалдар</h2>
            <p className="text-gray-600 text-sm">
              Ғалымның өмірі мен еңбектерімен толығырақ танысуға арналған бейне және аудиожазбалар.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Video block */}
            <div className="bg-bg-base border border-border-ui p-6 flex flex-col gap-4 transition-colors">
              <h3 className="font-serif font-bold text-xl text-primary transition-colors">
                Деректі фильм
              </h3>

              <div className="relative w-full aspect-video bg-gray-900 border border-border-ui shadow-inner group">
                {!isVideoLoaded ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center select-none z-10 gap-3">
                    <div 
                      onClick={() => setIsVideoLoaded(true)}
                      className="w-16 h-16 bg-primary text-white rounded flex items-center justify-center cursor-pointer hover:bg-primary-hover hover:scale-105 transition-all shadow-md duration-200"
                    >
                      <Play className="w-8 h-8 fill-current translate-x-0.5" />
                    </div>
                    <div className="bg-bg-base text-primary px-3 py-1.5 text-xs font-mono uppercase tracking-widest border border-border-ui">
                      YouTube: Қаныш Сәтбаев
                    </div>
                  </div>
                ) : (
                  <iframe 
                    className="w-full h-full object-cover"
                    src="https://www.youtube.com/embed/K1ESOPMKuRU?autoplay=1" 
                    title="YouTube video" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                  />
                )}
              </div>

              <div className="flex justify-between items-center text-xs text-gray-500">
                <a 
                  href="https://www.youtube.com/watch?v=K1ESOPMKuRU"
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-primary hover:underline font-medium transition-colors"
                >
                  Ашылған терезеде көру →
                </a>
              </div>
            </div>

            {/* Audio block using standard audio tag */}
            <div className="bg-bg-base border border-border-ui p-6 flex flex-col gap-4 transition-colors">
              <h3 className="font-serif font-bold text-xl text-primary transition-colors">
                Аудиожазба
              </h3>
              
              <p className="text-sm text-gray-600 leading-relaxed mb-auto">
                Бұл үзіндіде ғалымның мұрасы жайлы және тарихи маңызды жайттар айтылады. 
              </p>

              <div className="bg-bg-panel border border-border-ui p-4 mt-4 transition-colors">
                <audio 
                  controls 
                  src={audioUrl} 
                  className="w-full"
                  controlsList="download"
                />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 8. CONTACTS & FEEDBACK */}
      <section 
        id="Contacts" 
        className="bg-bg-base border-t border-border-ui py-16 scroll-mt-24 transition-colors"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          <div className="lg:col-span-4 flex flex-col gap-6">
            <h2 className="text-2xl font-bold text-primary transition-colors">Байланыс</h2>
            
            <div className="bg-bg-panel border border-border-ui p-6 flex flex-col gap-6 transition-colors">
              <div className="flex flex-col gap-4 text-sm text-gray-800">
                <div className="flex flex-col border-b border-border-ui pb-2">
                  <span className="text-gray-500 text-xs mb-1">Жоба авторы:</span>
                  <span className="font-semibold">{studentName}</span>
                </div>
                
                <div className="flex flex-col border-b border-border-ui pb-2">
                  <span className="text-gray-500 text-xs mb-1">Топ/сынып:</span>
                  <span className="font-semibold">{studentClass}</span>
                </div>
                
                <div className="flex flex-col">
                  <span className="text-gray-500 text-xs mb-1">Email:</span>
                  <span className="font-mono text-primary transition-colors">{studentEmail}</span>
                </div>
              </div>

              <div className="mt-2 text-xs">
                {isEditingStudent && (
                  <form onSubmit={saveStudentDetails} className="flex flex-col gap-3 bg-bg-base p-4 border border-border-ui transition-colors">
                    <input 
                      type="text" value={tempName} onChange={(e) => setTempName(e.target.value)}
                      className="border border-border-ui px-2 py-1 text-xs outline-none bg-bg-panel focus:border-primary w-full"
                      placeholder="Аты-жөніңіз"
                    />
                    <input 
                      type="text" value={tempClass} onChange={(e) => setTempClass(e.target.value)}
                      className="border border-border-ui px-2 py-1 text-xs outline-none bg-bg-panel focus:border-primary w-full"
                    />
                    <input 
                      type="email" value={tempEmail} onChange={(e) => setTempEmail(e.target.value)}
                      className="border border-border-ui px-2 py-1 text-xs outline-none bg-bg-panel focus:border-primary w-full"
                    />
                    <div className="flex gap-2">
                      <button type="submit" className="bg-primary hover:bg-primary-hover text-white px-3 py-1 text-xs transition-colors">Сақтау</button>
                      <button type="button" onClick={() => setIsEditingStudent(false)} className="bg-gray-200 hover:bg-gray-300 text-black px-3 py-1 text-xs">Болдырмау</button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          <div id="FeedbackForm" className="lg:col-span-8 flex flex-col gap-6 scroll-mt-24">
            <h2 className="text-2xl font-bold text-primary transition-colors">Кері байланыс формасы</h2>
            
            <div className="bg-bg-panel border border-border-ui p-6 md:p-8 transition-colors">
              {!isFeedbackSubmitted ? (
                <form onSubmit={handleFeedbackSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-sm text-gray-700">Аты-жөні</label>
                      <input 
                        required value={feedback.name} onChange={(e) => setFeedback({ ...feedback, name: e.target.value })}
                        className="bg-bg-base border border-border-ui px-3 py-2 text-sm focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-sm text-gray-700">Email</label>
                      <input 
                        type="email" required value={feedback.email} onChange={(e) => setFeedback({ ...feedback, email: e.target.value })}
                        className="bg-bg-base border border-border-ui px-3 py-2 text-sm focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-sm text-gray-700">Пікір</label>
                    <textarea 
                      rows={4} required value={feedback.comment} onChange={(e) => setFeedback({ ...feedback, comment: e.target.value })}
                      className="bg-bg-base border border-border-ui px-3 py-2 text-sm focus:outline-none focus:border-primary transition-colors resize-none"
                    />
                  </div>
                  <button type="submit" className="bg-primary hover:bg-primary-hover text-white py-3 px-6 text-sm font-semibold uppercase tracking-wider transition-colors self-start inline-flex items-center gap-2 mt-2">
                    <span>Жіберу</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <div className="flex flex-col items-center py-10 px-4 text-center">
                  <h3 className="font-serif font-bold text-xl text-primary mb-2 transition-colors">Пікіріңіз қабылданды.</h3>
                  <button onClick={resetFeedbackForm} className="mt-4 border border-primary text-primary px-4 py-2 text-xs font-semibold uppercase hover:bg-bg-base transition-colors">
                    Жаңа пікір қалдыру
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer id="Footer" className="bg-bg-panel border-t border-border-ui py-12 mt-auto transition-colors">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-6">
          <div className="flex flex-col gap-2">
            <div className="font-bold text-lg text-primary transition-colors">
              Қаныш Сәтбаев
            </div>
            <p className="text-sm text-gray-500 max-w-sm">
              © 2026 Қаныш Сәтбаев туралы оқу жобасы. Бұл мектеп тарих-өлкетану және география пәндері бойынша дайындалған танымдық мектеп байқауына жоба.
            </p>
          </div>
          <div className="flex flex-col gap-2 text-right md:items-end">
            <span className="text-xs text-gray-500">Дереккөздер:</span>
            {sources.map((source) => (
              <a href={source.url} target="_blank" rel="noopener noreferrer" key={source.id} className="text-xs text-primary hover:underline transition-colors">
                {source.text} ↗
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* Back to top dynamic button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button 
          onClick={() => scrollToSection("Hero")}
          className="w-10 h-10 bg-bg-panel border-2 border-primary text-primary hover:bg-primary hover:text-white transition-colors flex items-center justify-center shadow-md rounded-none"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      </div>

    </div>
  );
}
