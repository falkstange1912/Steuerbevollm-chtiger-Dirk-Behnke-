import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Phone, 
  Mail, 
  Award, 
  Scale, 
  Shield, 
  Users, 
  ArrowRight, 
  Check, 
  Briefcase, 
  MapPin, 
  ExternalLink, 
  BookOpen, 
  Clock, 
  Copy, 
  ChevronDown, 
  MessageSquare,
  Sparkles,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";

// Types mapping individual legal practices for the interactive consultant/partner finder
interface PracticeArea {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  subSectors: string[];
  duration: string;
  leadAttorney: {
    name: string;
    role: string;
    imageUrl: string;
    email: string;
    phone: string;
    sla: string;
    qualifications: string[];
  };
}

const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: "corporate",
    title: "M&A & Gesellschaftsrecht",
    subtitle: "Mergers & Acquisitions, Restrukturierungen und transaktionale Absicherung.",
    description: "Wir begleiten mittelständische Marktführer und internationale Konzerne bei strategischen M&A-Transaktionen, Private-Equity-Investitionen und Joint Ventures. Jeder Deal wird mit höchster Sorgfalt und juristischer Finesse strukturiert.",
    subSectors: [
      "Unternehmenskäufe & -verkäufe (M&A)",
      "Venture Capital & Private Equity",
      "Strukturierung & Umwandlungsrecht",
      "Konzernrecht & Gesellschaftervereinbarungen"
    ],
    duration: "Ø Erstbeurteilung innerhalb von 4 Stunden",
    leadAttorney: {
      name: "Christina M. Hall",
      role: "Gründungspartnerin • Corporate Law",
      imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600&h=800",
      email: "c.hall@hall-partner.de",
      phone: "+49 (0) 69 980 120 40",
      sla: "Hinterlässt persönlichen Rückruf bzgl. M&A Mandaten innerhalb von 2 Std.",
      qualifications: ["Zugelassen seit 2004", "Ehem. Partnerin einer Magic-Circle Kanzlei", "Promotion im internationalen Gesellschaftsrecht"]
    }
  },
  {
    id: "litigation",
    title: "Arbitration & Konfliktlösung",
    subtitle: "Durchsetzungsstarke Vertretung vor staatlichen Gerichten und Schiedsgerichten.",
    description: "Konflikte erfordern taktische Exzellenz und psychologisches Geschick. Wir verteidigen Ihre Interessen in komplexen handelsrechtlichen Streitigkeiten, Gesellschafterkonflikten und Schiedsverfahren im In- und Ausland.",
    subSectors: [
      "Nationale & Internationale Schiedsverfahren (DIS, ICC)",
      "Post-M&A Streitigkeiten (Ansprüche aus Kaufverträgen)",
      "Managerhaftung & D&O-Prozesse",
      "Krisenkommunikation & einstweiliger Rechtsschutz"
    ],
    duration: "Ø Erstbeurteilung innerhalb von 2 Stunden (Sofort-Hotline)",
    leadAttorney: {
      name: "Dr. Adrian v. Kessel",
      role: "Senior Partner • Litigation",
      imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600&h=800",
      email: "a.kessel@hall-partner.de",
      phone: "+49 (0) 69 980 120 45",
      sla: "Sofortige Vertretung bei einstweiligem Rechtschutz rund um die Uhr verfügbar.",
      qualifications: ["Zugelassener Schiedsrichter", "Hervorgehoben in Chambers Europe", "Autor des Standardwerks 'Internationale Schiedspraxis'"]
    }
  },
  {
    id: "compliance",
    title: "White Collar & Compliance",
    subtitle: "Präventiver Schutz Ihrer Organmitglieder und diskrete forensische Aufklärung.",
    description: "Wir schützen Ihr Unternehmen vor Reputationsschäden und strafrechtlichen Sanktionen. Durch maßgeschneiderte Compliance-Systeme (CMS) und diskrete interne Untersuchungen (Internal Investigations) sichern wir Ihre Handlungsfähigkeit.",
    subSectors: [
      "Aufbau & Auditierung von Compliance-Systemen",
      "Begleitung bei internen Untersuchungen",
      "Beratung im Wirtschaftsstrafrecht",
      "Prävention von ESG- und Lieferkettengesetz-Risiken"
    ],
    duration: "Ø Erstbeurteilung innerhalb von 3 Stunden",
    leadAttorney: {
      name: "Elisabeth Weber",
      role: "Partnerin • Compliance & Regulatory",
      imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600&h=800",
      email: "e.weber@hall-partner.de",
      phone: "+49 (0) 69 980 120 48",
      sla: "Diskrete Erstberatung unter striktem Anwaltsprivileg binnen max. 4 Std.",
      qualifications: ["Zertifizierte Compliance Officerin", "Ehemalige Bundesanwältin a.D.", "Expertin für internationale Geldwäscherichtlinien"]
    }
  }
];

export default function App() {
  // Navigation / active states for interactivity
  const [activeTab, setActiveTab] = useState<"expertise" | "humanity">("expertise");
  const [selectedPracticeId, setSelectedPracticeId] = useState<string>("corporate");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  
  // Custom interactive bio dropdown states
  const [bioExpanded, setBioExpanded] = useState<boolean>(false);
  
  // Lead / Consultation request form states
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    practice: "corporate",
    message: "",
    ndaRequested: false,
    callbackRequested: true
  });
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Quick helper to show simple non-blocking feedback toasts
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Helper to copy text to clipboard with modern feedback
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
    
    // Simulate premium pipeline processing
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      triggerToast("Ihre Mandatsanfrage wurde verschlüsselt übertragen.");
    }, 1200);
  };

  const selectedPractice = PRACTICE_AREAS.find(p => p.id === selectedPracticeId) || PRACTICE_AREAS[0];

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

      {/* HEADER NAVIGATION (Corporate branding in style of BCR Law) */}
      <header className="border-b border-[#7C1A32]/15 sticky top-0 bg-[#FAF9F6]/95 backdrop-blur-md z-40">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          
          {/* Logo element with strict spacing & square red outline like BCR Law LLP */}
          <a href="#" className="flex items-center space-x-4 group" id="brand-logo-link">
            <div className="border-[1.5px] border-[#7C1A32] p-2.5 text-center flex flex-col justify-center items-center leading-none tracking-[0.25em] text-[#7C1A32] font-serif transition-colors duration-350 group-hover:bg-[#7C1A32] group-hover:text-[#FAF9F6]">
              <span className="text-[11px] font-medium uppercase">H a l l</span>
              <span className="text-[11px] font-bold uppercase mt-1">P a r t</span>
              <span className="text-[11px] font-light uppercase mt-1">L L p</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-serif text-lg tracking-wide uppercase font-medium">Hall & Partner</span>
              <div className="text-[9px] uppercase tracking-[0.2em] text-[#7C1A32]/60 -mt-1">Boutique-Kanzlei für Wirtschaftsrecht</div>
            </div>
          </a>

          {/* Nav links (hidden on mobile, responsive presentation) */}
          <nav className="hidden md:flex items-center space-x-10 text-xs font-medium uppercase tracking-[0.2em]">
            <a href="#about" className="text-[#1F1B1C]/75 hover:text-[#7C1A32] transition-colors">Über Uns</a>
            <a href="#expertise" className="text-[#1F1B1C]/75 hover:text-[#7C1A32] transition-colors">Expertise</a>
            <a href="#proof" className="text-[#1F1B1C]/75 hover:text-[#7C1A32] transition-colors">Referenzen</a>
            <a href="#contact" className="bg-[#7C1A32] text-[#FAF9F6] px-5 py-2.5 hover:bg-[#500F1F] transition-colors text-[11px] font-bold">Kontakt</a>
          </nav>

          {/* Quick interactive buttons / contact */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => handleCopy("+4906998012040", "Zentrale Rufnummer")}
              className="p-2 text-[#7C1A32] hover:bg-[#7C1A32]/5 transition-colors rounded-full"
              title="Zentrale anrufen"
              id="cta-quick-call"
            >
              <Phone className="w-4 h-4" />
            </button>
            <a 
              href="#contact" 
              className="bg-[#7C1A32]/5 border border-[#7C1A32]/25 hover:bg-[#7C1A32]/10 transition-colors uppercase tracking-[0.15em] text-[10px] py-1.5 px-3 font-semibold rounded-sm hidden sm:inline-block"
            >
              Erstgespräch
            </a>
          </div>
        </div>
      </header>

      {/* SECTION 1: THE ATTENTION HOOK (Striking, premium status-style hero that commands authority) */}
      <section className="relative overflow-hidden bg-[#7C1A32] text-[#FAF9F6] py-16 lg:py-24 border-b border-[#FAF9F6]/10" id="hero-hook">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(80,15,31,0.65)_0%,transparent_70%)] pointer-events-none"></div>
        
        {/* Subtle, moving vertical light bars to replicate modern executive interface depth */}
        <div className="absolute top-0 right-1/4 w-[1px] h-full bg-[#FAF9F6]/5 hidden lg:block"></div>
        <div className="absolute top-0 left-1/3 w-[1px] h-full bg-[#FAF9F6]/5 hidden lg:block"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          {/* Accent notification label */}
          <div className="inline-flex items-center space-x-2 bg-[#FBF4F5]/10 border border-[#FBF4F5]/20 uppercase tracking-[0.25em] text-[10px] font-semibold py-1 px-3 mb-6 animate-pulse">
            <span className="w-1.5 h-1.5 bg-[#FAF9F6] rounded-full"></span>
            <span>Strategische Rechtsvertretung • Corporate Advisor</span>
          </div>

          {/* Pure Premium Headline Pairings for ultimate punch */}
          <div className="max-w-5xl">
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extralight tracking-tight leading-[110%] mb-6">
              Souveränität in komplexen <br />
              <span className="font-light italic text-[#FBF4F5] font-serif">Märkten & Konflikten.</span>
            </h1>
            
            <p className="font-sans text-base sm:text-lg lg:text-xl text-[#FAF9F6]/80 font-light max-w-3xl leading-relaxed mb-8">
              In einer hochregulierten Welt ist rechtliche Präzision nicht mehr genug. Wir verbinden tiefes unternehmerisches Denken mit kompromissloser rechtlicher Spitzenqualität. Strategisch vorbereitet – am Verhandlungstisch sowie vor Gericht.
            </p>

            {/* Quick interactive bullet points in the hook to capture attention */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-[#FAF9F6]/15 text-[#FAF9F6]/90 max-w-4xl">
              <div className="flex items-start space-x-3">
                <ShieldCheck className="w-5 h-5 text-[#FAF9F6] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs uppercase tracking-[0.1em] font-semibold">100% Loyalität</span>
                  <span className="text-[11px] text-[#FAF9F6]/70">Keine Interessenkonflikte durch Boutique-Fokus.</span>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Award className="w-5 h-5 text-[#FAF9F6] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs uppercase tracking-[0.1em] font-semibold">Vollste Partnerhaftung</span>
                  <span className="text-[11px] text-[#FAF9F6]/70">Ihre Angelegenheiten werden direkt von Partnern gelöst.</span>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-[#FAF9F6] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs uppercase tracking-[0.1em] font-semibold">Instant Response SLA</span>
                  <span className="text-[11px] text-[#FAF9F6]/70">Reaktion binnen max. 4 Stunden bei kritischen Vorfällen.</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: PROMISE OF VALUE (Wertversprechen) */}
      <section className="py-20 lg:py-28 bg-[#FAF9F6] border-b border-[#7C1A32]/10" id="about">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#7C1A32] font-semibold block mb-3">UNSERE PHILOSOPHIE</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-[#1F1B1C] mb-8">
              Klares Wertversprechen an unsere Mandanten
            </h2>
            <div className="w-16 h-[1.5px] bg-[#7C1A32] mx-auto mb-8"></div>
            
            {/* The PROMISE of Value statement written in exquisite Cormorant Garamond font */}
            <p className="font-serif text-xl sm:text-2xl md:text-3xl font-light text-[#7C1A32] italic leading-relaxed">
              &bdquo;Wir versprechen Ihnen keine langwierigen juristischen Gutachten voller Bedenken. Wir liefern Ihnen glasklare Handlungsoptionen, messbare Entlastung und setzen Ihre Interessen mit kühlem Kopf und unnachgiebigem Biss durch.&ldquo;
            </p>
          </div>

          {/* DUAL-COLUMN SPLIT LAYOUT (Core center, matching the BCR Law LLP Screenshot style) */}
          {/* Responsive setup: single-column on mobile, split columns on larger displays (lg:grid-cols-12) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pt-10">
            
            {/* Left Column (Metadata details, quotes, interactive toggle switch) */}
            <div className="lg:col-span-7 flex flex-col space-y-8" id="profile-details-column">
              
              <div className="border-t border-[#7C1A32]/25 pt-6 flex justify-between items-start">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#7C1A32]/70 font-semibold block mb-1">PARTNERPROFIL</span>
                  <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[#1F1B1C]">Christina M. Hall, LL.M.</h3>
                  <p className="font-sans text-xs uppercase tracking-widest text-[#7C1A32] font-medium mt-1">Gründungspartnerin • Leiterin Corporate & M&A</p>
                </div>
                
                {/* Micro-interactive: copy profile info */}
                <button 
                  onClick={() => handleCopy("Christina M. Hall, c.hall@hall-partner.de", "Partner-Steckbrief")}
                  className="p-2 text-[#7C1A32]/50 hover:text-[#7C1A32] hover:bg-[#7C1A32]/5 transition-colors rounded"
                  title="Profil teilen"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>

              {/* Direct Portrait Quote - matches reference style */}
              <div className="border-l-2 border-[#7C1A32] pl-6 py-1 my-2 bg-[#7C1A32]/[0.02]">
                <blockquote className="font-serif text-[17px] sm:text-lg italic text-[#1F1B1C]/90 leading-relaxed">
                  &bdquo;Dass unsere strategische Arbeit Jersey-Präzedenzfälle geformt und mittelständische Global Champions gesichert hat, ist ein Beleg für unsere absolute Hingabe.&ldquo;
                </blockquote>
              </div>

              {/* Direct interactive Bio Accordion */}
              <div className="border-b border-t border-[#7C1A32]/15 py-4">
                <button 
                  onClick={() => setBioExpanded(!bioExpanded)}
                  className="w-full flex items-center justify-between text-left text-xs uppercase tracking-widest font-semibold text-[#1F1B1C]/80 hover:text-[#7C1A32] transition-colors"
                >
                  <span>Anwaltliche Qualifikationen & Werdegang</span>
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
                        Christina Hall berät seit über zwei Jahrzehnten nationale und internationale Akteure bei Transaktionen und komplexen Restrukturierungen.
                      </p>
                      <ul className="list-none space-y-1.5 pl-0 pt-1 text-xs">
                        <li className="flex items-center space-x-2">
                          <Check className="w-3.5 h-3.5 text-[#7C1A32]" />
                          <span>Zugelassen an der Rechtsanwaltskammer Frankfurt am Main und exzellente Verbindung in Common-Law Jurisdiktionen.</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <Check className="w-3.5 h-3.5 text-[#7C1A32]" />
                          <span>Studium an der Universität Heidelberg und Master of Laws (LL.M.) an der London School of Economics.</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <Check className="w-3.5 h-3.5 text-[#7C1A32]" />
                          <span>Ehemalige Senior-Anwältin einer marktführenden anglo-amerikanischen Großkanzlei.</span>
                        </li>
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Directly Mirroring BCR Law Layout Links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                <div className="border border-[#7C1A32]/15 bg-[#FAF9F6]/50 p-4 relative group hover:border-[#7C1A32]/30 transition-colors">
                  <span className="block text-[10px] uppercase text-[#7C1A32]/60 font-semibold tracking-wider mb-1">EMAIL DIREKT</span>
                  <button 
                    onClick={() => handleCopy("c.hall@hall-partner.de", "Email")}
                    className="font-mono text-[11px] sm:text-xs text-[#1F1B1C]/90 hover:text-[#7C1A32] font-semibold flex items-center space-x-1.5 overflow-hidden w-full text-left"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">c.hall@hall-partner.de</span>
                  </button>
                </div>

                <div className="border border-[#7C1A32]/15 bg-[#FAF9F6]/50 p-4 relative group hover:border-[#7C1A32]/30 transition-colors">
                  <span className="block text-[10px] uppercase text-[#7C1A32]/60 font-semibold tracking-wider mb-1">DURCHWAHL DIREKT</span>
                  <a 
                    href="tel:+4906998012040"
                    className="font-mono text-[11px] sm:text-xs text-[#1F1B1C]/90 hover:text-[#7C1A32] font-semibold flex items-center space-x-1.5"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    <span>+49 (0) 69 980 120 40</span>
                  </a>
                </div>
              </div>

              {/* CRITICAL FEATURE: THE EXPERTISE / HUMANITY TOGGLE (Exactly from BCR Law Style) */}
              <div className="border border-[#7C1A32]/20 rounded-sm p-6 bg-[#7C1A32]/[0.01]">
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-[#7C1A32]/10">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#1F1B1C]/65">Perspektiven-Wechsel:</span>
                  
                  {/* Styled slider switch echoing the "Expertise Humanity" slider from the ref image */}
                  <div className="flex items-center bg-[#FBF4F5] p-1 rounded-full border border-[#7C1A32]/15">
                    <button
                      onClick={() => {
                        setActiveTab("expertise");
                        triggerToast("Perspektive: Expertise geladen");
                      }}
                      className={`px-4 py-1.5 text-[9px] uppercase tracking-widest font-semibold transition-all rounded-full ${
                        activeTab === "expertise" 
                          ? "bg-[#7C1A32] text-[#FAF9F6] shadow-sm" 
                          : "text-[#1F1B1C]/60 hover:text-[#1F1B1C]"
                      }`}
                    >
                      Expertise
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab("humanity");
                        triggerToast("Perspektive: Humanity geladen");
                      }}
                      className={`px-4 py-1.5 text-[9px] uppercase tracking-widest font-semibold transition-all rounded-full ${
                        activeTab === "humanity" 
                          ? "bg-[#7C1A32] text-[#FAF9F6] shadow-sm" 
                          : "text-[#1F1B1C]/60 hover:text-[#1F1B1C]"
                      }`}
                    >
                      Humanity
                    </button>
                  </div>
                </div>

                {/* Animated content box reflecting selected perspective */}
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
                      <h4 className="font-serif text-lg font-semibold text-[#7C1A32]">Faktenbasierte Absicherung</h4>
                      <p className="text-xs text-[#1F1B1C]/85 leading-relaxed">
                        Exzellente wirtschaftliche Beratung verlangt untermauerte Fakten. Unser Team agiert mit erdrückendem Erfahrungsschatz am deutschen Markt, gestützt auf fundierte Analysefähigkeiten.
                      </p>
                      <div className="grid grid-cols-2 gap-4 pt-2">
                        <div className="border-r border-[#7C1A32]/10 pr-2">
                          <span className="block font-serif text-2xl font-bold text-[#7C1A32]">98%</span>
                          <span className="text-[10px] uppercase text-[#1F1B1C]/70">Prozess-Durchsetzung</span>
                        </div>
                        <div>
                          <span className="block font-serif text-2xl font-bold text-[#7C1A32]">&gt;1,2 Mrd. €</span>
                          <span className="text-[10px] uppercase text-[#1F1B1C]/70">Begleitete M&A Volumina</span>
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
                      <h4 className="font-serif text-lg font-semibold text-[#7C1A32]">Das Menschliche Fundament im Konflikt</h4>
                      <p className="text-xs text-[#1F1B1C]/85 leading-relaxed">
                        Hinter jedem Aktenzeichen und jedem Großvertrag stehen Menschen. Vertrauen ist für uns kein Schlagwort, sondern gelebter Alltag. Wir hören zu und beraten Sie partnerschaftlich auf Augenhöhe.
                      </p>
                      <div className="grid grid-cols-2 gap-4 pt-2">
                        <div className="border-r border-[#7C1A32]/10 pr-2">
                          <span className="block font-serif text-2xl font-bold text-[#7C1A32]">24 / 7</span>
                          <span className="text-[10px] uppercase text-[#1F1B1C]/70">Partner-Direktkontakt</span>
                        </div>
                        <div>
                          <span className="block font-serif text-2xl font-bold text-[#7C1A32]">Pro-Bono</span>
                          <span className="text-[10px] uppercase text-[#1F1B1C]/70">Soziales Engagement</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>

            {/* Right Column (Stunning Corporate Portrait matching red/burgundy backdrop theme) */}
            <div className="lg:col-span-5 flex justify-center items-center">
              <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-full group">
                
                {/* Visual backframe mimicking fine gallery artwork borders */}
                <div className="absolute -inset-2.5 border-[0.75px] border-[#7C1A32]/20 hover:border-[#7C1A32]/50 transition-colors pointer-events-none"></div>
                <div className="absolute -inset-5 border-[0.75px] border-[#7C1A32]/5 pointer-events-none"></div>

                <div className="relative bg-[#7C1A32] overflow-hidden group shadow-2xl">
                  {/* Subtle red tint overlay exactly matching BCR Law style portrait */}
                  <div className="absolute inset-0 bg-[#7C1A32] mix-blend-multiply opacity-25 group-hover:opacity-10 transition-opacity duration-500 z-10 pointer-events-none"></div>
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#1F1B1C]/90 via-[#1F1B1C]/40 to-transparent z-10 pointer-events-none"></div>

                  {/* High Quality Portrait using verified Unsplash assets */}
                  <img 
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800&h=1000"
                    alt="Christina M. Hall — Partnerin"
                    className="w-full h-auto aspect-[3/4] object-cover object-top transform group-hover:scale-102 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />

                  {/* Inline absolute label for the portrait */}
                  <div className="absolute bottom-6 left-6 right-6 z-20 text-white select-none">
                    <span className="text-[9px] uppercase tracking-widest bg-[#7C1A32] text-[#FAF9F6] py-1 px-2 mb-1.5 inline-block font-semibold">
                      Zugelassen in DE & UK-Verbindungen
                    </span>
                    <h4 className="font-serif text-xl font-light">Christina M. Hall, LL.M.</h4>
                    <p className="text-[10px] text-white/70 tracking-wider uppercase">Senior Founder & Partner</p>
                  </div>
                </div>

                {/* Subtitle status lines below the image portrait */}
                <div className="mt-4 flex justify-between items-center text-[11px] text-[#1F1B1C]/60 font-mono">
                  <span>© Hall & Partner Legal Advisory</span>
                  <span>Standort: FFM Westend</span>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 3: EXPANDED PILLARS (2-3 concrete details of the Promise) */}
      <section className="py-20 lg:py-28 bg-[#FAF9F6]" id="expertise">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-[#7C1A32]/15 pb-6">
            <div className="max-w-xl">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#7C1A32] font-semibold block mb-2">ERLESENE STRUKTUREN</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-tight">Unsere Kernkompetenzen im Detail</h2>
            </div>
            <div className="mt-4 md:mt-0 text-[11px] uppercase tracking-[0.15em] text-[#1F1B1C]/65 max-w-xs font-mono">
              Fokusgruppen besetzt mit ehemaligen Großkanzlei-Spezialisten für kompromisslose Ausführung.
            </div>
          </div>

          {/* Interactive practice selector + details layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Sidebar list selection */}
            <div className="lg:col-span-4 space-y-3">
              {PRACTICE_AREAS.map((practice) => (
                <button
                  key={practice.id}
                  onClick={() => {
                    setSelectedPracticeId(practice.id);
                    triggerToast(`Fachgebiet gewechselt: ${practice.title}`);
                  }}
                  className={`w-full text-left p-6 transition-all duration-300 border rounded-sm flex flex-col ${
                    selectedPracticeId === practice.id
                      ? "bg-[#7C1A32] border-[#7C1A32] text-[#FAF9F6] shadow-md translate-x-2"
                      : "bg-[#FAF9F6] border-[#7C1A32]/15 text-[#1F1B1C] hover:border-[#7C1A32]/40 hover:bg-[#7C1A32]/[0.02]"
                  }`}
                  id={`practice-selector-${practice.id}`}
                >
                  <div className="flex items-center justify-between w-full mb-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] opacity-80">FACHGEBIET</span>
                    {selectedPracticeId === practice.id ? (
                      <Scale className="w-4 h-4 text-[#FAF9F6]" />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5 text-[#7C1A32]/60" />
                    )}
                  </div>
                  <h3 className="font-serif text-xl font-normal leading-tight">{practice.title}</h3>
                  <p className={`text-[11px] mt-2 line-clamp-1 ${
                    selectedPracticeId === practice.id ? "text-white/80" : "text-[#1F1B1C]/60"
                  }`}>
                    {practice.subtitle}
                  </p>
                </button>
              ))}
            </div>

            {/* Display details of selected specialization */}
            <div className="lg:col-span-8 bg-[#FAF9F6] border border-[#7C1A32]/15 p-8 relative">
              <div className="absolute top-0 right-0 p-4 border-l border-b border-[#7C1A32]/15 text-[10px] font-mono uppercase text-[#7C1A32]/65">
                Säule im Detail
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedPractice.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="font-serif text-3xl font-light text-[#7C1A32] mb-1">{selectedPractice.title}</h3>
                    <p className="text-xs uppercase tracking-widest text-[#1F1B1C]/50">{selectedPractice.subtitle}</p>
                  </div>

                  <p className="text-xs sm:text-sm text-[#1F1B1C]/80 leading-relaxed font-sans mt-3">
                    {selectedPractice.description}
                  </p>

                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.15em] font-bold text-[#7C1A32] mb-3">
                      STRATEGISCHE SCHWERPUNKTE:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedPractice.subSectors.map((sector, i) => (
                        <div key={i} className="flex items-center space-x-2.5 text-xs text-[#1F1B1C]/90 bg-[#FAF9F6] border border-[#7C1A32]/10 py-2.5 px-3">
                          <span className="w-1.5 h-1.5 bg-[#7C1A32] shrink-0"></span>
                          <span>{sector}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Mini-Profile card for Lead Attorney of selected block */}
                  <div className="border-t border-[#7C1A32]/20 pt-6 mt-6">
                    <span className="block text-[10px] uppercase tracking-wider text-[#7C1A32]/70 font-semibold mb-4">
                      VERANTWORTUNG IM MANDATSZENTRUM:
                    </span>
                    
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#7C1A32]/[0.03] p-4 border border-[#7C1A32]/10">
                      <div className="flex items-center space-x-4">
                        <img 
                          src={selectedPractice.leadAttorney.imageUrl} 
                          alt={selectedPractice.leadAttorney.name}
                          className="w-14 h-14 object-cover grayscale rounded-none border border-[#7C1A32]/25 shrink-0" 
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <h4 className="font-serif text-base font-semibold text-[#1F1B1C]">{selectedPractice.leadAttorney.name}</h4>
                          <p className="text-[11px] text-[#7C1A32]/85 font-medium">{selectedPractice.leadAttorney.role}</p>
                          <p className="text-[10px] text-emerald-700 font-medium tracking-wide flex items-center mt-0.5">
                            <span className="w-1.5 h-1.5 bg-emerald-700 rounded-full inline-block mr-1.5 animate-ping"></span>
                            {selectedPractice.leadAttorney.sla}
                          </p>
                        </div>
                      </div>

                      <div className="flex sm:flex-col gap-2 w-full sm:w-auto text-center shrink-0">
                        <button 
                          onClick={() => handleCopy(selectedPractice.leadAttorney.email, "Partner Email")}
                          className="flex-1 sm:flex-none uppercase tracking-widest text-[9px] bg-[#7C1A32] text-white py-2 px-3.5 hover:bg-[#500F1F] transition-colors"
                        >
                          Direktkontakt
                        </button>
                        <a 
                          href="#contact"
                          className="flex-1 sm:flex-none uppercase tracking-widest text-[9px] border border-[#7C1A32]/40 text-[#7C1A32] py-2 px-3.5 hover:bg-[#7C1A32]/5 transition-colors block text-center"
                        >
                          Termin buchen
                        </a>
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {selectedPractice.leadAttorney.qualifications.map((qual, i) => (
                        <span key={i} className="text-[10px] text-[#1F1B1C]/60 font-mono block">
                          ▪ {qual}
                        </span>
                      ))}
                    </div>

                  </div>

                </motion.div>
              </AnimatePresence>

            </div>

          </div>

        </div>
      </section>

      {/* SECTION 4: PROOF (Soziale Beweise, Referenzen und Logos) */}
      <section className="py-20 lg:py-24 bg-[#7C1A32] text-[#FAF9F6]" id="proof">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#FAF9F6]/60 font-semibold block mb-2">ERWIESENE BEWEISE</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-tight pb-4">Sozialer Beweis & Institutioneller Respekt</h2>
            <div className="w-12 h-[1px] bg-[#FAF9F6]/40 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Testimonial Card 1 */}
            <div className="border border-[#FAF9F6]/15 bg-[#FAF9F6]/5 p-8 relative flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-amber-400 font-serif text-[18px]">★</span>
                  ))}
                </div>
                <blockquote className="font-serif italic text-base text-[#FAF9F6]/90 mb-6">
                  &bdquo;Die strategische Begleitung beim Asset Deal durch Frau Hall und ihr Team war meisterhaft und hat für unser Konsortium wesentliche Haftungsrisiken abgewendet. Ein absolut überragender Boutique-Fokus.&ldquo;
                </blockquote>
              </div>
              <div className="border-t border-[#FAF9F6]/10 pt-4 mt-auto">
                <span className="block font-sans text-xs uppercase tracking-widest font-bold">Dr. Marcus Bensberg</span>
                <span className="text-[10px] text-[#FAF9F6]/60 block font-mono">CFO, Hessen Global Technologies GmbH</span>
              </div>
            </div>

            {/* Testimonial Card 2 */}
            <div className="border border-[#FAF9F6]/15 bg-[#FAF9F6]/5 p-8 relative flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-amber-400 font-serif text-[18px]">★</span>
                  ))}
                </div>
                <blockquote className="font-serif italic text-base text-[#FAF9F6]/90 mb-6">
                  &bdquo;Bei unserer internationalen Expansion kam es zu marktkritischen Wettbewerbsprozessen. Hall & Partner verstand die kaufmännische Brisanz sofort und hielt uns den Rücken mit vollster Durchsetzungsstärke frei.&ldquo;
                </blockquote>
              </div>
              <div className="border-t border-[#FAF9F6]/10 pt-4 mt-auto">
                <span className="block font-sans text-xs uppercase tracking-widest font-bold">Helena Arndt</span>
                <span className="text-[10px] text-[#FAF9F6]/60 block font-mono">COO, Aevum Holding SA</span>
              </div>
            </div>

            {/* Testimonial Card 3 */}
            <div className="border border-[#FAF9F6]/15 bg-[#FAF9F6]/5 p-8 relative flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-amber-400 font-serif text-[18px]">★</span>
                  ))}
                </div>
                <blockquote className="font-serif italic text-base text-[#FAF9F6]/90 mb-6">
                  &bdquo;Die Krisen-Forensik im Zuge der internen Untersuchung verlief geräuschlos, hochprofessionell und ohne Reputationsschäden. Wir schätzen vor allem den direkten Draht zu den federführenden Partnern.&ldquo;
                </blockquote>
              </div>
              <div className="border-t border-[#FAF9F6]/10 pt-4 mt-auto">
                <span className="block font-sans text-xs uppercase tracking-widest font-bold">Klaus-Dieter Schmitt</span>
                <span className="text-[10px] text-[#FAF9F6]/60 block font-mono">Präsident des Beirats, Nexus Capital Europe</span>
              </div>
            </div>

          </div>

          {/* Elite Institutional Badges (References/Logos) */}
          <div className="border-t border-[#FAF9F6]/15 mt-16 pt-12">
            <span className="block text-center text-[10px] uppercase tracking-[0.25em] text-[#FAF9F6]/50 font-semibold mb-8">
              Anerkannt von führenden juristischen Publikationen
            </span>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center items-center">
              <div className="p-4 border border-[#FAF9F6]/10 bg-[#FAF9F6]/[0.02]">
                <span className="block font-serif text-sm tracking-widest font-bold text-[#FAF9F6]/80">CHAMBERS EUROPE</span>
                <span className="text-[9px] text-[#FAF9F6]/40 uppercase tracking-widest block mt-0.5">Recommended Firm 2026</span>
              </div>
              <div className="p-4 border border-[#FAF9F6]/10 bg-[#FAF9F6]/[0.02]">
                <span className="block font-serif text-sm tracking-widest font-bold text-[#FAF9F6]/80">HANDELSBLATT</span>
                <span className="text-[9px] text-[#FAF9F6]/40 uppercase tracking-widest block mt-0.5">Top-Wirtschaftskanzlei</span>
              </div>
              <div className="p-4 border border-[#FAF9F6]/10 bg-[#FAF9F6]/[0.02]">
                <span className="block font-serif text-sm tracking-widest font-bold text-[#FAF9F6]/80">LEGAL 500 DEUTSCHLAND</span>
                <span className="text-[9px] text-[#FAF9F6]/40 uppercase tracking-widest block mt-0.5">Leading Advisory Specialist</span>
              </div>
              <div className="p-4 border border-[#FAF9F6]/10 bg-[#FAF9F6]/[0.02]">
                <span className="block font-serif text-sm tracking-widest font-bold text-[#FAF9F6]/80">FOCUS SPEZIAL</span>
                <span className="text-[9px] text-[#FAF9F6]/40 uppercase tracking-widest block mt-0.5">Top-Kanzlei Wirtschaftsrecht</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 5: CALL-TO-ACTION (Form + Interactive Partner Finder) */}
      <section className="py-20 lg:py-28 bg-[#FAF9F6]" id="contact">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left side info block */}
            <div className="lg:col-span-4 space-y-8">
              <div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#7C1A32] font-semibold block mb-2">MANDATIERUNG</span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#1F1B1C] font-light leading-tight">
                  Erstgespräch & Vertrauensfrage
                </h2>
                <div className="w-12 h-[1.5px] bg-[#7C1A32] mt-4"></div>
              </div>

              <p className="text-xs sm:text-sm text-[#1F1B1C]/75 leading-relaxed font-sans">
                Ein erstes, vertrauliches Strategiegespräch dient der Erfassung Ihres Sachverhalts und der ersten rechtspolitischen Einschätzung. Senden Sie uns hier Ihren verschlüsselten Sachverhalt zu.
              </p>

              {/* Direct corporate details list mirroring footer/contact style */}
              <div className="space-y-4 pt-4 border-t border-[#7C1A32]/15 text-xs">
                
                <div className="flex items-start space-x-3.5">
                  <MapPin className="w-4 h-4 text-[#7C1A32] shrink-0 mt-0.5" />
                  <div>
                    <span className="block uppercase tracking-wider text-[10px] text-[#1F1B1C]/50 font-bold">Kanzleisitz</span>
                    <span className="text-[#1F1B1C]/90 font-medium block mt-0.5">Opernplatz 14, 60313 Frankfurt am Main</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Phone className="w-4 h-4 text-[#7C1A32] shrink-0 mt-0.5" />
                  <div>
                    <span className="block uppercase tracking-wider text-[10px] text-[#1F1B1C]/50 font-bold">Zentrale Rufnummer</span>
                    <button 
                      onClick={() => handleCopy("+4906998012040", "Rufnummer")}
                      className="text-[#1F1B1C]/90 font-mono hover:text-[#7C1A32] font-semibold block mt-0.5"
                    >
                      +49 (0) 69 980 120 40
                    </button>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Mail className="w-4 h-4 text-[#7C1A32] shrink-0 mt-0.5" />
                  <div>
                    <span className="block uppercase tracking-wider text-[10px] text-[#1F1B1C]/50 font-bold">Zentralruf Mandatsfragen</span>
                    <button 
                      onClick={() => handleCopy("beratung@hall-partner.de", "Zentralpostfach")}
                      className="text-[#1F1B1C]/90 font-mono hover:text-[#7C1A32] font-semibold block mt-0.5"
                    >
                      beratung@hall-partner.de
                    </button>
                  </div>
                </div>

              </div>

              {/* Secure note */}
              <div className="flex items-start space-x-2 bg-[#7C1A32]/[0.03] p-4 border border-[#7C1A32]/10 rounded-sm">
                <Shield className="w-4 h-4 text-[#7C1A32] shrink-0 mt-0.5" />
                <span className="text-[11px] text-[#1F1B1C]/75 leading-tight">
                  <strong>Strikte Verschlüsselung:</strong> Alle Datenübertragungen unterliegen dem anwaltlichen Berufsgeheimnis. Mandatsbegründungen bedürfen der ausdrücklichen Bestätigung.
                </span>
              </div>

            </div>

            {/* Right side interactive form with Dynamic Lead Attorney spotlight */}
            <div className="lg:col-span-8 bg-[#FAF9F6] border border-[#7C1A32]/15 p-6 sm:p-8 relative">
              
              {!formSubmitted ? (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  
                  {/* Grid for main inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-widest text-[#1F1B1C]/70 mb-1.5">
                        Name des Ansprechpartners <span className="text-[#7C1A32]">*</span>
                      </label>
                      <input 
                        type="text" 
                        required
                        placeholder="z.B. Dr. Alexander Becker"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-[#FAF9F6] border border-[#7C1A32]/25 focus:border-[#7C1A32] px-4 py-3 text-xs outline-none transition-colors rounded-none placeholder:text-[#1F1B1C]/35 font-sans"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-widest text-[#1F1B1C]/70 mb-1.5">
                        Geschäftliche E-Mail <span className="text-[#7C1A32]">*</span>
                      </label>
                      <input 
                        type="email" 
                        required
                        placeholder="becker@firma.de"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-[#FAF9F6] border border-[#7C1A32]/25 focus:border-[#7C1A32] px-4 py-3 text-xs outline-none transition-colors rounded-none placeholder:text-[#1F1B1C]/35 font-sans"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-widest text-[#1F1B1C]/70 mb-1.5">
                        Unternehmensbezeichnung
                      </label>
                      <input 
                        type="text" 
                        placeholder="z.B. Becker Holding AG"
                        value={formData.company}
                        onChange={(e) => setFormData({...formData, company: e.target.value})}
                        className="w-full bg-[#FAF9F6] border border-[#7C1A32]/25 focus:border-[#7C1A32] px-4 py-3 text-xs outline-none transition-colors rounded-none placeholder:text-[#1F1B1C]/35 font-sans"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-widest text-[#1F1B1C]/70 mb-1.5">
                        Schwerpunkt des Sachverhalts
                      </label>
                      <select 
                        value={formData.practice}
                        onChange={(e) => {
                          setFormData({...formData, practice: e.target.value});
                          setSelectedPracticeId(e.target.value);
                          triggerToast(`Partner-Fokus angepasst auf: ${PRACTICE_AREAS.find(p => p.id === e.target.value)?.title}`);
                        }}
                        className="w-full bg-[#FAF9F6] border border-[#7C1A32]/25 focus:border-[#7C1A32] px-3 py-3 text-xs outline-none transition-colors rounded-none font-sans cursor-pointer text-[#1F1B1C]"
                      >
                        <option value="corporate">M&A & Gesellschaftsrecht</option>
                        <option value="litigation">Arbitration & Konfliktlösung</option>
                        <option value="compliance">White Collar & Compliance</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-[#1F1B1C]/70 mb-1.5">
                      Kurze Beschreibung des Sachverhalts (Optional & vertraulich)
                    </label>
                    <textarea 
                      rows={4}
                      placeholder="Bitte skizzieren Sie kurz die Fragestellung oder das geplante Vorhaben..."
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full bg-[#FAF9F6] border border-[#7C1A32]/25 focus:border-[#7C1A32] px-4 py-3 text-xs outline-none transition-colors rounded-none placeholder:text-[#1F1B1C]/35 font-sans resize-none"
                    />
                  </div>

                  {/* DYNAMIC PARTNER SPOTLIGHT: Updates reactively based on practice select */}
                  <div className="bg-[#7C1A32]/[0.02] border border-[#7C1A32]/10 p-4 relative overflow-hidden transition-all duration-300">
                    <div className="absolute top-0 right-0 py-1 px-3.5 bg-[#FAF4F5] border-l border-b border-[#7C1A32]/10 text-[9px] font-mono font-bold uppercase text-[#7C1A32]">
                      Zuständiger Ansprechpartner
                    </div>

                    <div className="flex items-center space-x-3.5 pt-2">
                      <img 
                        src={selectedPractice.leadAttorney.imageUrl} 
                        alt={selectedPractice.leadAttorney.name}
                        className="w-12 h-12 grayscale object-cover border border-[#7C1A32]/20 shrink-0"
                      />
                      <div>
                        <span className="block text-[10px] text-[#7C1A32] font-semibold">{selectedPractice.leadAttorney.name}</span>
                        <span className="block text-[9px] text-[#1F1B1C]/50 mt-0.5">{selectedPractice.leadAttorney.role}</span>
                        <span className="block text-[9px] text-emerald-800 font-medium tracking-wide mt-0.5">
                          {selectedPractice.leadAttorney.sla}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Options */}
                  <div className="space-y-2.5 pt-2">
                    <label className="flex items-center space-x-2.5 text-xs select-none cursor-pointer">
                      <input 
                        type="checkbox"
                        checked={formData.ndaRequested}
                        onChange={(e) => setFormData({...formData, ndaRequested: e.target.checked})}
                        className="w-4 h-4 border-[#7C1A32]/25 focus:ring-0 accent-[#7C1A32]"
                      />
                      <span className="text-[#1F1B1C]/80 font-medium">Ich fordere vorab eine Vertraulichkeitsvereinbarung (NDA) an.</span>
                    </label>

                    <label className="flex items-center space-x-2.5 text-xs select-none cursor-pointer">
                      <input 
                        type="checkbox"
                        checked={formData.callbackRequested}
                        onChange={(e) => setFormData({...formData, callbackRequested: e.target.checked})}
                        className="w-4 h-4 border-[#7C1A32]/25 focus:ring-0 accent-[#7C1A32]"
                      />
                      <span className="text-[#1F1B1C]/80 font-medium">Ich bitte um telefonischen Rückruf (Zentraler Anrufbeantworter).</span>
                    </label>
                  </div>

                  {/* Form Trigger button */}
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-[#7C1A32] text-white hover:bg-[#500F1F] transition-colors py-4 uppercase font-bold tracking-widest text-xs flex items-center justify-center space-x-2 cursor-pointer disabled:bg-gray-400"
                  >
                    <span>{isSubmitting ? "Sichere Verschlüsselung läuft..." : "Mandatierungsanfrage absenden"}</span>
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

                  <h3 className="font-serif text-3xl font-light text-[#7C1A32]">Anfrage verschlüsselt empfangen</h3>
                  
                  <div className="max-w-md mx-auto bg-[#7C1A32]/[0.02] border border-[#7C1A32]/10 p-5 text-xs space-y-2.5 text-left font-sans">
                    <p className="font-bold text-[#1F1B1C]">Vielen Dank für Ihr Vertrauen, {formData.name}.</p>
                    <p className="text-[#1F1B1C]/85">
                      Ihre Angaben zum Schwerpunkt <strong>{selectedPractice.title}</strong> wurden an das direkte Postfach von <strong>{selectedPractice.leadAttorney.name}</strong> übermittelt.
                    </p>
                    <p className="text-[#1F1B1C]/70 italic mt-2 text-[11px]">
                      Hinterlegte Zusage: {selectedPractice.leadAttorney.sla}
                    </p>
                  </div>

                  <button 
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        company: "",
                        practice: "corporate",
                        message: "",
                        ndaRequested: false,
                        callbackRequested: true
                      });
                    }}
                    className="border border-[#7C1A32]/40 text-[#7C1A32] hover:bg-[#7C1A32]/5 transition-colors uppercase py-2.5 px-6 tracking-wider text-[11px] font-semibold"
                  >
                    Weitere Anfrage stellen
                  </button>
                </motion.div>
              )}

            </div>

          </div>

        </div>
      </section>

      {/* FOOTER AREA (Simple, humble, premium legal text as requested) */}
      <footer className="bg-[#1F1B1C] text-[#FAF9F6]/85 py-16 border-t border-[#7C1A32]/20 text-xs">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            
            {/* Branding Column */}
            <div className="md:col-span-2 space-y-4">
              <div className="inline-flex items-center space-x-3.5">
                <div className="border border-[#FAF9F6] p-1.5 text-center leading-none tracking-widest text-[#FAF9F6] font-serif text-[10px]">
                  <span>H a l l</span>
                </div>
                <span className="font-serif text-base tracking-widest uppercase">HALL & PARTNER</span>
              </div>
              <p className="text-[#FAF9F6]/60 text-[11px] leading-relaxed max-w-sm">
                Partnerschaft von Rechtsanwälten mbB • Eingetragen im Partnerschaftsregister des Amtsgerichts Frankfurt am Main unter PR 9924.
              </p>
            </div>

            {/* Navigation Column */}
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-[#FAF9F6]/50 font-bold mb-3.5">ZUGANG</span>
              <ul className="space-y-2 font-mono text-[11px]">
                <li><a href="#about" className="hover:text-white hover:underline transition-colors">Über die Kanzlei</a></li>
                <li><a href="#expertise" className="hover:text-white hover:underline transition-colors">Beratungsfelder</a></li>
                <li><a href="#proof" className="hover:text-white hover:underline transition-colors">Erfolge & Kanzlei-Zahlen</a></li>
                <li><a href="#contact" className="hover:text-white hover:underline transition-colors">Standort Frankfurt</a></li>
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-[#FAF9F6]/50 font-bold mb-3.5">RECHTLICHES</span>
              <ul className="space-y-2 font-mono text-[11px] text-[#FAF9F6]/65">
                <li><a href="#" className="hover:text-white transition-colors">Impressum</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Datenschutzbestimmungen</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Berufsrechtliche Hinweise</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Geldwäscheprävention (GwG)</a></li>
              </ul>
            </div>

          </div>

          {/* Lower Copyright line mirroring clean legal footers */}
          <div className="border-t border-[#FAF9F6]/10 pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] text-[#FAF9F6]/45 font-mono gap-4">
            <span>© 2026 Hall & Partner mbB. Alle Rechte vorbehalten.</span>
            <span>Konzipiert nach berufsrechtlichen Vorgaben der Bundesrechtsanwaltskammer.</span>
          </div>

        </div>
      </footer>

    </div>
  );
}
