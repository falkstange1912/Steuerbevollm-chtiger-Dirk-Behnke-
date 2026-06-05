import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Phone, 
  Mail, 
  Award, 
  Scale, 
  Shield, 
  ArrowRight, 
  Check, 
  Briefcase, 
  MapPin, 
  Clock, 
  Copy, 
  ChevronDown, 
  ShieldCheck, 
  CheckCircle2,
  FileText,
  TrendingUp,
  Percent
} from "lucide-react";

// Types mapping individual tax practices for the interactive consultant/partner finder
interface ServiceArea {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  subSectors: string[];
  duration: string;
  benefits: string[];
}

const SERVICE_AREAS: ServiceArea[] = [
  {
    id: "tax-returns",
    title: "Steuererklärungen & Jahresabschlüsse",
    subtitle: "Präzise Deklaration, maximale Ausschöpfung steuerlicher Spielräume.",
    description: "Wir erstellen Ihre privaten und betrieblichen Steuererklärungen sowie rechtssichere Jahresabschlüsse und Einnahmen-Überschuss-Rechnungen. Jedes Dokument wird mit höchster Sorgfalt und fundierter Branchenkenntnis ausgearbeitet, um Ihre Steuerlast nachhaltig zu optimieren.",
    subSectors: [
      "Einkommensteuererklärungen für Privatpersonen",
      "Körperschaft- & Gewerbesteuererklärungen",
      "Erstellung von Jahresabschlüssen & Bilanzen",
      "Einnahmen-Überschuss-Rechnungen (EÜR)"
    ],
    duration: "Ø Erstbeurteilung Ihrer Unterlagen innerhalb von 48 Stunden",
    benefits: ["Optimale Ausnutzung von Freibeträgen", "Lückenlose Fristenwahrung beim Finanzamt", "Vermeidung von Nachprüfungsrisiken"]
  },
  {
    id: "accounting",
    title: "Finanz- & Lohnbuchhaltung",
    subtitle: "Digitale Prozesse für maximale Transparenz und fehlerfreie Abrechnungen.",
    description: "Die Buchhaltung ist das Fundament Ihres wirtschaftlichen Erfolgs. Wir übernehmen Ihre laufende Finanzbuchhaltung und die Erstellung von Lohn- und Gehaltsabrechnungen. Auf Wunsch komplett digitalisiert, um Ihnen wertvolle Zeit im operativen Geschäft zu sparen.",
    subSectors: [
      "Digitale Belegbuchung (papierloses Büro)",
      "Umsatzsteuer-Voranmeldungen (USt-VA)",
      "Lohn- und Gehaltsabrechnungen",
      "Betriebswirtschaftliche Auswertungen (BWA)"
    ],
    duration: "Monatliche Auswertungen pünktlich zum Wunschtermin",
    benefits: ["Aussagekräftige BWAs für Bankgespräche", "Rechtssichere Abwicklung von Mindestlohn & SV", "Reduzierung Ihres administrativen Aufwands"]
  },
  {
    id: "consulting",
    title: "Strategische Steuerberatung",
    subtitle: "Vorausschauende Planung statt bloßer Vergangenheitsverwaltung.",
    description: "Steuerberatung beginnt für uns vor dem Ablauf des Geschäftsjahres. Wir beraten Sie strategisch bei Rechtsformwahlen, Investitionen, Unternehmensnachfolgen oder der privaten Vermögensplanung. Wir prüfen Ihre Optionen sachlich und verständlich.",
    subSectors: [
      "Steuerliche Optimierung von Unternehmensstrukturen",
      "Beratung bei Existenzgründung & Rechtsformwahl",
      "Schenkung- & Erbschaftsteuerplanung",
      "Begleitung bei steuerlichen Außenprüfungen"
    ],
    duration: "Persönliche Strategie-Sitzung nach Terminvereinbarung",
    benefits: ["Langfristiger Vermögensschutz", "Sicherheit bei Investitionsentscheidungen", "Diskrete, loyale Vertretung gegenüber Behörden"]
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<"expertise" | "humanity">("expertise");
  const [selectedServiceId, setSelectedServiceId] = useState<string>("tax-returns");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [bioExpanded, setBioExpanded] = useState<boolean>(false);
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "tax-returns",
    message: "",
    callbackRequested: true
  });
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    triggerToast(`${label} in die Zwischenablage kopiert`);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      triggerToast("Bitte füllen Sie Name und E-Mail-Adresse aus.");
      return;
    }
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      triggerToast("Ihre Anfrage wurde verschlüsselt übertragen.");
    }, 1200);
  };

  const selectedService = SERVICE_AREAS.find(s => s.id === selectedServiceId) || SERVICE_AREAS[0];

  return (
    <div className="relative min-h-screen bg-[#FAF9F6] text-[#1F1B1C] font-sans antialiased selection:bg-[#7C1A32]/10 selection:text-[#7C1A32]">
      
      {/* Toast Feedback System */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-[#1F1B1C] text-[#FAF9F6] text-xs uppercase tracking-widest py-3 px-6 shadow-xl border border-[#7C1A32]/30 flex items-center space-x-2 rounded-sm"
          >
            <span className="w-1.5 h-1.5 bg-[#7C1A32] rounded-full animate-ping"></span>
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HEADER NAVIGATION */}
      <header className="border-b border-[#7C1A32]/15 sticky top-0 bg-[#FAF9F6]/95 backdrop-blur-md z-40">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          
          {/* Logo element with strict spacing & square red outline */}
          <a href="#" className="flex items-center space-x-4 group" id="brand-logo-link">
            <div className="border-[1.5px] border-[#7C1A32] p-2.5 text-center flex flex-col justify-center items-center leading-none tracking-[0.25em] text-[#7C1A32] font-serif transition-colors duration-350 group-hover:bg-[#7C1A32] group-hover:text-[#FAF9F6]">
              <span className="text-[11px] font-medium uppercase">B e h n</span>
              <span className="text-[11px] font-bold uppercase mt-1">k e</span>
              <span className="text-[9px] font-light uppercase mt-1">S t b</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-serif text-lg tracking-wide uppercase font-medium">Dirk Behnke</span>
              <div className="text-[9px] uppercase tracking-[0.2em] text-[#7C1A32]/60 -mt-1">Kanzlei für Steuerberatung</div>
            </div>
          </a>

          {/* Nav links */}
          <nav className="hidden md:flex items-center space-x-10 text-xs font-medium uppercase tracking-[0.2em]">
            <a href="#about" className="text-[#1F1B1C]/75 hover:text-[#7C1A32] transition-colors">Die Kanzlei</a>
            <a href="#expertise" className="text-[#1F1B1C]/75 hover:text-[#7C1A32] transition-colors">Leistungen</a>
            <a href="#proof" className="text-[#1F1B1C]/75 hover:text-[#7C1A32] transition-colors">Vorteile</a>
            <a href="#contact" className="bg-[#7C1A32] text-[#FAF9F6] px-5 py-2.5 hover:bg-[#500F1F] transition-colors text-[11px] font-bold">Erstgespräch</a>
          </nav>

          {/* Quick interactive buttons / contact */}
          <div className="flex items-center space-x-4">
            <a
              href="tel:05305912255"
              className="p-2 text-[#7C1A32] hover:bg-[#7C1A32]/5 transition-colors rounded-full"
              title="Kanzlei anrufen"
              id="cta-quick-call"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a 
              href="#contact" 
              className="bg-[#7C1A32]/5 border border-[#7C1A32]/25 hover:bg-[#7C1A32]/10 transition-colors uppercase tracking-[0.15em] text-[10px] py-1.5 px-3 font-semibold rounded-sm hidden sm:inline-block"
            >
              Termin vereinbaren
            </a>
          </div>
        </div>
      </header>

      {/* SECTION 1: THE ATTENTION HOOK */}
      <section className="relative overflow-hidden bg-[#7C1A32] text-[#FAF9F6] py-16 lg:py-24 border-b border-[#FAF9F6]/10" id="hero-hook">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(80,15,31,0.65)_0%,transparent_70%)] pointer-events-none"></div>
        
        <div className="absolute top-0 right-1/4 w-[1px] h-full bg-[#FAF9F6]/5 hidden lg:block"></div>
        <div className="absolute top-0 left-1/3 w-[1px] h-full bg-[#FAF9F6]/5 hidden lg:block"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          <div className="inline-flex items-center space-x-2 bg-[#FBF4F5]/10 border border-[#FBF4F5]/20 uppercase tracking-[0.25em] text-[10px] font-semibold py-1 px-3 mb-6 animate-pulse">
            <span className="w-1.5 h-1.5 bg-[#FAF9F6] rounded-full"></span>
            <span>Steuerbevollmächtigter • Zuverlässige Steuerberatung in Sickte</span>
          </div>

          <div className="max-w-5xl">
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extralight tracking-tight leading-[110%] mb-6">
              Steuerliche Sicherheit & <br />
              <span className="font-light italic text-[#FBF4F5] font-serif">messbare Entlastung.</span>
            </h1>
            
            <p className="font-sans text-base sm:text-lg lg:text-xl text-[#FAF9F6]/80 font-light max-w-3xl leading-relaxed mb-8">
              Suchen Sie nicht nur eine klassische Vergangenheitsverwaltung, sondern einen verlässlichen Partner für Ihre steuerlichen Angelegenheiten? Wir verbinden präzises Handwerk im Steuerrecht mit einer unkomplizierten, persönlichen Betreuung auf Augenhöhe. Für Gewerbebetriebe, Freiberufler und Privatpersonen.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-[#FAF9F6]/15 text-[#FAF9F6]/90 max-w-4xl">
              <div className="flex items-start space-x-3">
                <ShieldCheck className="w-5 h-5 text-[#FAF9F6] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs uppercase tracking-[0.1em] font-semibold">Absolute Rechtssicherheit</span>
                  <span className="text-[11px] text-[#FAF9F6]/70">Lückenlose Fristenwahrung und präzise Deklaration beim Finanzamt.</span>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Award className="w-5 h-5 text-[#FAF9F6] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs uppercase tracking-[0.1em] font-semibold">Persönlicher Kontakt</span>
                  <span className="text-[11px] text-[#FAF9F6]/70">Keine wechselnden Ansprechpartner. Ihr Mandat ist Chefsache.</span>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-[#FAF9F6] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs uppercase tracking-[0.1em] font-semibold">Digitale Kanzleiprozesse</span>
                  <span className="text-[11px] text-[#FAF9F6]/70">Effiziente Abwicklung der Buchhaltung ohne unnötigen Papierkram.</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: PROMISE OF VALUE */}
      <section className="py-20 lg:py-28 bg-[#FAF9F6] border-b border-[#7C1A32]/10" id="about">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#7C1A32] font-semibold block mb-3">UNSERE PHILOSOPHIE</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-[#1F1B1C] mb-8">
              Glasklare Optionen statt bürokratischem Stress
            </h2>
            <div className="w-16 h-[1.5px] bg-[#7C1A32] mx-auto mb-8"></div>
            
            <p className="font-serif text-xl sm:text-2xl md:text-3xl font-light text-[#7C1A32] italic leading-relaxed">
              &bdquo;Gute Steuerberatung zeichnet sich dadurch aus, dass sie Ihnen den Rücken für Ihr operatives Geschäft oder Ihr Privatleben freihält. Wir übersetzen komplexe Gesetze in klare Handlungsoptionen und sichern Sie strategisch ab.&ldquo;
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pt-10">
            
            {/* Left Column */}
            <div className="lg:col-span-7 flex flex-col space-y-8" id="profile-details-column">
              
              <div className="border-t border-[#7C1A32]/25 pt-6 flex justify-between items-start">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#7C1A32]/70 font-semibold block mb-1">KANZLEIPROFIL</span>
                  <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[#1F1B1C]">Dirk Behnke</h3>
                  <p className="font-sans text-xs uppercase tracking-widest text-[#7C1A32] font-medium mt-1">Steuerbevollmächtigter • Inhaber</p>
                </div>
                
                <button 
                  onClick={() => handleCopy("Dirk Behnke, Apothekenweg 8, 38173 Sickte", "Kanzlei-Steckbrief")}
                  className="p-2 text-[#7C1A32]/50 hover:text-[#7C1A32] hover:bg-[#7C1A32]/5 transition-colors rounded"
                  title="Kontaktdaten kopieren"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>

              <div className="border-l-2 border-[#7C1A32] pl-6 py-1 my-2 bg-[#7C1A32]/[0.02]">
                <blockquote className="font-serif text-[17px] sm:text-lg italic text-[#1F1B1C]/90 leading-relaxed">
                  &bdquo;Eine fundierte Steuerberatung basiert vor allem auf Vertrauen und Kontinuität. Seit vielen Jahren begleiten wir unsere Mandanten in Sickte und der Region verlässlich durch alle steuerlichen Rahmenbedingungen.&ldquo;
                </blockquote>
              </div>

              {/* Bio Accordion */}
              <div className="border-b border-t border-[#7C1A32]/15 py-4">
                <button 
                  onClick={() => setBioExpanded(!bioExpanded)}
                  className="w-full flex items-center justify-between text-left text-xs uppercase tracking-widest font-semibold text-[#1F1B1C]/80 hover:text-[#7C1A32] transition-colors"
                >
                  <span>Kanzlei-Schwerpunkte & Einzugsgebiet</span>
                  <ChevronDown className={`w-4 h-4 text-[#7C1A32] transform transition-transform duration-300 ${bioExpanded ? 'rotate-180' : ''}`} />
                </button>
                
                <AnimatePresence>
                  {bioExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden mt-3 text-xs sm:text-sm text-[#1F1B1C]/75 space-y-2 leading-relaxed"
                    >
                      <p className="pt-2">
                        Unsere Kanzlei bietet Ihnen das gesamte Spektrum der klassischen Steuerberatung. Wir betreuen Mandanten aus Sickte, Obersickte, Braunschweig und den umliegenden Gemeinden.
                      </p>
                      <ul className="list-none space-y-1.5 pl-0 pt-1 text-xs">
                        <li className="flex items-center space-x-2">
                          <Check className="w-3.5 h-3.5 text-[#7C1A32]" />
                          <span>Zugelassener Steuerbevollmächtigter nach den berufsrechtlichen Vorschriften der Bundesrepublik Deutschland.</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <Check className="w-3.5 h-3.5 text-[#7C1A32]" />
                          <span>Spezialisiert auf die Betreuung von kleinen und mittelständischen Unternehmen, Handwerksbetrieben und Freiberuflern.</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <Check className="w-3.5 h-3.5 text-[#7C1A32]" />
                          <span>Maßgeschneiderte Lösungen für Arbeitnehmer und Rentner zur optimalen Gestaltung der privaten Einkommensteuer.</span>
                        </li>
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Contact Links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                <div className="border border-[#7C1A32]/15 bg-[#FAF9F6]/50 p-4 relative group hover:border-[#7C1A32]/30 transition-colors">
                  <span className="block text-[10px] uppercase text-[#7C1A32]/60 font-semibold tracking-wider mb-1">KANLEISITZ</span>
                  <div className="font-mono text-[11px] sm:text-xs text-[#1F1B1C]/90 font-semibold flex items-center space-x-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0 text-[#7C1A32]" />
                    <span>Apothekenweg 8, 38173 Sickte</span>
                  </div>
                </div>

                <div className="border border-[#7C1A32]/15 bg-[#FAF9F6]/50 p-4 relative group hover:border-[#7C1A32]/30 transition-colors">
                  <span className="block text-[10px] uppercase text-[#7C1A32]/60 font-semibold tracking-wider mb-1">TELEFONISCHER KONTAKT</span>
                  <a 
                    href="tel:05305912255"
                    className="font-mono text-[11px] sm:text-xs text-[#1F1B1C]/90 hover:text-[#7C1A32] font-semibold flex items-center space-x-1.5"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0 text-[#7C1A32]" />
                    <span>05305 / 91 22 55</span>
                  </a>
                </div>
              </div>

              {/* EXPERTISE / HUMANITY TOGGLE */}
              <div className="border border-[#7C1A32]/20 rounded-sm p-6 bg-[#7C1A32]/[0.01]">
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-[#7C1A32]/10">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#1F1B1C]/65">Perspektiven-Wechsel:</span>
                  
                  <div className="flex items-center bg-[#FBF4F5] p-1 rounded-full border border-[#7C1A32]/15">
                    <button
                      onClick={() => {
                        setActiveTab("expertise");
                        triggerToast("Perspektive: Fachliche Kompetenz");
                      }}
                      className={`px-4 py-1.5 text-[9px] uppercase tracking-widest font-semibold transition-all rounded-full ${
                        activeTab === "expertise" 
                          ? "bg-[#7C1A32] text-[#FAF9F6] shadow-sm" 
                          : "text-[#1F1B1C]/60 hover:text-[#1F1B1C]"
                      }`}
                    >
                      Fachkompetenz
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab("humanity");
                        triggerToast("Perspektive: Mandantenfokus");
                      }}
                      className={`px-4 py-1.5 text-[9px] uppercase tracking-widest font-semibold transition-all rounded-full ${
                        activeTab === "humanity" 
                          ? "bg-[#7C1A32] text-[#FAF9F6] shadow-sm" 
                          : "text-[#1F1B1C]/60 hover:text-[#1F1B1C]"
                      }`}
                    >
                      Menschlichkeit
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {activeTab === "expertise" ? (
                    <motion.div
                      key="expertise"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <h4 className="font-serif text-lg font-semibold text-[#7C1A32]">Faktenbasierte Beratung & Expertise</h4>
                      <p className="text-xs text-[#1F1B1C]/85 leading-relaxed">
                        Das deutsche Steuerrecht ist dynamisch und komplex. Wir halten unser Fachwissen kontinuierlich auf dem neuesten Stand der Gesetzgebung, um für Sie stets das optimale steuerliche Ergebnis zu erzielen.
                      </p>
                      <div className="grid grid-cols-2 gap-4 pt-2">
                        <div className="border-r border-[#7C1A32]/10 pr-2">
                          <span className="block font-serif text-2xl font-bold text-[#7C1A32]">100%</span>
                          <span className="text-[10px] uppercase text-[#1F1B1C]/70">Zuverlässigkeit & Termintreue</span>
                        </div>
                        <div>
                          <span className="block font-serif text-2xl font-bold text-[#7C1A32]">Individuell</span>
                          <span className="text-[10px] uppercase text-[#1F1B1C]/70">Abgestimmte Konzepte</span>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="humanity"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <h4 className="font-serif text-lg font-semibold text-[#7C1A32]">Erreichbarkeit & Partnerschaft</h4>
                      <p className="text-xs text-[#1F1B1C]/85 leading-relaxed">
                        Steuern sind Vertrauenssache. Bei uns sind Sie keine anonyme Steuernummer, sondern ein geschätzter Mandant. Wir nehmen uns Zeit für Ihre Fragen und erklären komplizierte Sachverhalte verständlich ohne Fachchinesisch.
                      </p>
                      <div className="grid grid-cols-2 gap-4 pt-2">
                        <div className="border-r border-[#7C1A32]/10 pr-2">
                          <span className="block font-serif text-2xl font-bold text-[#7C1A32]">Direkt</span>
                          <span className="text-[10px] uppercase text-[#1F1B1C]/70">Draht zum Inhaber</span>
                        </div>
                        <div>
                          <span className="block font-serif text-2xl font-bold text-[#7C1A32]">Vor Ort</span>
                          <span className="In Sickte verwurzelt">In Sickte verwurzelt</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>

            {/* Right Column - Premium Graphic Representation */}
            <div className="lg:col-span-5 flex justify-center items-center">
              <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-full group">
                
                <div className="absolute -inset-2.5 border-[0.75px] border-[#7C1A32]/20 hover:border-[#7C1A32]/50 transition-colors pointer-events-none"></div>
                <div className="absolute -inset-5 border-[0.75px] border-[#7C1A32]/5 pointer-events-none"></div>

                <div className="relative bg-[#7C1A32] overflow-hidden group shadow-2xl p-8 text-white min-h-[400px] flex flex-col justify-between">
                  <div className="absolute inset-0 bg-[#7C1A32] mix-blend-multiply opacity-25 z-10 pointer-events-none"></div>
                  
                  <div className="space-y-6 relative z-20">
                    <Briefcase className="w-12 h-12 text-[#FAF9F6]/40" strokeWidth={1} />
                    <h4 className="font-serif text-3xl font-light tracking-tight leading-snug">
                      Entlastung im Alltag. Sicherheit fürs Vermögen.
                    </h4>
                    <p className="font-sans text-xs text-[#FAF9F6]/80 font-light leading-relaxed">
                      Egal ob Sie die Buchhaltung Ihres Betriebes auslagern möchten oder Unterstützung bei der privaten Einkommensteuererklärung benötigen – wir bieten Ihnen maßgeschneiderte Unterstützung direkt im Apothekenweg in Sickte.
                    </p>
                  </div>

                  <div className="border-t border-[#FAF9F6]/20 pt-6 relative z-20">
                    <span className="text-[9px] uppercase tracking-widest bg-[#FAF9F6] text-[#7C1A32] py-1 px-2 mb-2 inline-block font-semibold">
                      Kanzlei-Leitbild
                    </span>
                    <h5 className="font-serif text-lg font-light">Dirk Behnke</h5>
                    <p className="text-[10px] text-white/70 tracking-wider uppercase">Steuerbevollmächtigter</p>
                  </div>
                </div>

                <div className="mt-4 flex justify-between items-center text-[11px] text-[#1F1B1C]/60 font-mono">
                  <span>© Dirk Behnke Steuerberatung</span>
                  <span>Standort: Sickte - Obersickte</span>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 3: EXPANDED LEISTUNGEN */}
      <section className="py-20 lg:py-28 bg-[#FAF9F6]" id="expertise">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-[#7C1A32]/15 pb-6">
            <div className="max-w-xl">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#7C1A32] font-semibold block mb-2">LEISTUNGSKATHALOG</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-tight">Unsere Kernkompetenzen im Detail</h2>
            </div>
            <div className="mt-4 md:mt-0 text-[11px] uppercase tracking-[0.15em] text-[#1F1B1C]/65 max-w-xs font-mono">
              Fundierte Beratung und fehlerfreie Ausführung für nachhaltigen wirtschaftlichen Erfolg.
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Sidebar list selection */}
            <div className="lg:col-span-4 space-y-3">
              {SERVICE_AREAS.map((service) => (
                <button
                  key={service.id}
                  onClick={() => {
                    setSelectedServiceId(service.id);
                    triggerToast(`Bereich gewechselt: ${service.title}`);
                  }}
                  className={`w-full text-left p-6 transition-all duration-300 border rounded-sm flex flex-col ${
                    selectedServiceId === service.id
                      ? "bg-[#7C1A32] border-[#7C1A32] text-[#FAF9F6] shadow-md translate-x-2"
                      : "bg-[#FAF9F6] border-[#7C1A32]/15 text-[#1F1B1C] hover:border-[#7C1A32]/40 hover:bg-[#7C1A32]/[0.02]"
                  }`}
                  id={`practice-selector-${service.id}`}
                >
                  <div className="flex items-center justify-between w-full mb-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] opacity-80">DIENSTLEISTUNG</span>
                    {selectedServiceId === service.id ? (
                      <Scale className="w-4 h-4 text-[#FAF9F6]" />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5 text-[#7C1A32]/60" />
                    )}
                  </div>
                  <h3 className="font-serif text-xl font-normal leading-tight">{service.title}</h3>
                  <p className={`text-[11px] mt-2 line-clamp-1 ${
                    selectedServiceId === service.id ? "text-white/80" : "text-[#1F1B1C]/60"
                  }`}>
                    {service.subtitle}
                  </p>
                </button>
              ))}
            </div>

            {/* Display details of selected specialization */}
            <div className="lg:col-span-8 bg-[#FAF9F6] border border-[#7C1A32]/15 p-8 relative">
              <div className="absolute top-0 right-0 p-4 border-l border-b border-[#7C1A32]/15 text-[10px] font-mono uppercase text-[#7C1A32]/65">
                Leistungsfokus
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedService.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="font-serif text-3xl font-light text-[#7C1A32] mb-1">{selectedService.title}</h3>
                    <p className="text-xs uppercase tracking-widest text-[#1F1B1C]/50">{selectedService.subtitle}</p>
                  </div>

                  <p className="text-xs sm:text-sm text-[#1F1B1C]/80 leading-relaxed font-sans mt-3">
                    {selectedService.description}
                  </p>

                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.15em] font-bold text-[#7C1A32] mb-3">
                      STRATEGISCHE SCHWERPUNKTE:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedService.subSectors.map((sector, i) => (
                        <div key={i} className="flex items-center space-x-2.5 text-xs text-[#1F1B1C]/90 bg-[#FAF9F6] border border-[#7C1A32]/10 py-2.5 px-3">
                          <span className="w-1.5 h-1.5 bg-[#7C1A32] shrink-0"></span>
                          <span>{sector}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Mandanten-Vorteile card */}
                  <div className="border-t border-[#7C1A32]/20 pt-6 mt-6">
                    <span className="block text-[10px] uppercase tracking-wider text-[#7C1A32]/70 font-semibold mb-4">
                      IHR DIREKTER MEHRWERT:
                    </span>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {selectedService.benefits.map((benefit, i) => (
                        <div key={i} className="bg-[#7C1A32]/[0.02] p-4 border border-[#7C1A32]/10 flex flex-col justify-between">
                          <Check className="w-5 h-5 text-[#7C1A32] mb-2" />
                          <span className="text-[12px] text-[#1F1B1C]/85 leading-snug">{benefit}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 flex justify-end">
                      <a 
                        href="#contact"
                        className="uppercase tracking-widest text-[10px] bg-[#7C1A32] text-white py-3 px-6 hover:bg-[#500F1F] transition-colors font-bold inline-block"
                      >
                        Jetzt unverbindlich anfragen
                      </a>
                    </div>
                  </div>

                </motion.div>
              </AnimatePresence>

            </div>

          </div>

        </div>
      </section>

      {/* SECTION 4: BENEFITS & CORE VALUES */}
      <section className="py-20 lg:py-24 bg-[#7C1A32] text-[#FAF9F6]" id="proof">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#FAF9F6]/60 font-semibold block mb-2">IHR MEHRWERT</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-tight pb-4">Warum Mandanten auf unsere Kanzlei vertrauen</h2>
            <div className="w-12 h-[1px] bg-[#FAF9F6]/40 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="border border-[#FAF9F6]/15 bg-[#FAF9F6]/5 p-8 relative flex flex-col justify-between">
              <div className="space-y-4">
                <FileText className="w-8 h-8 text-[#FAF9F6]/60" />
                <h3 className="font-serif text-xl font-normal">Sorgenfreie Abwicklung</h3>
                <p className="font-sans text-xs text-[#FAF9F6]/80 font-light leading-relaxed">
                  Wir übernehmen die vollständige Kommunikation mit dem Finanzamt, prüfen Steuerbescheide penibel auf Fehler und legen im Ernstfall fristgerecht Einspruch für Sie ein. Sie müssen sich um keine Termine sorgen.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="border border-[#FAF9F6]/15 bg-[#FAF9F6]/5 p-8 relative flex flex-col justify-between">
              <div className="space-y-4">
                <TrendingUp className="w-8 h-8 text-[#FAF9F6]/60" />
                <h3 className="font-serif text-xl font-normal">Wirtschaftlicher Fokus</h3>
                <p className="font-sans text-xs text-[#FAF9F6]/80 font-light leading-relaxed">
                  Durch betriebswirtschaftliche Auswertungen behalten Sie als Unternehmer stets den Überblick über Ihre Kosten, Erträge und die Liquidität Ihres Betriebs. Das schafft eine solide Basis für strategische Entscheidungen.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="border border-[#FAF9F6]/15 bg-[#FAF9F6]/5 p-8 relative flex flex-col justify-between">
              <div className="space-y-4">
                <Percent className="w-8 h-8 text-[#FAF9F6]/60" />
                <h3 className="font-serif text-xl font-normal">Steueroptimierung</h3>
                <p className="font-sans text-xs text-[#FAF9F6]/80 font-light leading-relaxed">
                  Wir verwalten nicht nur Ihre Zahlen, sondern betrachten Ihre Situation vorausschauend. Durch legale steuerliche Gestaltungsmöglichkeiten holen wir das Maximum an Steuerersparnis für Sie heraus.
                </p>
              </div>
            </div>

          </div>

          {/* Standards Footer Line */}
          <div className="border-t border-[#FAF9F6]/15 mt-16 pt-12 text-center">
            <span className="block text-[10px] uppercase tracking-[0.25em] text-[#FAF9F6]/50 font-semibold mb-2">
              Berufsrechtliche Verankerung
            </span>
            <p className="text-xs text-[#FAF9F6]/70 font-light max-w-2xl mx-auto">
              Als zugelassene Kanzlei unterliegen wir der strengen gesetzlichen Schweigepflicht. Ihre Daten sind bei uns nach den höchsten deutschen Sicherheits- und Datenschutzstandards geschützt.
            </p>
          </div>

        </div>
      </section>

      {/* SECTION 5: CALL-TO-ACTION & CONTACT */}
      <section className="py-20 lg:py-28 bg-[#FAF9F6]" id="contact">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left side info block */}
            <div className="lg:col-span-4 space-y-8">
              <div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#7C1A32] font-semibold block mb-2">KONTAKTAUFNAHME</span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#1F1B1C] font-light leading-tight">
                  Unverbindliches Erstgespräch
                </h2>
                <div className="w-12 h-[1.5px] bg-[#7C1A32] mt-4"></div>
              </div>

              <p className="text-xs sm:text-sm text-[#1F1B1C]/75 leading-relaxed font-sans">
                Beschreiben Sie uns kurz Ihr Anliegen oder fordern Sie einfach einen telefonischen Rückruf an. Wir melden uns zeitnah bei Ihnen, um das weitere Vorgehen abzustimmen.
              </p>

              {/* Corporate details list */}
              <div className="space-y-4 pt-4 border-t border-[#7C1A32]/15 text-xs">
                
                <div className="flex items-start space-x-3.5">
                  <MapPin className="w-4 h-4 text-[#7C1A32] shrink-0 mt-0.5" />
                  <div>
                    <span className="block uppercase tracking-wider text-[10px] text-[#1F1B1C]/50 font-bold">Kanzleisitz</span>
                    <span className="text-[#1F1B1C]/90 font-medium block mt-0.5">Apothekenweg 8, 38173 Sickte - Obersickte</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Phone className="w-4 h-4 text-[#7C1A32] shrink-0 mt-0.5" />
                  <div>
                    <span className="block uppercase tracking-wider text-[10px] text-[#1F1B1C]/50 font-bold">Telefon</span>
                    <a 
                      href="tel:05305912255"
                      className="text-[#1F1B1C]/90 font-mono hover:text-[#7C1A32] font-semibold block mt-0.5"
                    >
                      05305 / 91 22 55
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Mail className="w-4 h-4 text-[#7C1A32] shrink-0 mt-0.5" />
                  <div>
                    <span className="block uppercase tracking-wider text-[10px] text-[#1F1B1C]/50 font-bold">Digitale Anfragen</span>
                    <button 
                      onClick={() => handleCopy("info@steuerberater-behnke.de", "Kanzlei E-Mail")}
                      className="text-[#1F1B1C]/90 font-mono hover:text-[#7C1A32] font-semibold block mt-0.5 text-left"
                    >
                      info@steuerberater-behnke.de
                    </button>
                  </div>
                </div>

              </div>

              {/* Secure note */}
              <div className="flex items-start space-x-2 bg-[#7C1A32]/[0.03] p-4 border border-[#7C1A32]/10 rounded-sm">
                <Shield className="w-4 h-4 text-[#7C1A32] shrink-0 mt-0.5" />
                <span className="text-[11px] text-[#1F1B1C]/75 leading-tight">
                  <strong>Datenschutzhinweis:</strong> Ihre Anfrage wird streng vertraulich behandelt und unterliegt der gesetzlichen Verschlüsselung nach Maßgabe der Steuerberaterkammer.
                </span>
              </div>

            </div>

            {/* Right side form */}
            <div className="lg:col-span-8 bg-[#FAF9F6] border border-[#7C1A32]/15 p-6 sm:p-8 relative">
              
              {!formSubmitted ? (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-widest text-[#1F1B1C]/70 mb-1.5">
                        Name / Ansprechpartner <span className="text-[#7C1A32]">*</span>
                      </label>
                      <input 
                        type="text" 
                        required
                        placeholder="z.B. Max Mustermann"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-[#FAF9F6] border border-[#7C1A32]/25 focus:border-[#7C1A32] px-4 py-3 text-xs outline-none transition-colors rounded-none placeholder:text-[#1F1B1C]/35 font-sans"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-widest text-[#1F1B1C]/70 mb-1.5">
                        E-Mail-Adresse <span className="text-[#7C1A32]">*</span>
                      </label>
                      <input 
                        type="email" 
                        required
                        placeholder="beispiel@domain.de"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-[#FAF9F6] border border-[#7C1A32]/25 focus:border-[#7C1A32] px-4 py-3 text-xs outline-none transition-colors rounded-none placeholder:text-[#1F1B1C]/35 font-sans"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-widest text-[#1F1B1C]/70 mb-1.5">
                        Telefonnummer (für Rückrufe)
                      </label>
                      <input 
                        type="tel" 
                        placeholder="z.B. 0170 / 1234567"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full bg-[#FAF9F6] border border-[#7C1A32]/25 focus:border-[#7C1A32] px-4 py-3 text-xs outline-none transition-colors rounded-none placeholder:text-[#1F1B1C]/35 font-sans"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-widest text-[#1F1B1C]/70 mb-1.5">
                        Gewünschter Leistungsbereich
                      </label>
                      <select 
                        value={formData.service}
                        onChange={(e) => {
                          setFormData({...formData, service: e.target.value});
                          setSelectedServiceId(e.target.value);
                          triggerToast(`Bereich angepasst auf: ${SERVICE_AREAS.find(s => s.id === e.target.value)?.title}`);
                        }}
                        className="w-full bg-[#FAF9F6] border border-[#7C1A32]/25 focus:border-[#7C1A32] px-3 py-3 text-xs outline-none transition-colors rounded-none font-sans cursor-pointer text-[#1F1B1C]"
                      >
                        <option value="tax-returns">Steuererklärungen & Abschlüsse</option>
                        <option value="accounting">Finanz- & Lohnbuchhaltung</option>
                        <option value="consulting">Strategische Steuerberatung</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-[#1F1B1C]/70 mb-1.5">
                      Ihre Nachricht oder kurze Beschreibung (Optional)
                    </label>
                    <textarea 
                      rows={4}
                      placeholder="Geben Sie hier kurz an, wie wir Ihnen helfen können..."
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full bg-[#FAF9F6] border border-[#7C1A32]/25 focus:border-[#7C1A32] px-4 py-3 text-xs outline-none transition-colors rounded-none placeholder:text-[#1F1B1C]/35 font-sans resize-none"
                    />
                  </div>

                  {/* Options */}
                  <div className="space-y-2.5 pt-2">
                    <label className="flex items-center space-x-2.5 text-xs select-none cursor-pointer">
                      <input 
                        type="checkbox"
                        checked={formData.callbackRequested}
                        onChange={(e) => setFormData({...formData, callbackRequested: e.target.checked})}
                        className="w-4 h-4 border-[#7C1A32]/25 focus:ring-0 accent-[#7C1A32]"
                      />
                      <span className="text-[#1F1B1C]/80 font-medium">Ich bitte um telefonische Kontaktaufnahme bzgl. eines Termins.</span>
                    </label>
                  </div>

                  {/* Form Trigger button */}
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-[#7C1A32] text-white hover:bg-[#500F1F] transition-colors py-4 uppercase font-bold tracking-widest text-xs flex items-center justify-center space-x-2 cursor-pointer disabled:bg-gray-400"
                  >
                    <span>{isSubmitting ? "Sichere Übertragung läuft..." : "Nachricht absenden"}</span>
                    {!isSubmitting && <ArrowRight className="w-4 h-4" />}
                  </button>

                </form>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12 px-6 space-y-6"
                >
                  <div className="w-16 h-16 bg-[#7C1A32]/10 border border-[#7C1A32]/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-[#7C1A32]" />
                  </div>

                  <h3 className="font-serif text-3xl font-light text-[#7C1A32]">Anfrage erfolgreich übermittelt</h3>
                  
                  <div className="max-w-md mx-auto bg-[#7C1A32]/[0.02] border border-[#7C1A32]/10 p-5 text-xs space-y-2.5 text-left font-sans">
                    <p className="font-bold text-[#1F1B1C]">Vielen Dank für Ihre Nachricht, {formData.name}.</p>
                    <p className="text-[#1F1B1C]/85">
                      Ihre Kanzleianfrage zum Schwerpunkt <strong>{selectedService.title}</strong> wurde erfolgreich verarbeitet. Wir werden uns schnellstmöglich bei Ihnen melden.
                    </p>
                  </div>

                  <button 
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        phone: "",
                        company: "",
                        service: "tax-returns",
                        message: "",
                        callbackRequested: true
                      });
                    }}
                    className="border border-[#7C1A32]/40 text-[#7C1A32] hover:bg-[#7C1A32]/5 transition-colors uppercase py-2.5 px-6 tracking-wider text-[11px] font-semibold"
                  >
                    Weitere Nachricht senden
                  </button>
                </motion.div>
              )}

            </div>

          </div>

        </div>
      </section>

      {/* FOOTER AREA */}
      <footer className="bg-[#1F1B1C] text-[#FAF9F6]/85 py-16 border-t border-[#7C1A32]/20 text-xs">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            
            {/* Branding Column */}
            <div className="md:col-span-2 space-y-4">
              <div className="inline-flex items-center space-x-3.5">
                <div className="border border-[#FAF9F6] p-1.5 text-center leading-none tracking-widest text-[#FAF9F6] font-serif text-[10px]">
                  <span>B e h n k e</span>
                </div>
                <span className="font-serif text-base tracking-widest uppercase">DIRK BEHNKE</span>
              </div>
              <p className="text-[#FAF9F6]/60 text-[11px] leading-relaxed max-w-sm">
                Steuerbevollmächtigter • Kanzlei für verlässliche und persönliche Steuerberatung am Standort Sickte.
              </p>
            </div>

            {/* Navigation Column */}
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-[#FAF9F6]/50 font-bold mb-3.5">ZUGANG</span>
              <ul className="space-y-2 font-mono text-[11px]">
                <li><a href="#about" className="hover:text-white hover:underline transition-colors">Die Kanzlei</a></li>
                <li><a href="#expertise" className="hover:text-white hover:underline transition-colors">Leistungsbereiche</a></li>
                <li><a href="#proof" className="hover:text-white hover:underline transition-colors">Ihre Vorteile</a></li>
                <li><a href="#contact" className="hover:text-white hover:underline transition-colors">Kanzleisitz Sickte</a></li>
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-[#FAF9F6]/50 font-bold mb-3.5">RECHTLICHES</span>
              <ul className="space-y-2 font-mono text-[11px] text-[#FAF9F6]/65">
                <li><a href="#" className="hover:text-white transition-colors">Impressum</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Datenschutzbestimmungen</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Berufsrechtliche Hinweise</a></li>
              </ul>
            </div>

          </div>

          {/* Lower Copyright line */}
          <div className="border-t border-[#FAF9F6]/10 pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] text-[#FAF9F6]/45 font-mono gap-4">
            <span>© {new Date().getFullYear()} Dirk Behnke. Alle Rechte vorbehalten.</span>
            <span>Konzipiert nach den berufsrechtlichen Vorgaben der Bundessteuerberaterkammer.</span>
          </div>

        </div>
      </footer>

    </div>
  );
}

