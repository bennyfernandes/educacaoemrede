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
  MessageCircle
} from "lucide-react";

import logoUrl from "@assets/WhatsApp_Image_2026-04-23_at_13.16.32_1777050749182.jpeg";
import heroImg from "@/assets/hero.png";
import instImg from "@/assets/institutional.png";
import prog1Img from "@/assets/program-1.png";
import prog2Img from "@/assets/program-2.png";
import prog3Img from "@/assets/program-3.png";
import prog4Img from "@/assets/program-4.png";
import prog5Img from "@/assets/program-5.png";
import prog6Img from "@/assets/program-6.png";
import env1Img from "@/assets/env-1.png";
import env2Img from "@/assets/env-2.png";
import test1Img from "@/assets/testimonial-1.png";
import test2Img from "@/assets/testimonial-2.png";
import test3Img from "@/assets/testimonial-3.png";
import gal1Img from "@/assets/gallery-1.png";
import gal2Img from "@/assets/gallery-2.png";
import gal3Img from "@/assets/gallery-3.png";
import gal4Img from "@/assets/gallery-4.png";
import gal5Img from "@/assets/gallery-5.png";
import gal6Img from "@/assets/gallery-6.png";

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
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo("inicio")}>
            <img src={logoUrl} alt="Educação em Rede Logo" className="h-10 w-auto rounded-sm object-contain" />
          </div>

          <nav className="hidden lg:flex items-center gap-8">
            {["Início", "Instituto", "Programas", "Eventos", "Depoimentos", "Contato"].map((item) => (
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
            <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-6 font-medium shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 active:scale-95">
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
            {["Início", "Instituto", "Programas", "Eventos", "Depoimentos", "Contato"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-left text-base font-medium text-gray-700 py-2"
              >
                {item}
              </button>
            ))}
            <Button className="w-full bg-primary text-white mt-2 rounded-full">
              Fale com um consultor
            </Button>
          </div>
        )}
      </header>

      <main>
        {/* HERO */}
        <section id="início" className="pt-32 pb-20 md:pt-40 md:pb-32 relative overflow-hidden bg-gray-50/50">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-blue-50 to-transparent -z-10 rounded-bl-[100px] opacity-70" />
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="max-w-2xl"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-primary text-sm font-semibold mb-6 border border-blue-100">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  Inscrições abertas para 2026
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-gray-900 leading-[1.1] mb-6 tracking-tight">
                  Conectando você às oportunidades através da <span className="text-primary relative inline-block">educação<svg className="absolute w-full h-3 -bottom-1 left-0 text-secondary opacity-40" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="transparent"/></svg></span>
                </h1>
                <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
                  Formação prática com acompanhamento completo para quem quer evoluir profissionalmente. Não somos apenas uma escola, somos a sua ponte para o mercado real.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-accent hover:bg-accent/90 text-white rounded-full px-8 h-14 text-base font-semibold shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 active:scale-95">
                    Conhecer programas
                  </Button>
                  <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base font-semibold border-gray-300 text-gray-700 hover:bg-gray-50 transition-all hover:-translate-y-1 active:scale-95">
                    Falar com um consultor
                  </Button>
                </div>
                
                <div className="mt-10 flex items-center gap-6 text-sm text-gray-500 font-medium">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-secondary w-5 h-5" />
                    <span>Certificado reconhecido</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-secondary w-5 h-5" />
                    <span>Mentoria de carreira</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] group">
                  <img src={heroImg} alt="Adultos estudando" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent" />
                </div>
                
                {/* Floating Badges */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                  className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-primary">
                    <Users size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">+5.000</p>
                    <p className="text-sm font-medium text-gray-500">Alunos formados</p>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 }}
                  className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-secondary">
                    <Target size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">94%</p>
                    <p className="text-sm font-medium text-gray-500">Satisfação</p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* INSTITUTIONAL */}
        <section id="instituto" className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="rounded-3xl overflow-hidden shadow-lg">
                  <img src={instImg} alt="Mentoria e colaboração" className="w-full h-full object-cover" />
                </div>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
              >
                <motion.span variants={fadeIn} className="text-secondary font-semibold uppercase tracking-wider text-sm mb-2 block">
                  O INSTITUTO
                </motion.span>
                <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mb-6">
                  Um instituto comprometido com o seu desenvolvimento
                </motion.h2>
                <motion.p variants={fadeIn} className="text-lg text-gray-600 mb-8">
                  Nascemos para construir uma ponte sólida entre o seu potencial e as oportunidades reais do mercado de trabalho. Nossa metodologia foi desenhada para adultos que precisam de resultados práticos, direcionamento claro e apoio constante.
                </motion.p>
                
                <div className="space-y-6">
                  {[
                    { title: "Aprendizado acessível", desc: "Linguagem simples, direta e focada no que realmente importa para a sua carreira." },
                    { title: "Suporte contínuo", desc: "Acompanhamento humano e de perto durante toda a sua jornada educacional." },
                    { title: "Foco no mercado", desc: "Conteúdos atualizados baseados nas demandas reais das empresas parceiras." }
                  ].map((item, i) => (
                    <motion.div key={i} variants={fadeIn} className="flex gap-4">
                      <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-primary">
                        <CheckCircle2 size={16} className="text-primary" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 text-lg">{item.title}</h3>
                        <p className="text-gray-600 mt-1">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* PROGRAMS */}
        <section id="programas" className="py-24 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-primary font-semibold uppercase tracking-wider text-sm mb-2 block">
                Nossos Programas
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mb-6">
                Escolha o caminho para a sua próxima conquista
              </h2>
              <p className="text-lg text-gray-600">
                Trilhas formativas estruturadas para diferentes momentos profissionais. Qual é o seu próximo passo?
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: "Formação Profissional", img: prog1Img, desc: "Qualificação completa nas áreas de maior demanda administrativa e operacional." },
                { title: "Capacitação Prática", img: prog2Img, desc: "Cursos rápidos e diretos ao ponto para aplicar no trabalho no dia seguinte." },
                { title: "Desenvolvimento Digital", img: prog3Img, desc: "Domine as ferramentas tecnológicas essenciais para o mercado atual." },
                { title: "Preparação para o Mercado", img: prog4Img, desc: "Simulações, entrevistas e construção de um perfil profissional atrativo." },
                { title: "Idiomas para Carreira", img: prog5Img, desc: "Inglês e espanhol focados no ambiente corporativo e negócios." },
                { title: "Empreendedorismo", img: prog6Img, desc: "Do planejamento à execução: tire a sua ideia do papel com segurança." }
              ].map((prog, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="overflow-hidden border-0 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group bg-white h-full flex flex-col">
                    <div className="aspect-[4/3] overflow-hidden relative">
                      <img src={prog.img} alt={prog.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                    </div>
                    <CardContent className="p-6 flex-grow flex flex-col">
                      <h3 className="text-xl font-bold font-heading text-gray-900 mb-2">{prog.title}</h3>
                      <p className="text-gray-600 mb-6 flex-grow">{prog.desc}</p>
                      <Link href="#" className="inline-flex items-center text-primary font-semibold hover:text-primary/80 transition-colors group/link w-fit">
                        Saiba mais
                        <ArrowRight className="ml-1 w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                      </Link>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* STATS BAND */}
        <section className="py-16 bg-white border-y border-gray-100">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-100">
              {[
                { num: "+5k", label: "Alunos formados", color: "text-primary" },
                { num: "24", label: "Programas ativos", color: "text-secondary" },
                { num: "10", label: "Anos de atuação", color: "text-accent" },
                { num: "82%", label: "Taxa de empregabilidade", color: "text-primary" }
              ].map((stat, i) => (
                <div key={i} className="text-center px-4">
                  <p className={`text-4xl md:text-5xl font-bold font-heading mb-2 ${stat.color}`}>{stat.num}</p>
                  <p className="text-sm md:text-base font-medium text-gray-500 uppercase tracking-wide">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mb-6">
                O que nos torna diferentes
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: Users, title: "Suporte humanizado", desc: "Você nunca é apenas um número. Nossa equipe conhece sua história e acompanha seu progresso." },
                { icon: BookOpen, title: "Metodologia simples e direta", desc: "Sem enrolação. Conteúdos práticos que você aprende hoje e aplica amanhã." },
                { icon: Clock, title: "Flexibilidade de horários", desc: "Programas adaptados à rotina de quem já trabalha e tem pouco tempo disponível." },
                { icon: Target, title: "Foco em resultados reais", desc: "Nosso sucesso é medido pela sua evolução profissional e novas oportunidades." },
                { icon: Compass, title: "Acompanhamento individual", desc: "Mentoria de carreira para ajudar você a tomar as melhores decisões profissionais." },
                { icon: Briefcase, title: "Conexão com o mercado", desc: "Parcerias com empresas locais para facilitar o encaminhamento de talentos." }
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center text-primary mb-6">
                    <feature.icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* EVENTS / ACTIVITIES */}
        <section id="eventos" className="py-24 bg-white overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mb-4">
                  Acontecendo no Instituto
                </h2>
                <p className="text-lg text-gray-600">Participe de nossos encontros abertos e workshops práticos para conhecer nossa metodologia.</p>
              </div>
              <Button variant="outline" className="rounded-full rounded-r-full font-medium whitespace-nowrap">
                Ver agenda completa
              </Button>
            </div>

            <div className="flex overflow-x-auto pb-8 -mx-4 px-4 md:mx-0 md:px-0 gap-6 snap-x snap-mandatory hide-scrollbar">
              {[
                { date: "15 Mai", type: "Workshop", title: "Como estruturar um currículo atrativo em 2026", time: "19h às 21h", color: "bg-blue-50 text-primary" },
                { date: "22 Mai", type: "Aula Aberta", title: "Introdução à Análise de Dados para Negócios", time: "18h30 às 20h", color: "bg-green-50 text-secondary" },
                { date: "05 Jun", type: "Encontro", title: "Feira de Oportunidades com Empresas Parceiras", time: "09h às 17h", color: "bg-orange-50 text-accent" },
                { date: "12 Jun", type: "Workshop", title: "Comunicação Assertiva e Liderança de Equipes", time: "14h às 18h", color: "bg-blue-50 text-primary" }
              ].map((event, i) => (
                <Card key={i} className="min-w-[320px] max-w-[320px] snap-center flex-shrink-0 border-gray-200 hover:border-primary/30 hover:shadow-md transition-all cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-6">
                      <div className="text-center p-3 bg-gray-50 rounded-xl border border-gray-100">
                        <span className="block text-sm font-medium text-gray-500 uppercase">{event.date.split(' ')[1]}</span>
                        <span className="block text-2xl font-bold font-heading text-gray-900 leading-none">{event.date.split(' ')[0]}</span>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${event.color}`}>
                        {event.type}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">{event.title}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                      <Calendar size={14} />
                      <span>{event.time}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ENVIRONMENT / EXPERIENCE */}
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="order-2 lg:order-1"
              >
                <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mb-6">
                  Uma experiência de aprendizado prática e acessível
                </motion.h2>
                <motion.p variants={fadeIn} className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Esqueça as salas de aula tradicionais onde apenas o professor fala. Na Educação em Rede, o ambiente é dinâmico, colaborativo e desenhado para simular os desafios reais do mercado de trabalho.
                </motion.p>
                <motion.p variants={fadeIn} className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Temos espaços modernos, laboratórios equipados e áreas de convivência que estimulam a troca de ideias e o networking entre os alunos.
                </motion.p>
                <motion.div variants={fadeIn}>
                  <Button className="rounded-full bg-primary text-white font-medium hover:-translate-y-0.5 transition-transform px-6">
                    Agende uma visita presencial
                  </Button>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="order-1 lg:order-2"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4 pt-8">
                    <img src={env1Img} alt="Ambiente 1" className="w-full rounded-2xl shadow-md object-cover aspect-[4/5]" />
                  </div>
                  <div className="space-y-4">
                    <img src={env2Img} alt="Ambiente 2" className="w-full rounded-2xl shadow-md object-cover aspect-[4/5]" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="depoimentos" className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mb-6">
                Quem passou por aqui recomenda
              </h2>
              <p className="text-lg text-gray-600">
                Histórias reais de transformação profissional de quem escolheu investir no próprio futuro.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "Juliana Silva", role: "Aluna de Formação Profissional", img: test1Img, text: "O acolhimento dos professores fez toda a diferença. Eu estava há 5 anos fora do mercado e hoje consegui minha recolocação graças à preparação que recebi aqui." },
                { name: "Carlos Mendes", role: "Aluno de Desenvolvimento Digital", img: test2Img, text: "Conteúdo extremamente prático. O que eu aprendia na terça à noite, já conseguia aplicar no meu negócio na quarta de manhã. Mudou a visão da minha empresa." },
                { name: "Mariana Costa", role: "Aluna de Capacitação Prática", img: test3Img, text: "O foco no mercado é real. A metodologia é direta ao ponto e as simulações de entrevista me deram a confiança que eu precisava para a promoção que conquistei." }
              ].map((test, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="h-full border-gray-100 bg-gray-50 hover:bg-white hover:shadow-lg transition-all p-8 rounded-3xl relative">
                    <div className="absolute top-8 left-8 text-primary/10">
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21L16.411 14.972V3H24V14.972L21.589 21H14.017ZM0 21L2.394 14.972V3H9.983V14.972L7.572 21H0Z"/></svg>
                    </div>
                    <CardContent className="p-0 pt-8 flex flex-col h-full">
                      <p className="text-gray-700 leading-relaxed mb-8 flex-grow relative z-10 italic">
                        "{test.text}"
                      </p>
                      <div className="flex items-center gap-4 mt-auto">
                        <img src={test.img} alt={test.name} className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm" />
                        <div>
                          <h4 className="font-bold text-gray-900">{test.name}</h4>
                          <p className="text-sm text-gray-500">{test.role}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section className="py-24 bg-gray-50 overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold font-heading text-gray-900">A vida no Instituto</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="aspect-square md:aspect-video rounded-2xl overflow-hidden shadow-sm">
                <img src={gal1Img} alt="Galeria 1" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </motion.div>
              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="aspect-square md:aspect-[3/4] rounded-2xl overflow-hidden shadow-sm md:row-span-2">
                <img src={gal2Img} alt="Galeria 2" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </motion.div>
              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="aspect-square md:aspect-video rounded-2xl overflow-hidden shadow-sm">
                <img src={gal3Img} alt="Galeria 3" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </motion.div>
              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden shadow-sm">
                <img src={gal4Img} alt="Galeria 4" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </motion.div>
              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden shadow-sm">
                <img src={gal5Img} alt="Galeria 5" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-24 bg-white max-w-3xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-heading text-gray-900 mb-4">Dúvidas Frequentes</h2>
            <p className="text-gray-600">Tudo o que você precisa saber antes de dar o próximo passo.</p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-gray-100 py-2">
              <AccordionTrigger className="text-left font-semibold text-lg text-gray-900 hover:text-primary hover:no-underline">Como funcionam os programas?</AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed text-base">
                Nossos programas são estruturados em módulos focados em habilidades práticas. Você aprende um conceito e imediatamente o aplica em exercícios ou projetos reais. Não há disciplinas teóricas desnecessárias.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-gray-100 py-2">
              <AccordionTrigger className="text-left font-semibold text-lg text-gray-900 hover:text-primary hover:no-underline">Quem pode se inscrever?</AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed text-base">
                Qualquer adulto em busca de desenvolvimento profissional. Seja para o primeiro emprego, transição de carreira ou para buscar uma promoção na área atual. Não exigimos conhecimentos prévios para a maioria dos cursos.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-gray-100 py-2">
              <AccordionTrigger className="text-left font-semibold text-lg text-gray-900 hover:text-primary hover:no-underline">As aulas são presenciais ou online?</AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed text-base">
                Temos modalidades presenciais, híbridas e 100% online ao vivo. Você escolhe o formato que melhor se adapta à sua rotina e necessidade de aprendizado.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="border-gray-100 py-2">
              <AccordionTrigger className="text-left font-semibold text-lg text-gray-900 hover:text-primary hover:no-underline">O certificado é reconhecido?</AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed text-base">
                Sim. Emitimos certificados de qualificação profissional válidos em todo o território nacional, com ementa detalhada e carga horária descrita, altamente valorizados por nossa rede de empresas parceiras.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5" className="border-gray-100 py-2">
              <AccordionTrigger className="text-left font-semibold text-lg text-gray-900 hover:text-primary hover:no-underline">Existem opções de bolsas ou descontos?</AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed text-base">
                Acreditamos que a educação deve ser acessível. Oferecemos condições especiais de parcelamento e um programa de bolsas sociais avaliado caso a caso mediante entrevista.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

        {/* FINAL CTA */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-primary -z-10" />
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-secondary/20 to-transparent -z-10" />
          <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold font-heading text-white mb-8 max-w-3xl mx-auto leading-tight">
              O próximo passo da sua vida profissional começa aqui
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white rounded-full px-10 h-14 text-lg font-bold shadow-xl hover:-translate-y-1 transition-all active:scale-95">
                Quero começar agora
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10 rounded-full px-8 h-14 text-base font-semibold hover:-translate-y-1 transition-all active:scale-95">
                Falar com consultor
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer id="contato" className="bg-gray-900 text-gray-300 py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
            <div className="lg:col-span-1">
              <img src={logoUrl} alt="Educação em Rede Logo" className="h-12 w-auto mb-6 bg-white p-2 rounded" />
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                Um instituto estruturado para guiar, apoiar e preparar pessoas para as oportunidades reais do mercado de trabalho.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" /></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Links Rápidos</h4>
              <ul className="space-y-3">
                <li><button onClick={() => scrollTo('instituto')} className="text-gray-400 hover:text-white transition-colors">O Instituto</button></li>
                <li><button onClick={() => scrollTo('programas')} className="text-gray-400 hover:text-white transition-colors">Programas</button></li>
                <li><button onClick={() => scrollTo('eventos')} className="text-gray-400 hover:text-white transition-colors">Eventos</button></li>
                <li><button onClick={() => scrollTo('depoimentos')} className="text-gray-400 hover:text-white transition-colors">Depoimentos</button></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Política de Privacidade</a></li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Fale Conosco</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-gray-400">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Av. Paulista, 1000 - Bela Vista<br />São Paulo - SP, 01310-100</span>
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>(11) 3000-0000</span>
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <MessageCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span>(11) 98888-8888</span>
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>contato@educacaoemrede.com.br</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              &copy; 2026 Educação em Rede. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              <span className="text-gray-500 text-sm">Site operando normalmente</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
