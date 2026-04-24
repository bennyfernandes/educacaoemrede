import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import {
  Menu,
  X,
  BookOpen,
  Users,
  Clock,
  Target,
  Compass,
  Briefcase,
  ChevronRight,
  ArrowRight,
  GraduationCap,
  Calendar,
  CheckCircle2,
  MapPin,
  Mail,
  Phone,
  Heart,
  Sparkles,
  Quote,
  Instagram,
  Linkedin,
  Facebook
} from "lucide-react";

import logoUrl from "@assets/WhatsApp_Image_2026-04-23_at_13.16.32_1777050749182.jpeg";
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
import gal6Img from "@/assets/gallery-6.png";

// Generated images
import faqStudentImg from "@/assets/faq-student.png";
import news1Img from "@/assets/news-1.png";
import news2Img from "@/assets/news-2.png";
import news3Img from "@/assets/news-3.png";
import ctaGroupImg from "@/assets/cta-group.png";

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

export default function Landing() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20 selection:text-primary overflow-x-hidden">
      {/* HEADER */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-3" : "bg-white py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo("início")}>
            <img src={logoUrl} alt="Educação em Rede Logo" className="h-10 w-auto rounded-sm object-contain" />
          </div>

          <nav className="hidden lg:flex items-center gap-8">
            {["Início", "Sobre", "Programas", "Notícias", "Contato"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button className="bg-accent hover:bg-accent/90 text-white rounded-full px-6 font-medium shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 active:scale-95">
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

        {/* MOBILE MENU */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-lg py-4 px-4 flex flex-col gap-4">
            {["Início", "Sobre", "Programas", "Notícias", "Contato"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-left text-base font-medium text-gray-700 py-2"
              >
                {item}
              </button>
            ))}
            <Button className="w-full bg-accent hover:bg-accent/90 text-white mt-2 rounded-full">
              Fale com um consultor
            </Button>
          </div>
        )}
      </header>

      <main>
        {/* HERO */}
        <section id="início" className="pt-32 pb-24 md:pt-40 md:pb-32 relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] to-[#F1F5F9]">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMCwwLDAsMC4wMykiLz48L3N2Zz4=')] opacity-60"></div>
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-blue-100/50 via-[hsl(var(--brand-purple))]/10 to-transparent -z-10 rounded-full blur-3xl opacity-70" />
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="max-w-2xl"
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white shadow-sm border border-gray-100 text-[hsl(var(--brand-purple))] text-sm font-semibold mb-6">
                  <Sparkles size={16} />
                  Educação que transforma
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-[64px] font-bold font-heading text-[#0F172A] leading-[1.1] mb-6 tracking-tight">
                  Transformamos <span className="text-primary">aprendizado</span> em <span className="text-accent relative inline-block">oportunidades reais<svg className="absolute w-full h-3 -bottom-2 left-0 text-accent/30" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="transparent"/></svg></span>
                </h1>
                <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed font-medium max-w-xl">
                  Conectamos pessoas ao conhecimento e ao mercado por meio de formações acessíveis, práticas e acompanhadas.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-accent hover:bg-accent/90 text-white rounded-full px-8 h-14 text-base font-semibold shadow-[0_8px_30px_rgba(249,115,22,0.3)] hover:-translate-y-1 active:scale-95 transition-all duration-200">
                    Quero começar
                  </Button>
                  <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base font-semibold border-gray-200 text-[#0F172A] hover:bg-gray-50 transition-all hover:-translate-y-1 active:scale-95 duration-200">
                    Falar com um consultor
                  </Button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative lg:pl-10"
              >
                <div className="relative rounded-[32px] overflow-hidden shadow-[var(--sombra-2)] aspect-[4/3] md:aspect-[4/4] lg:aspect-[4/4.5] group">
                  <img src={heroImg} alt="Estudantes colaborando" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/40 to-transparent" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SOCIAL PROOF */}
        <section className="relative -mt-10 z-20 pb-16">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-white/80 backdrop-blur-xl rounded-[24px] shadow-[var(--sombra-1)] border border-white p-6 md:p-8"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-x divide-gray-100">
                {[
                  { num: "+5.000", label: "Alunos impactados" },
                  { num: "+100", label: "Cursos e formações" },
                  { num: "+30", label: "Parceiros ativos" },
                  { num: "+20", label: "Cidades atendidas" }
                ].map((stat, i) => (
                  <div key={i} className="text-center px-4 first:border-0">
                    <p className="text-3xl md:text-4xl font-bold font-heading text-[#0F172A] mb-1">{stat.num}</p>
                    <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* SOBRE O INSTITUTO */}
        <section id="sobre" className="py-20 md:py-28 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="rounded-[32px] overflow-hidden shadow-[var(--sombra-2)]">
                  <img src={instImg} alt="Mentoria e colaboração" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -top-6 -right-6 bg-white px-5 py-4 rounded-2xl shadow-[var(--sombra-1)] border border-gray-50 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[hsl(var(--brand-purple))]/10 flex items-center justify-center text-[hsl(var(--brand-purple))]">
                    <Sparkles size={20} />
                  </div>
                  <span className="font-bold text-[#0F172A]">+ Educação transformadora</span>
                </div>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
              >
                <motion.span variants={fadeIn} className="text-primary font-bold uppercase tracking-wider text-xs mb-3 block">
                  Sobre o Instituto
                </motion.span>
                <motion.h2 variants={fadeIn} className="text-3xl md:text-[40px] font-bold font-heading text-[#0F172A] mb-6 leading-tight">
                  Educação que conecta, apoia e transforma
                </motion.h2>
                <motion.p variants={fadeIn} className="text-lg text-gray-600 mb-8 leading-relaxed">
                  O Instituto Educação em Rede nasceu para tornar a educação acessível, inclusiva e transformadora. Atuamos como uma ponte entre pessoas e oportunidades, oferecendo formação de qualidade e apoio durante toda a jornada de aprendizado.
                </motion.p>
                
                <div className="space-y-4">
                  {[
                    "Aprendizado ao alcance de todos.",
                    "Metodologia prática e humanizada.",
                    "Suporte próximo e constante.",
                    "Compromisso com o futuro de todos."
                  ].map((item, i) => (
                    <motion.div key={i} variants={fadeIn} className="flex items-center gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-50 flex items-center justify-center">
                        <CheckCircle2 size={16} className="text-secondary" />
                      </div>
                      <span className="text-gray-700 font-medium">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* NOSSOS PILARES */}
        <section className="py-20 md:py-28 bg-[#F8FAFC]">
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
                { icon: BookOpen, title: "Educação Acessível", desc: "Formação para todos, com linguagem simples e prática.", color: "bg-blue-50 text-primary" },
                { icon: Target, title: "Formação com Propósito", desc: "Conteúdos alinhados às demandas do mercado e da vida real.", color: "bg-orange-50 text-accent" },
                { icon: Users, title: "Acompanhamento", desc: "Suporte contínuo para você não estar sozinho.", color: "bg-green-50 text-secondary" },
                { icon: Heart, title: "Impacto Social", desc: "Compromisso com comunidades e com a educação.", color: "bg-[hsl(var(--brand-purple))]/10 text-[hsl(var(--brand-purple))]" }
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-8 rounded-[24px] shadow-[var(--sombra-1)] hover:shadow-[var(--sombra-2)] hover:scale-[1.02] transition-all duration-300"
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

        {/* PROGRAMAS */}
        <section id="programas" className="py-20 md:py-28 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
              <div className="max-w-2xl">
                <span className="text-primary font-bold uppercase tracking-wider text-xs mb-3 block">
                  Nossos Programas
                </span>
                <h2 className="text-3xl md:text-[40px] font-bold font-heading text-[#0F172A] leading-tight">
                  Formações para todas as fases da sua jornada
                </h2>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { 
                  title: "Formação Inicial", 
                  img: prog1Img, 
                  desc: "Cursos para quem está começando ou quer mudar de carreira.",
                  badge: "Em alta",
                  badgeClass: "bg-[hsl(var(--brand-purple))] text-white rounded-full px-3 py-1 text-xs font-bold"
                },
                { 
                  title: "Formação Profissional", 
                  img: prog2Img, 
                  desc: "Aprenda habilidades práticas com mentores e mercado.",
                  badge: "Presencial",
                  badgeClass: "bg-primary text-white rounded-md px-3 py-1 text-xs font-bold"
                },
                { 
                  title: "Formação Tecnológica", 
                  img: prog3Img, 
                  desc: "Domine ferramentas digitais e a nova economia.",
                  badge: "Online",
                  badgeClass: "bg-secondary text-white rounded-md px-3 py-1 text-xs font-bold"
                },
                { 
                  title: "Formação Cidadã", 
                  img: prog4Img, 
                  desc: "Conteúdos sobre cidadania, direitos e protagonismo social.",
                  badge: "Novo",
                  badgeClass: "bg-accent text-white rounded-md px-3 py-1 text-xs font-bold"
                }
              ].map((prog, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-[24px] overflow-hidden shadow-[var(--sombra-1)] hover:shadow-[var(--sombra-2)] hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300 border border-gray-100 flex flex-col group"
                >
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img src={prog.img} alt={prog.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute top-4 right-4 z-10">
                      <span className={prog.badgeClass}>{prog.badge}</span>
                    </div>
                  </div>
                  <div className="p-6 flex-grow flex flex-col">
                    <h3 className="text-xl font-bold font-heading text-[#0F172A] mb-3">{prog.title}</h3>
                    <p className="text-gray-600 mb-6 flex-grow font-medium leading-relaxed">{prog.desc}</p>
                    <Link href="#" className="inline-flex items-center text-primary font-bold hover:text-primary/80 transition-colors group/link w-fit">
                      Saiba mais
                      <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* COMO FUNCIONA (PROCESSO) */}
        <section className="py-20 md:py-28 bg-[#0F172A] text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNykiLz48L3N2Zz4=')] opacity-40"></div>
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
              <span className="text-[hsl(var(--brand-purple))] font-bold uppercase tracking-wider text-xs mb-3 block">
                Como Funciona
              </span>
              <h2 className="text-3xl md:text-[40px] font-bold font-heading text-white">
                Um caminho simples para transformar sua vida
              </h2>
            </div>

            <div className="grid md:grid-cols-4 gap-10 md:gap-6 relative">
              {/* Desktop connecting line */}
              <div className="hidden md:block absolute top-12 left-1/8 right-1/8 h-[2px] border-t-2 border-dashed border-white/20 z-0"></div>

              {[
                { step: "01", title: "Escolha sua formação", desc: "Encontre o curso ideal para o seu momento.", color: "text-primary bg-primary/20 ring-primary/30" },
                { step: "02", title: "Matricule-se com facilidade", desc: "Inscrição rápida e descomplicada.", color: "text-accent bg-accent/20 ring-accent/30" },
                { step: "03", title: "Aprenda com apoio contínuo", desc: "Acompanhamento durante toda a jornada.", color: "text-secondary bg-secondary/20 ring-secondary/30" },
                { step: "04", title: "Aplique no mercado", desc: "Conquiste novas oportunidades reais.", color: "text-[hsl(var(--brand-purple))] bg-[hsl(var(--brand-purple))]/20 ring-[hsl(var(--brand-purple))]/30" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative z-10 flex flex-col items-center text-center"
                >
                  <div className={`w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold font-heading mb-6 ring-8 bg-slate-900 ${item.color}`}>
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-slate-400 font-medium leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* DEPOIMENTOS */}
        <section className="py-20 md:py-28 bg-[#F8FAFC]">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-primary font-bold uppercase tracking-wider text-xs mb-3 block">
                Histórias Reais
              </span>
              <h2 className="text-3xl md:text-[40px] font-bold font-heading text-[#0F172A]">
                Depoimentos de quem já transformou sua jornada
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { name: "Mariana Silva", role: "Aluna de Formação Inicial", img: test1Img, text: "O suporte dos professores fez toda a diferença. Hoje me sinto muito mais confiante para o mercado." },
                { name: "Carlos Mendes", role: "Aluno de Formação Tecnológica", img: test2Img, text: "A metodologia prática me permitiu aplicar o que aprendi no meu trabalho no dia seguinte." },
                { name: "Ana Beatriz", role: "Aluna de Formação Profissional", img: test3Img, text: "Encontrei não apenas um curso, mas uma rede de apoio incrível que impulsionou minha carreira." }
              ].map((test, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-8 rounded-[24px] shadow-[var(--sombra-1)] hover:shadow-[var(--sombra-2)] hover:-translate-y-1 transition-all duration-300 relative"
                >
                  <Quote className="absolute top-8 right-8 text-gray-100 w-12 h-12" />
                  <div className="flex items-center gap-4 mb-6 relative z-10">
                    <img src={test.img} alt={test.name} className="w-14 h-14 rounded-full object-cover shadow-sm" />
                    <div>
                      <h4 className="font-bold text-[#0F172A]">{test.name}</h4>
                      <p className="text-sm text-primary font-semibold">{test.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed font-medium relative z-10 italic">"{test.text}"</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* GALERIA */}
        <section className="py-20 md:py-28 bg-white overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl md:text-[40px] font-bold font-heading text-[#0F172A]">
                Momentos que conectam e inspiram
              </h2>
            </div>
            
            {/* Simple CSS Grid Gallery */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="col-span-2 row-span-2">
                <img src={gal1Img} alt="Galeria" className="w-full h-full object-cover rounded-2xl aspect-square md:aspect-auto hover:opacity-90 transition-opacity" />
              </div>
              <div className="col-span-1">
                <img src={gal2Img} alt="Galeria" className="w-full h-full object-cover rounded-2xl aspect-square hover:opacity-90 transition-opacity" />
              </div>
              <div className="col-span-1">
                <img src={gal3Img} alt="Galeria" className="w-full h-full object-cover rounded-2xl aspect-square hover:opacity-90 transition-opacity" />
              </div>
              <div className="col-span-2 md:col-span-1">
                <img src={gal4Img} alt="Galeria" className="w-full h-full object-cover rounded-2xl aspect-[2/1] md:aspect-square hover:opacity-90 transition-opacity" />
              </div>
              <div className="col-span-2 md:col-span-1">
                <img src={gal5Img} alt="Galeria" className="w-full h-full object-cover rounded-2xl aspect-[2/1] md:aspect-square hover:opacity-90 transition-opacity" />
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
                  Respondemos às perguntas mais comuns
                </motion.h2>

                <Accordion type="single" collapsible className="w-full space-y-4">
                  {[
                    { q: "Não tenho experiência, posso participar?", a: "Sim! Nossos programas são desenvolvidos para acolher desde iniciantes até pessoas que buscam aprofundamento." },
                    { q: "Os cursos são presenciais ou online?", a: "Oferecemos formatos híbridos, presenciais e totalmente online, dependendo do programa escolhido." },
                    { q: "Recebo certificado ao final do curso?", a: "Sim, todos os nossos programas emitem certificado de conclusão reconhecido pelo mercado." },
                    { q: "Como funciona o suporte aos alunos?", a: "Temos uma equipe dedicada de tutores e mentores disponíveis para tirar dúvidas e acompanhar seu progresso." },
                    { q: "Tem algum custo para participar?", a: "Temos programas gratuitos com foco em impacto social e programas pagos com valores acessíveis. Consulte as opções." },
                    { q: "Como faço minha inscrição?", a: "Basta clicar no botão 'Quero começar' ou falar com um de nossos consultores para iniciar o processo." }
                  ].map((faq, i) => (
                    <AccordionItem key={i} value={`item-${i}`} className="bg-white rounded-2xl px-6 border-none shadow-[var(--sombra-1)]">
                      <AccordionTrigger className="text-left font-bold text-[#0F172A] hover:text-primary hover:no-underline py-5">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-600 font-medium leading-relaxed pb-5">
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
                <div className="rounded-[32px] overflow-hidden shadow-[var(--sombra-2)] aspect-[3/4]">
                  <img src={faqStudentImg} alt="Estudante sorrindo" className="w-full h-full object-cover" />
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
                  Fique por dentro das novidades do Instituto
                </h2>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {[
                { img: news1Img, date: "12 Mar, 2026", title: "Novo curso de Produtividade Digital", desc: "Aprenda a dominar as principais ferramentas para otimizar sua rotina profissional." },
                { img: news2Img, date: "05 Mar, 2026", title: "Instituto firma parceria com Prefeitura e Comércio", desc: "Acordo visa ampliar a oferta de vagas e conectar alunos diretamente ao comércio local." },
                { img: news3Img, date: "28 Fev, 2026", title: "Parceria com empresas abre novas vagas para alunos", desc: "Mais de 50 vagas de emprego foram abertas exclusivamente para nossa rede de alunos." }
              ].map((news, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-[24px] overflow-hidden shadow-[var(--sombra-1)] hover:shadow-[var(--sombra-2)] hover:-translate-y-1 transition-all duration-300 border border-gray-100 flex flex-col group cursor-pointer"
                >
                  <div className="aspect-[16/9] overflow-hidden relative">
                    <img src={news.img} alt={news.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-6 flex-grow flex flex-col">
                    <span className="text-sm font-bold text-primary mb-3 block">{news.date}</span>
                    <h3 className="text-xl font-bold font-heading text-[#0F172A] mb-3 line-clamp-2">{news.title}</h3>
                    <p className="text-gray-600 mb-6 flex-grow font-medium leading-relaxed line-clamp-2">{news.desc}</p>
                    <div className="inline-flex items-center text-[#0F172A] font-bold hover:text-primary transition-colors">
                      Ler mais
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="text-center">
              <Button variant="outline" className="rounded-full px-8 h-12 text-sm font-bold border-gray-300 text-[#0F172A] hover:bg-gray-50 transition-all active:scale-95">
                Ver todas as notícias
              </Button>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-20 md:py-28 relative overflow-hidden bg-gradient-to-br from-primary to-[hsl(var(--brand-purple))]">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIvPjwvc3ZnPg==')] opacity-30"></div>
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="text-white max-w-xl">
                <span className="font-bold uppercase tracking-wider text-xs mb-4 block text-white/80">
                  Pronto para começar?
                </span>
                <h2 className="text-4xl md:text-5xl lg:text-[56px] font-bold font-heading mb-6 leading-[1.1]">
                  O próximo passo da sua vida começa agora
                </h2>
                <p className="text-lg md:text-xl mb-10 text-white/90 font-medium leading-relaxed">
                  Invista no seu desenvolvimento e abra novas oportunidades. Junte-se a milhares de alunos que já transformaram suas carreiras.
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
              <div className="relative hidden lg:block h-[500px] w-[calc(100%+2rem)] -mr-8">
                <div className="absolute inset-0 rounded-l-[40px] overflow-hidden shadow-2xl border-4 border-white/10">
                  <img src={ctaGroupImg} alt="Grupo de adultos felizes" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer id="contato" className="bg-[#0B1120] text-gray-400 py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
            <div className="lg:col-span-2">
              <img src={logoUrl} alt="Educação em Rede Logo" className="h-10 w-auto rounded-sm mb-6 object-contain brightness-0 invert" />
              <p className="mb-6 font-medium leading-relaxed max-w-sm">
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
              <h4 className="text-white font-bold mb-4 font-heading">Instituto</h4>
              <ul className="space-y-3 font-medium">
                <li><Link href="#" className="hover:text-primary transition-colors">Sobre nós</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Metodologia</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Depoimentos</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Carreiras</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4 font-heading">Programas</h4>
              <ul className="space-y-3 font-medium">
                <li><Link href="#" className="hover:text-primary transition-colors">Formação Inicial</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Formação Profissional</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Formação Tecnológica</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Formação Cidadã</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4 font-heading">Contato</h4>
              <ul className="space-y-3 font-medium">
                <li className="flex items-center gap-2">
                  <Phone size={16} />
                  <span>(11) 99999-9999</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail size={16} />
                  <span>contato@educacaoemrede.org</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin size={16} className="mt-1 flex-shrink-0" />
                  <span>Av. Paulista, 1000 - Bela Vista<br/>São Paulo - SP</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 font-medium text-sm">
            <p>&copy; 2026 Instituto Educação em Rede. Todos os direitos reservados.</p>
            <p>CNPJ: 00.000.000/0001-00</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
