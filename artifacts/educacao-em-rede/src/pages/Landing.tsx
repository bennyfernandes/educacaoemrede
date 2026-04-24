import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import {
  Menu,
  X,
  BookOpen,
  Users,
  Target,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Mail,
  Phone,
  Heart,
  Sparkles,
  Quote,
  Instagram,
  Linkedin,
  Facebook,
  Play
} from "lucide-react";

import logoUrl from "@assets/WhatsApp_Image_2026-04-23_at_13.16.32_1777051730825.jpeg";
import heroImg from "@/assets/hero.png";
import instImg from "@/assets/institutional.png";
import prog1Img from "@/assets/program-1.png";
import prog2Img from "@/assets/program-2.png";
import prog3Img from "@/assets/program-3.png";
import prog4Img from "@/assets/program-4.png";
import test1Img from "@/assets/testimonial-1.png";
import test2Img from "@/assets/testimonial-2.png";
import test3Img from "@/assets/testimonial-3.png";
import gal1Img from "@/assets/gallery-1.png";
import gal2Img from "@/assets/gallery-2.png";
import gal3Img from "@/assets/gallery-3.png";
import gal4Img from "@/assets/gallery-4.png";
import gal5Img from "@/assets/gallery-5.png";

// Generated images
import faqStudentImg from "@/assets/faq-student.png";
import news1Img from "@/assets/news-1.png";
import news2Img from "@/assets/news-2.png";
import news3Img from "@/assets/news-3.png";
import classroomImg from "@/assets/classroom.png";
import computerLabImg from "@/assets/computer-lab.png";
import collabSpaceImg from "@/assets/collab-space.png";
import libraryImg from "@/assets/library.png";
import highlightImg from "@/assets/highlight.png";
import ctaImageImg from "@/assets/cta-image.png";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const campusTabs = [
  { id: "salas", title: "Salas de Aula", img: classroomImg, desc: "Ambientes modernos e equipados para o melhor aprendizado, estimulando a troca de conhecimento." },
  { id: "labs", title: "Laboratórios", img: computerLabImg, desc: "Estrutura tecnológica completa para as formações práticas e desenvolvimento de habilidades digitais." },
  { id: "colab", title: "Espaços Colaborativos", img: collabSpaceImg, desc: "Áreas pensadas para networking, estudos em grupo e desenvolvimento de projetos em equipe." },
  { id: "biblio", title: "Biblioteca", img: libraryImg, desc: "Acervo atualizado e ambiente silencioso perfeito para concentração e pesquisa aprofundada." }
];

export default function Landing() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeCampusTab, setActiveCampusTab] = useState(campusTabs[0]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-foreground selection:bg-primary/20 selection:text-primary overflow-x-hidden">
      {/* HEADER - PILL NAV */}
      <div className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 pt-4 pointer-events-none">
        <header
          className={`mx-auto max-w-5xl rounded-full transition-all duration-300 pointer-events-auto ${
            isScrolled ? "bg-white/95 backdrop-blur-md shadow-md py-3 px-6" : "bg-white/90 backdrop-blur-sm shadow-sm py-4 px-6"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo("início")}>
              <img src={logoUrl} alt="Educação em Rede Logo" className="h-8 w-auto rounded-sm object-contain" />
            </div>

            <nav className="hidden lg:flex items-center gap-6">
              {["Início", "Sobre", "Programas", "Notícias", "Contato"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollTo(item.toLowerCase())}
                  className="text-sm font-semibold text-gray-700 hover:text-primary transition-colors"
                >
                  {item}
                </button>
              ))}
            </nav>

            <div className="hidden lg:block">
              <Button className="bg-accent hover:bg-accent/90 text-white rounded-full px-6 font-bold shadow-sm transition-all active:scale-95 h-10 text-sm">
                Fale com um consultor
              </Button>
            </div>

            <button
              className="lg:hidden p-2 text-gray-600"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </header>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="lg:hidden absolute top-full left-4 right-4 mt-2 bg-white rounded-2xl shadow-xl py-4 px-4 flex flex-col gap-2 pointer-events-auto border border-gray-100"
            >
              {["Início", "Sobre", "Programas", "Notícias", "Contato"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollTo(item.toLowerCase())}
                  className="text-left text-base font-bold text-gray-800 py-3 px-4 hover:bg-gray-50 rounded-xl transition-colors"
                >
                  {item}
                </button>
              ))}
              <Button className="w-full bg-accent hover:bg-accent/90 text-white mt-2 rounded-full h-12 text-base font-bold">
                Fale com um consultor
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <main>
        {/* HERO ROUNDED CARD */}
        <section id="início" className="pt-28 pb-12 md:pt-36 px-4 md:px-6">
          <div className="container mx-auto">
            <div className="bg-gradient-to-br from-primary via-[#1E40AF] to-secondary rounded-[32px] md:rounded-[40px] overflow-hidden relative shadow-2xl pt-16 md:pt-24 px-6 md:px-12 flex flex-col items-center text-center">
              
              {/* Background decorative elements */}
              <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-white/10 blur-[100px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/20 blur-[120px]"></div>
              </div>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                className="relative z-10 max-w-3xl mx-auto flex flex-col items-center"
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-sm font-bold mb-8">
                  <Sparkles size={16} className="text-secondary" />
                  Educação que transforma
                </div>
                
                <h1 className="text-4xl md:text-5xl lg:text-[64px] font-bold font-heading text-white leading-[1.1] mb-6 tracking-tight">
                  Transformamos aprendizado em <span className="relative inline-block text-white">
                    oportunidades reais
                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-accent" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="6" strokeLinecap="round" fill="transparent"/></svg>
                  </span>
                </h1>
                
                <p className="text-lg md:text-xl text-blue-50 mb-10 leading-relaxed font-medium max-w-2xl">
                  Conectamos pessoas ao conhecimento e ao mercado por meio de formações acessíveis, práticas e acompanhadas.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 mb-16 md:mb-20">
                  <Button size="lg" className="bg-accent hover:bg-accent/90 text-white rounded-full px-8 h-14 text-base font-bold shadow-[0_8px_20px_rgba(249,115,22,0.3)] hover:-translate-y-1 active:scale-95 transition-all duration-200">
                    Quero começar
                  </Button>
                  <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base font-bold border-white/30 text-white hover:bg-white/10 transition-all hover:-translate-y-1 active:scale-95 duration-200 bg-white/5 backdrop-blur-sm">
                    Falar com um consultor
                  </Button>
                </div>
              </motion.div>

              {/* Hero Image Inside Card */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative z-10 w-[95%] max-w-4xl mx-auto rounded-t-[24px] md:rounded-t-[32px] overflow-hidden shadow-2xl border-4 border-b-0 border-white/20 mt-auto"
              >
                <img src={heroImg} alt="Estudantes em ambiente de aprendizado" className="w-full h-auto object-cover aspect-[16/7] md:aspect-[16/7]" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* FLOATING STATS STRIP */}
        <section className="relative -mt-8 z-20 pb-16">
          <div className="container mx-auto px-4 md:px-12">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {[
                { num: "+5.000", label: "Alunos impactados", icon: Users, color: "text-primary bg-blue-50" },
                { num: "+100", label: "Cursos e formações", icon: BookOpen, color: "text-secondary bg-green-50" },
                { num: "+30", label: "Parceiros ativos", icon: Target, color: "text-accent bg-orange-50" },
                { num: "+20", label: "Cidades atendidas", icon: MapPin, color: "text-primary bg-blue-50" }
              ].map((stat, i) => (
                <div key={i} className="bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.06)] p-6 flex flex-col items-center text-center hover:-translate-y-1 transition-transform border border-gray-50">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${stat.color}`}>
                    <stat.icon size={24} />
                  </div>
                  <p className="text-2xl md:text-3xl font-bold font-heading text-[#0F172A] mb-1">{stat.num}</p>
                  <p className="text-sm font-bold text-gray-500">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* SOBRE O INSTITUTO */}
        <section id="sobre" className="py-20 bg-[#F8FAFC]">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
              >
                <motion.span variants={fadeIn} className="text-primary font-bold uppercase tracking-wider text-xs mb-3 block">
                  Sobre Nós
                </motion.span>
                <motion.h2 variants={fadeIn} className="text-3xl md:text-[40px] font-bold font-heading text-[#0F172A] mb-6 leading-tight">
                  Educação que <span className="text-primary underline decoration-4 underline-offset-4">conecta</span>, apoia e transforma
                </motion.h2>
                <motion.p variants={fadeIn} className="text-lg text-gray-600 mb-8 leading-relaxed font-medium">
                  O Instituto Educação em Rede nasceu para tornar a educação acessível, inclusiva e transformadora. Atuamos como uma ponte entre pessoas e oportunidades, oferecendo formação de qualidade e apoio durante toda a jornada de aprendizado.
                </motion.p>
                
                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  {[
                    "Aprendizado acessível",
                    "Metodologia prática",
                    "Suporte constante",
                    "Compromisso social"
                  ].map((item, i) => (
                    <motion.div key={i} variants={fadeIn} className="flex items-center gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-primary">
                        <CheckCircle2 size={14} />
                      </div>
                      <span className="text-[#0F172A] font-bold">{item}</span>
                    </motion.div>
                  ))}
                </div>
                
                <motion.div variants={fadeIn}>
                  <Button className="bg-[#0F172A] hover:bg-[#1E293B] text-white rounded-full px-8 h-12 font-bold shadow-md">
                    Conheça nossa história
                  </Button>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="rounded-[32px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
                  <img src={instImg} alt="Mentoria e colaboração" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white px-6 py-5 rounded-2xl shadow-xl flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                    <Target size={24} />
                  </div>
                  <div>
                    <span className="block text-2xl font-bold text-[#0F172A] font-heading">10+</span>
                    <span className="text-sm font-bold text-gray-500">Anos de impacto</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* NOSSOS PILARES (Alternating bg cards) */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-primary font-bold uppercase tracking-wider text-xs mb-3 block">
                Nossos Pilares
              </span>
              <h2 className="text-3xl md:text-[40px] font-bold font-heading text-[#0F172A]">
                O que guia o nosso trabalho
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: BookOpen, title: "Educação Acessível", desc: "Formação para todos, com linguagem simples e prática.", color: "text-primary bg-primary/10", cardBg: "bg-white border border-gray-100" },
                { icon: Target, title: "Formação com Propósito", desc: "Conteúdos alinhados às demandas do mercado e da vida real.", color: "text-accent bg-accent/10", cardBg: "bg-blue-50/50 border border-transparent" },
                { icon: Users, title: "Acompanhamento", desc: "Suporte contínuo para você não estar sozinho.", color: "text-secondary bg-secondary/10", cardBg: "bg-white border border-gray-100" },
                { icon: Heart, title: "Impacto Social", desc: "Compromisso com comunidades e com a educação.", color: "text-primary bg-primary/10", cardBg: "bg-blue-50/50 border border-transparent" }
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`${feature.cardBg} p-8 rounded-[24px] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${feature.color}`}>
                    <feature.icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-[#0F172A] mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed font-medium">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* PROGRAMAS - BENTO GRID */}
        <section id="programas" className="py-20 md:py-28 bg-[#F8FAFC]">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
              <div className="max-w-2xl">
                <span className="text-primary font-bold uppercase tracking-wider text-xs mb-3 block">
                  Nossos Programas
                </span>
                <h2 className="text-3xl md:text-[40px] font-bold font-heading text-[#0F172A] leading-tight">
                  Formações para todas as fases
                </h2>
              </div>
              <Button variant="outline" className="rounded-full px-6 border-gray-300 text-[#0F172A] font-bold hover:bg-gray-100">
                Ver todos os cursos
              </Button>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Large Hero Card (Spans 2 columns on lg) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-2 relative rounded-[32px] overflow-hidden group shadow-lg bg-gradient-to-br from-[#0F172A] to-primary"
              >
                <div className="absolute inset-0 opacity-40 mix-blend-overlay transition-opacity duration-700 group-hover:opacity-50">
                  <img src={prog1Img} alt="Formação Inicial" className="w-full h-full object-cover" />
                </div>
                <div className="relative z-10 p-8 md:p-12 h-full flex flex-col min-h-[400px]">
                  <div className="mb-auto">
                    <span className="inline-block bg-primary text-white rounded-full px-3 py-1 text-xs font-bold mb-4">
                      Em alta
                    </span>
                    <h3 className="text-3xl md:text-4xl font-bold font-heading text-white mb-4">Formação Inicial</h3>
                    <p className="text-white/80 font-medium text-lg max-w-md mb-8">
                      Cursos fundamentais para quem está começando ou quer mudar de carreira.
                    </p>
                  </div>
                  <Link href="#" className="inline-flex items-center text-white font-bold bg-white/20 w-fit px-6 py-3 rounded-full hover:bg-white/30 backdrop-blur-sm transition-colors">
                    Saiba mais <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </motion.div>

              {/* Smaller Cards */}
              <div className="grid gap-6 lg:col-span-1 lg:grid-rows-2">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="bg-white rounded-[24px] p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col"
                >
                  <span className="inline-block bg-[#0F172A] text-white rounded-md px-3 py-1 text-xs font-bold w-fit mb-4">Presencial</span>
                  <h3 className="text-xl font-bold font-heading text-[#0F172A] mb-2">Formação Profissional</h3>
                  <p className="text-gray-600 font-medium text-sm mb-6 flex-grow">Aprenda habilidades práticas com mentores e mercado.</p>
                  <Link href="#" className="inline-flex items-center text-primary font-bold text-sm hover:underline">
                    Saiba mais <ArrowRight className="ml-1 w-3 h-3" />
                  </Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="bg-white rounded-[24px] p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col"
                >
                  <span className="inline-block bg-secondary text-white rounded-md px-3 py-1 text-xs font-bold w-fit mb-4">Online</span>
                  <h3 className="text-xl font-bold font-heading text-[#0F172A] mb-2">Formação Tecnológica</h3>
                  <p className="text-gray-600 font-medium text-sm mb-6 flex-grow">Domine ferramentas digitais e a nova economia.</p>
                  <Link href="#" className="inline-flex items-center text-primary font-bold text-sm hover:underline">
                    Saiba mais <ArrowRight className="ml-1 w-3 h-3" />
                  </Link>
                </motion.div>
              </div>

              {/* Fourth card spanning full width below if needed, or part of a 2x2. Let's add it below */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="lg:col-span-3 bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col md:flex-row group"
              >
                <div className="md:w-2/5 relative overflow-hidden">
                  <img src={prog4Img} alt="Formação Cidadã" className="w-full h-full object-cover min-h-[250px] transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="md:w-3/5 p-8 md:p-10 flex flex-col justify-center">
                  <span className="inline-block bg-accent text-white rounded-md px-3 py-1 text-xs font-bold w-fit mb-4">Novo</span>
                  <h3 className="text-2xl font-bold font-heading text-[#0F172A] mb-3">Formação Cidadã</h3>
                  <p className="text-gray-600 font-medium mb-6 max-w-lg">Conteúdos essenciais sobre cidadania, direitos, finanças pessoais e protagonismo social para uma vida mais autônoma.</p>
                  <Link href="#" className="inline-flex items-center text-primary font-bold hover:underline">
                    Saiba mais <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* COMO FUNCIONA (PROCESSO) */}
        <section className="py-20 md:py-28 bg-white relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
              <span className="text-secondary font-bold uppercase tracking-wider text-xs mb-3 block">
                Passo a Passo
              </span>
              <h2 className="text-3xl md:text-[40px] font-bold font-heading text-[#0F172A]">
                Um caminho simples para transformar sua vida
              </h2>
            </div>

            <div className="grid md:grid-cols-4 gap-10 md:gap-6 relative">
              {/* Desktop connecting line */}
              <div className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-[2px] border-t-2 border-dashed border-gray-200 z-0"></div>

              {[
                { step: "01", title: "Escolha", desc: "Encontre o curso ideal.", color: "text-primary bg-blue-50 ring-white" },
                { step: "02", title: "Matricule-se", desc: "Inscrição descomplicada.", color: "text-secondary bg-green-50 ring-white" },
                { step: "03", title: "Aprenda", desc: "Apoio durante a jornada.", color: "text-accent bg-orange-50 ring-white" },
                { step: "04", title: "Aplique", desc: "Novas oportunidades.", color: "text-primary bg-blue-50 ring-white" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative z-10 flex flex-col items-center text-center"
                >
                  <div className={`w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold font-heading mb-6 ring-8 ${item.color}`}>
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-[#0F172A] mb-3">{item.title}</h3>
                  <p className="text-gray-500 font-medium">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CAMPUS LIFE / NOSSAS UNIDADES (TABBED) */}
        <section className="py-20 md:py-28 bg-[#0F172A] text-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-secondary font-bold uppercase tracking-wider text-xs mb-3 block">
                Nossas Unidades
              </span>
              <h2 className="text-3xl md:text-[40px] font-bold font-heading text-white">
                Conheça nossos espaços
              </h2>
            </div>

            {/* Tab Nav */}
            <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-10">
              {campusTabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCampusTab(tab)}
                  className={`px-6 py-3 rounded-full font-bold text-sm transition-all ${
                    activeCampusTab.id === tab.id 
                      ? "bg-primary text-white" 
                      : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
                  }`}
                >
                  {tab.title}
                </button>
              ))}
            </div>

            {/* Active Content */}
            <div className="grid lg:grid-cols-12 gap-8 items-center mb-8">
              <div className="lg:col-span-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCampusTab.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.4 }}
                    className="rounded-[32px] overflow-hidden aspect-[16/9] shadow-2xl relative"
                  >
                    <img src={activeCampusTab.img} alt={activeCampusTab.title} className="w-full h-full object-cover" />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="lg:col-span-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCampusTab.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className="bg-white/5 p-8 rounded-[32px] border border-white/10"
                  >
                    <h3 className="text-2xl font-bold font-heading mb-4">{activeCampusTab.title}</h3>
                    <p className="text-white/70 font-medium leading-relaxed mb-6">
                      {activeCampusTab.desc}
                    </p>
                    <Button variant="link" className="text-white p-0 h-auto font-bold group">
                      Fazer tour virtual <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Thumbnail row */}
            <div className="grid grid-cols-4 gap-4">
              {campusTabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCampusTab(tab)}
                  className={`relative rounded-2xl overflow-hidden aspect-[16/9] transition-all border-2 ${
                    activeCampusTab.id === tab.id ? "border-primary scale-105 z-10 shadow-lg" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={tab.img} alt={tab.title} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* BIG HIGHLIGHT SECTION */}
        <section className="relative h-[600px] w-full bg-[#1E3A8A] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img src={highlightImg} alt="Metodologia em ação" className="w-full h-full object-cover opacity-50 mix-blend-overlay" />
          </div>
          <div className="relative z-10 flex flex-col items-center text-center px-4">
            <button className="w-24 h-24 rounded-full bg-accent text-white flex items-center justify-center mb-8 hover:scale-110 transition-transform shadow-[0_0_40px_rgba(249,115,22,0.5)]">
              <Play size={32} className="ml-2" fill="currentColor" />
            </button>
            <h2 className="text-4xl md:text-6xl font-bold font-heading text-white max-w-3xl leading-tight">
              Conheça nossa metodologia em ação
            </h2>
          </div>
        </section>

        {/* DEPOIMENTOS (Cleaner Grid) */}
        <section className="py-20 md:py-28 bg-[#F8FAFC]">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-primary font-bold uppercase tracking-wider text-xs mb-3 block">
                Depoimentos
              </span>
              <h2 className="text-3xl md:text-[40px] font-bold font-heading text-[#0F172A]">
                O que nossos alunos dizem
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { name: "Mariana Silva", role: "Formação Inicial", img: test1Img, text: "O suporte dos professores fez toda a diferença. Hoje me sinto muito mais confiante para o mercado." },
                { name: "Carlos Mendes", role: "Formação Tecnológica", img: test2Img, text: "A metodologia prática me permitiu aplicar o que aprendi no meu trabalho no dia seguinte." },
                { name: "Ana Beatriz", role: "Formação Profissional", img: test3Img, text: "Encontrei não apenas um curso, mas uma rede de apoio incrível que impulsionou minha carreira." }
              ].map((test, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-8 rounded-[24px] shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col"
                >
                  <Quote className="text-blue-100 w-10 h-10 mb-4" />
                  <p className="text-[#0F172A] text-lg font-medium leading-relaxed mb-8 flex-grow">"{test.text}"</p>
                  <div className="flex items-center gap-4 mt-auto">
                    <img src={test.img} alt={test.name} className="w-12 h-12 rounded-full object-cover" />
                    <div>
                      <h4 className="font-bold text-[#0F172A] text-sm">{test.name}</h4>
                      <p className="text-xs text-gray-500 font-bold">{test.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* GALERIA (Masonry style grouped layout) */}
        <section className="py-20 md:py-28 bg-white overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-secondary font-bold uppercase tracking-wider text-xs mb-3 block">
                Galeria
              </span>
              <h2 className="text-3xl md:text-[40px] font-bold font-heading text-[#0F172A]">
                Momentos que inspiram
              </h2>
            </div>
            
            <div className="flex flex-col md:flex-row gap-4 h-auto md:h-[500px]">
              <div className="md:w-1/4 flex flex-col gap-4">
                <img src={gal1Img} alt="Galeria" className="w-full h-[240px] object-cover rounded-[24px]" />
                <img src={gal2Img} alt="Galeria" className="w-full h-[244px] object-cover rounded-[24px]" />
              </div>
              <div className="md:w-1/2">
                <img src={gal3Img} alt="Galeria" className="w-full h-[500px] object-cover rounded-[32px]" />
              </div>
              <div className="md:w-1/4 flex flex-col gap-4">
                <img src={gal4Img} alt="Galeria" className="w-full h-[244px] object-cover rounded-[24px]" />
                <img src={gal5Img} alt="Galeria" className="w-full h-[240px] object-cover rounded-[24px]" />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 md:py-28 bg-[#F8FAFC]">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
              >
                <motion.span variants={fadeIn} className="text-primary font-bold uppercase tracking-wider text-xs mb-3 block">
                  Dúvidas Frequentes
                </motion.span>
                <motion.h2 variants={fadeIn} className="text-3xl md:text-[40px] font-bold font-heading text-[#0F172A] mb-8">
                  Respondemos às suas perguntas
                </motion.h2>

                <Accordion type="single" collapsible className="w-full space-y-4">
                  {[
                    { q: "Não tenho experiência, posso participar?", a: "Sim! Nossos programas são desenvolvidos para acolher desde iniciantes até pessoas que buscam aprofundamento." },
                    { q: "Os cursos são presenciais ou online?", a: "Oferecemos formatos híbridos, presenciais e totalmente online, dependendo do programa escolhido." },
                    { q: "Recebo certificado ao final do curso?", a: "Sim, todos os nossos programas emitem certificado de conclusão reconhecido pelo mercado." },
                    { q: "Tem algum custo para participar?", a: "Temos programas gratuitos com foco em impacto social e programas pagos com valores acessíveis." }
                  ].map((faq, i) => (
                    <AccordionItem key={i} value={`item-${i}`} className="bg-white rounded-[20px] px-6 border border-gray-100 shadow-sm">
                      <AccordionTrigger className="text-left font-bold text-[#0F172A] hover:text-primary hover:no-underline py-5 text-lg">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-600 font-medium leading-relaxed pb-5 text-base">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative hidden lg:block"
              >
                <div className="rounded-[32px] overflow-hidden shadow-xl aspect-[3/4] relative">
                  <img src={faqStudentImg} alt="Estudante" className="w-full h-full object-cover" />
                  <div className="absolute bottom-10 left-[-20px] bg-white rounded-2xl p-4 shadow-xl flex items-center gap-3 max-w-[200px]">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-secondary">
                      <MessageCircleIcon />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500">Suporte 24/7</p>
                      <p className="text-sm font-bold text-[#0F172A]">Estamos aqui!</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* NOTÍCIAS E EVENTOS */}
        <section id="notícias" className="py-20 md:py-28 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
              <div className="max-w-2xl">
                <span className="text-primary font-bold uppercase tracking-wider text-xs mb-3 block">
                  Notícias e Eventos
                </span>
                <h2 className="text-3xl md:text-[40px] font-bold font-heading text-[#0F172A] leading-tight">
                  Fique atualizado
                </h2>
              </div>
              <Button variant="outline" className="rounded-full px-6 border-gray-300 text-[#0F172A] font-bold">
                Ver todas
              </Button>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { img: news1Img, date: "12 Mar, 2026", title: "Novo curso de Produtividade Digital", desc: "Aprenda a dominar as principais ferramentas para otimizar sua rotina profissional." },
                { img: news2Img, date: "05 Mar, 2026", title: "Parceria com Prefeitura e Comércio", desc: "Acordo visa ampliar a oferta de vagas e conectar alunos diretamente ao comércio local." },
                { img: news3Img, date: "28 Fev, 2026", title: "Novas vagas abertas para alunos", desc: "Mais de 50 vagas de emprego foram abertas exclusivamente para nossa rede." }
              ].map((news, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-[24px] overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 border border-gray-100 flex flex-col group cursor-pointer"
                >
                  <div className="aspect-[16/10] overflow-hidden relative m-3 rounded-[16px]">
                    <img src={news.img} alt={news.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute top-3 left-3 bg-white px-3 py-1 rounded-full text-xs font-bold text-[#0F172A] shadow-sm">
                      {news.date}
                    </div>
                  </div>
                  <div className="p-5 pt-2 flex-grow flex flex-col">
                    <h3 className="text-xl font-bold font-heading text-[#0F172A] mb-2 line-clamp-2 group-hover:text-primary transition-colors">{news.title}</h3>
                    <p className="text-gray-500 mb-4 flex-grow font-medium text-sm line-clamp-2">{news.desc}</p>
                    <div className="inline-flex items-center text-[#0F172A] font-bold text-sm">
                      Ler mais <ArrowRight className="ml-1 w-4 h-4" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA - ROUNDED CARD */}
        <section className="py-10 pb-20 bg-[#F8FAFC]">
          <div className="container mx-auto px-4 md:px-6">
            <div className="bg-gradient-to-br from-primary via-[#1E40AF] to-secondary rounded-[40px] overflow-hidden relative shadow-2xl">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIvPjwvc3ZnPg==')] opacity-30"></div>
              
              <div className="grid lg:grid-cols-2 gap-8 items-center p-10 md:p-16 relative z-10">
                <div className="text-white">
                  <h2 className="text-4xl md:text-[52px] font-bold font-heading mb-6 leading-tight">
                    Comece sua jornada acadêmica hoje
                  </h2>
                  <p className="text-lg mb-10 text-white/90 font-medium max-w-md">
                    Junte-se a nós e abra portas para o seu futuro com educação de qualidade e apoio contínuo.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button size="lg" className="bg-accent hover:bg-accent/90 text-white rounded-full px-8 h-14 text-base font-bold shadow-lg hover:-translate-y-1 active:scale-95 transition-all">
                      Começar agora
                    </Button>
                    <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base font-bold border-white/30 text-white hover:bg-white/10 transition-all hover:-translate-y-1 active:scale-95">
                      Falar com consultor
                    </Button>
                  </div>
                </div>
                
                <div className="hidden lg:block relative">
                  <img src={ctaImageImg} alt="Estudantes" className="rounded-[24px] shadow-2xl transform rotate-2 w-full object-cover aspect-[4/3] border-4 border-white/20" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* GIANT WORDMARK */}
        <section className="bg-[#0F172A] pt-16 pb-8 overflow-hidden flex justify-center">
          <h1 className="text-[10vw] font-black tracking-tighter whitespace-nowrap leading-none bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent opacity-90 select-none">
            EDUCAÇÃO EM REDE
          </h1>
        </section>

      </main>

      {/* FOOTER */}
      <footer id="contato" className="bg-[#0F172A] text-gray-400 pt-16 pb-8 border-t border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
            <div className="lg:col-span-2">
              <img src={logoUrl} alt="Educação em Rede Logo" className="h-10 w-auto rounded-sm mb-6 object-contain brightness-0 invert opacity-90" />
              <p className="mb-8 font-medium leading-relaxed max-w-sm text-gray-400">
                Conectando pessoas ao conhecimento e ao mercado por meio de formações acessíveis, práticas e acompanhadas.
              </p>
              <div className="flex items-center gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 hover:text-white transition-colors">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 hover:text-white transition-colors">
                  <Linkedin size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 hover:text-white transition-colors">
                  <Facebook size={18} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 font-heading text-lg">Instituto</h4>
              <ul className="space-y-4 font-medium">
                <li><Link href="#" className="hover:text-white transition-colors">Sobre nós</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Metodologia</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Depoimentos</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Carreiras</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 font-heading text-lg">Programas</h4>
              <ul className="space-y-4 font-medium">
                <li><Link href="#" className="hover:text-white transition-colors">Formação Inicial</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Formação Profissional</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Formação Tecnológica</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Formação Cidadã</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 font-heading text-lg">Contato</h4>
              <ul className="space-y-4 font-medium">
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-primary"><Phone size={14} /></div>
                  <span>(11) 99999-9999</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-secondary"><Mail size={14} /></div>
                  <span>contato@educacaoemrede.org</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-accent flex-shrink-0 mt-1"><MapPin size={14} /></div>
                  <span>Av. Paulista, 1000<br/>São Paulo - SP</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 font-medium text-sm text-gray-500">
            <p>&copy; 2026 Instituto Educação em Rede. Todos os direitos reservados.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-white">Termos de Uso</Link>
              <Link href="#" className="hover:text-white">Política de Privacidade</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function MessageCircleIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    </svg>
  );
}