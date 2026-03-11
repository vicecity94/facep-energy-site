import React, { useEffect, useState } from 'react';
import {
  Wind,
  Sun,
  Moon,
  CheckCircle,
  MessageCircle,
  ShieldCheck,
  Menu,
  X,
  ArrowRight,
  Instagram,
  Facebook,
} from 'lucide-react';

export default function SitioServiciosEnergiaClimatizacion() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mostrarPopupInicial, setMostrarPopupInicial] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [heroImageIndex, setHeroImageIndex] = useState(0);

  const whatsappUrl = 'https://wa.me/549XXXXXXXXXX';
  const phoneDisplay = '+54 9 11 1234-5678';
  const logoUrl = 'https://i.imgur.com/Rr9RR6H.png';
  const heroImages = [
    'https://i.imgur.com/uhEv0MJ.jpeg',
    'https://i.imgur.com/aLSQPIL.jpeg',
    'https://i.imgur.com/lt50gQc.jpeg',
  ];

  useEffect(() => {
    const popupVisto = sessionStorage.getItem('popup-presupuesto-visto');
    if (!popupVisto) {
      setMostrarPopupInicial(true);
    }

    const savedTheme = localStorage.getItem('facep-theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('facep-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 4500);

    return () => window.clearInterval(interval);
  }, [heroImages.length]);

  const cerrarPopup = () => {
    setMostrarPopupInicial(false);
    sessionStorage.setItem('popup-presupuesto-visto', 'true');
  };

  const theme = {
    page: isDarkMode ? 'bg-gradient-to-br from-blue-950 via-slate-950 to-emerald-950 text-slate-100' : 'bg-white text-slate-900',
    topBar: isDarkMode ? 'bg-slate-900 text-white border-b border-slate-800' : 'bg-slate-950 text-white',
    nav: isDarkMode
      ? 'border-slate-800 bg-slate-950/95 shadow-black/30'
      : 'border-slate-100 bg-white/95 shadow-sm',
    popupCard: isDarkMode
      ? 'border-slate-700 bg-slate-900 text-slate-100'
      : 'border-white/10 bg-white text-slate-900',
    popupClose: isDarkMode
      ? 'border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
      : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-900',
    mutedText: isDarkMode ? 'text-slate-300' : 'text-slate-600',
    softText: isDarkMode ? 'text-slate-400' : 'text-slate-500',
    navLink: isDarkMode ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-blue-900',
    heroBadge: isDarkMode
      ? 'border-blue-800 bg-blue-950 text-blue-200'
      : 'border-blue-100 bg-blue-50 text-blue-800',
    primaryTitle: isDarkMode ? 'text-white' : 'text-slate-900',
    accentTitle: isDarkMode ? 'text-blue-300' : 'text-blue-900',
    secondaryButton: isDarkMode
      ? 'border-blue-400 bg-slate-900 text-blue-200 hover:bg-slate-800'
      : 'border-blue-900 bg-white text-blue-900 hover:bg-blue-50',
    statCard: isDarkMode ? 'bg-slate-900 border border-slate-800' : 'bg-slate-50 shadow-sm',
    sectionLight: isDarkMode ? 'bg-gradient-to-b from-blue-950/40 to-emerald-950/40' : 'bg-white',
    sectionSoft: isDarkMode ? 'bg-gradient-to-b from-blue-950/60 to-emerald-950/60' : 'bg-slate-50',
    card: isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-100 bg-white',
    softCard: isDarkMode ? 'border-slate-800 bg-slate-900/80' : 'border-slate-100 bg-slate-50',
    serviceIconWrap: isDarkMode ? 'bg-slate-800 group-hover:bg-blue-900' : 'bg-slate-50 group-hover:bg-blue-900',
    footer: isDarkMode ? 'border-slate-800 bg-slate-950' : 'border-slate-100 bg-white',
    footerIcon: isDarkMode ? 'text-slate-500 hover:text-white' : 'text-slate-400 hover:text-blue-900',
    themeButton: isDarkMode
      ? 'border-slate-700 bg-slate-900 text-slate-100 hover:bg-slate-800'
      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
    mobileMenu: isDarkMode ? 'border-slate-800 bg-slate-950 shadow-2xl' : 'border-slate-100 bg-white shadow-xl',
    logoBadge: isDarkMode ? 'border-white/10 bg-slate-900/90' : 'border-white/40 bg-white/92',
    benefitIcon: 'bg-blue-900 text-white',
    heroFrame: isDarkMode
      ? 'border-8 border-slate-800/80 shadow-2xl shadow-emerald-950/20'
      : 'border-8 border-white shadow-2xl',
    darkGlow: isDarkMode
      ? 'before:absolute before:-left-16 before:top-8 before:h-64 before:w-64 before:rounded-full before:bg-blue-500/12 before:blur-3xl after:absolute after:-right-12 after:bottom-6 after:h-64 after:w-64 after:rounded-full after:bg-emerald-500/12 after:blur-3xl'
      : '',
    darkNoise: isDarkMode
      ? "before:pointer-events-none before:absolute before:inset-0 before:bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22160%22 height=%22160%22 viewBox=%220 0 160 160%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.035%22%3E%3Ccircle cx=%221%22 cy=%221%22 r=%221%22/%3E%3Ccircle cx=%2238%22 cy=%2244%22 r=%221%22/%3E%3Ccircle cx=%2272%22 cy=%2218%22 r=%221%22/%3E%3Ccircle cx=%22120%22 cy=%2266%22 r=%221%22/%3E%3Ccircle cx=%22142%22 cy=%2222%22 r=%221%22/%3E%3Ccircle cx=%2211%22 cy=%2298%22 r=%221%22/%3E%3Ccircle cx=%2256%22 cy=%22126%22 r=%221%22/%3E%3Ccircle cx=%2298%22 cy=%22108%22 r=%221%22/%3E%3Ccircle cx=%22134%22 cy=%22146%22 r=%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] before:opacity-70"
      : '',
    aurora: isDarkMode
      ? 'after:pointer-events-none after:absolute after:inset-0 after:bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.08),transparent_35%),radial-gradient(circle_at_80%_30%,rgba(16,185,129,0.08),transparent_35%),radial-gradient(circle_at_50%_80%,rgba(37,99,235,0.05),transparent_40%)] after:animate-pulse'
      : '',
  };

  const services = [
    {
      title: 'Energía Solar',
      icon: <Sun className="h-12 w-12 text-yellow-500" />,
      description:
        'Instalación y mantenimiento de sistemas fotovoltaicos para ahorro energético inmediato.',
      items: [
        'Diseño de sistemas a medida',
        'Instalación de paneles de alta eficiencia',
        'Sistemas On-Grid y Off-Grid',
        'Mantenimiento preventivo',
      ],
    },
    {
      title: 'Climatización',
      icon: <Wind className="h-12 w-12 text-blue-500" />,
      description:
        'Soluciones de aire acondicionado residencial, comercial e industrial.',
      items: [
        'Instalación de unidades split y centrales',
        'Carga de refrigerante',
        'Limpieza profunda de equipos',
        'Reparaciones de emergencia',
      ],
    },
  ];

  const stats = [
    { value: '+10', label: 'Años de experiencia' },
    { value: '+500', label: 'Servicios realizados' },
    { value: '24 hs', label: 'Respuesta rápida' },
  ];

  const benefits = [
    'Atención personalizada para hogares, comercios e industrias',
    'Instalaciones seguras con equipamiento profesional',
    'Asesoramiento técnico claro antes y después del servicio',
    'Compromiso con eficiencia, prolijidad y durabilidad',
  ];

  const testimonials = [
    {
      name: 'Mariana G.',
      text: 'Muy profesionales. La instalación quedó impecable y explicaron todo con claridad.',
    },
    {
      name: 'Carlos R.',
      text: 'Respondieron rápido, trabajaron prolijo y el equipo quedó funcionando perfecto.',
    },
    {
      name: 'Lucía P.',
      text: 'Excelente atención y muy buena predisposición. Los volvería a contratar.',
    },
  ];

  const gallery = [
    {
      title: 'Planta Solar Residencial',
      category: 'Energía Solar',
      img: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=400',
    },
    {
      title: 'Instalación Industrial',
      category: 'Energía Solar',
      img: 'https://images.unsplash.com/photo-1509391366360-fe5bb60213ad?auto=format&fit=crop&q=80&w=400',
    },
    {
      title: 'Service de Climatización',
      category: 'Mantenimiento',
      img: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&q=80&w=400',
    },
    {
      title: 'Sistemas Inverter',
      category: 'Aires Acondicionados',
      img: 'https://images.unsplash.com/photo-1621905252507-b35217532f05?auto=format&fit=crop&q=80&w=400',
    },
  ];

  return (
    <div className={`relative min-h-screen scroll-smooth font-sans transition-colors duration-300 ${theme.page} ${theme.darkNoise} ${theme.aurora}`}>
      <button
        type="button"
        onClick={() => setIsDarkMode((prev) => !prev)}
        aria-label={isDarkMode ? 'Activar modo claro' : 'Activar modo oscuro'}
        className={`fixed right-4 top-24 z-[70] flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-bold shadow-lg transition-all duration-300 md:right-6 md:top-24 ${theme.themeButton}`}
      >
        {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
        <span>{isDarkMode ? 'Modo claro' : 'Modo oscuro'}</span>
      </button>

      <div className={`fixed top-0 z-[55] hidden w-full md:block ${theme.topBar}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-sm">
          <div className="flex items-center gap-6">
            <span className="font-medium">Atención profesional en climatización y energía solar</span>
            <span className={isDarkMode ? 'text-slate-400' : 'text-slate-300'}>{phoneDisplay}</span>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-green-500 px-4 py-1.5 font-bold text-white transition hover:bg-green-600"
          >
            <MessageCircle size={16} />
            WhatsApp directo
          </a>
        </div>
      </div>

      {mostrarPopupInicial && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/75 px-4 backdrop-blur-sm"
          onClick={cerrarPopup}
        >
          <div
            className={`relative w-full max-w-md rounded-[2rem] border p-8 shadow-2xl transition-colors duration-300 ${theme.popupCard}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              aria-label="Cerrar ventana"
              onClick={cerrarPopup}
              className={`absolute right-4 top-4 rounded-full border p-2 transition ${theme.popupClose}`}
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-white shadow-lg shadow-green-500/30">
              <MessageCircle className="h-8 w-8 fill-current" />
            </div>

            <div className="mt-6 text-center">
              <p className={`text-xs font-black uppercase tracking-[0.25em] ${theme.accentTitle}`}>
                Atención rápida
              </p>
              <h2 className={`mt-3 text-3xl font-black ${theme.primaryTitle}`}>Consultá por tu presupuesto</h2>
              <p className={`mt-4 ${theme.mutedText}`}>
                Escribinos por WhatsApp y recibí asesoramiento para instalación, reparación o mantenimiento.
              </p>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-6 py-4 text-base font-black text-white shadow-xl shadow-green-500/30 transition hover:scale-[1.02] hover:bg-[#20bd5a]"
            >
              <MessageCircle className="h-5 w-5 fill-current" />
              Contactar por WhatsApp
            </a>
          </div>
        </div>
      )}

      <nav className={`fixed top-0 z-50 w-full border-b backdrop-blur-md transition-colors duration-300 md:top-9 ${theme.nav}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={logoUrl} alt="FACEP logo" className="h-10 w-auto" />
            </div>

            <div className="hidden items-center space-x-8 md:flex">
              <a href="#inicio" className={`font-bold transition ${theme.navLink}`}>
                Inicio
              </a>
              <a href="#servicios" className={`font-bold transition ${theme.navLink}`}>
                Servicios
              </a>
              <a href="#proyectos" className={`font-bold transition ${theme.navLink}`}>
                Proyectos
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl bg-blue-900 px-6 py-2.5 font-bold text-white transition hover:bg-blue-800"
              >
                <MessageCircle size={18} />
                Presupuesto
              </a>
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen((prev) => !prev)}
                className={`p-2 ${theme.accentTitle}`}
                aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              >
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className={`border-t p-4 md:hidden ${theme.mobileMenu}`}>
            <div className="space-y-4">
              <a
                href="#inicio"
                onClick={() => setIsMenuOpen(false)}
                className={`block py-2 font-bold ${theme.navLink}`}
              >
                Inicio
              </a>
              <a
                href="#servicios"
                onClick={() => setIsMenuOpen(false)}
                className={`block py-2 font-bold ${theme.navLink}`}
              >
                Servicios
              </a>
              <a
                href="#proyectos"
                onClick={() => setIsMenuOpen(false)}
                className={`block py-2 font-bold ${theme.navLink}`}
              >
                Proyectos
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-900 px-6 py-4 font-bold text-white"
              >
                <MessageCircle size={20} />
                WhatsApp
              </a>
            </div>
          </div>
        )}
      </nav>

      <section id="inicio" className="relative px-4 pb-20 pt-36 md:pt-44">
        <div className={`mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 ${theme.darkGlow}`}>
          <div className="space-y-8 animate-in fade-in slide-in-from-left duration-700">
            <div className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-black uppercase tracking-widest ${theme.heroBadge}`}>
              <ShieldCheck size={16} />
              Técnico Profesional Certificado
            </div>
            <h1 className={`text-5xl font-black leading-tight md:text-6xl ${theme.primaryTitle}`}>
              Soluciones en{' '}
              <span className={`underline decoration-yellow-400 ${theme.accentTitle}`}>Energía Solar</span> y
              Climatización
            </h1>
            <p className={`max-w-lg text-lg font-medium leading-relaxed ${theme.mutedText}`}>
              Especialistas en la instalación y mantenimiento de sistemas de energía alternativa y aire
              acondicionado. Calidad, seguridad y ahorro para tu hogar o empresa.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl bg-blue-900 px-8 py-4 text-lg font-black text-white transition-all hover:bg-blue-950 hover:shadow-2xl"
              >
                Solicitar Cotización
                <ArrowRight size={20} />
              </a>
              <a
                href="#proyectos"
                className={`rounded-2xl border-2 px-8 py-4 text-center text-lg font-black transition-all ${theme.secondaryButton}`}
              >
                Ver Instalaciones
              </a>
            </div>
            <div className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-2">
              <div className="flex items-center gap-2 font-bold text-green-600">
                <CheckCircle size={20} />
                <span className={isDarkMode ? 'text-slate-200' : 'text-slate-700'}>Equipos de Seguridad y Arnés</span>
              </div>
              <div className="flex items-center gap-2 font-bold text-green-600">
                <CheckCircle size={20} />
                <span className={isDarkMode ? 'text-slate-200' : 'text-slate-700'}>Garantía por Escrito</span>
              </div>
            </div>

            <div className={isDarkMode ? 'grid grid-cols-3 gap-4 border-t border-slate-800 pt-6' : 'grid grid-cols-3 gap-4 border-t border-slate-200 pt-6'}>
              {stats.map((stat) => (
                <div key={stat.label} className={`rounded-2xl p-4 text-center ${theme.statCard}`}>
                  <div className={`text-2xl font-black md:text-3xl ${theme.accentTitle}`}>{stat.value}</div>
                  <div className={`mt-1 text-xs font-bold uppercase tracking-wide md:text-sm ${theme.softText}`}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-in fade-in slide-in-from-right duration-1000">
            <div className="absolute -inset-4 -z-10 rounded-[3rem] bg-yellow-400 opacity-20 blur-3xl" />
            <div className={`relative overflow-hidden rounded-[2.5rem] ${theme.heroFrame}`}>
              {heroImages.map((image, index) => (
                <img
                  key={image}
                  src={image}
                  alt="FACEP Técnico con equipo de seguridad"
                  className={`absolute inset-0 h-[420px] w-full object-cover object-[68%_center] transition-all duration-[1600ms] ease-in-out sm:h-[520px] sm:object-[70%_center] md:h-[600px] md:object-[72%_center] ${
                    heroImageIndex === index
                      ? 'scale-[1.08] opacity-100 md:scale-[1.12]'
                      : 'scale-[1.16] opacity-0 md:scale-[1.2]'
                  }`}
                />
              ))}
              <div className="relative h-[420px] w-full sm:h-[520px] md:h-[600px]" />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/35 via-blue-900/18 to-blue-700/8" />
                
              <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-blue-950/10 via-transparent to-transparent md:w-2/3" />
              <div className={`absolute bottom-5 left-5 rounded-2xl border p-3 shadow-lg backdrop-blur-sm sm:bottom-6 sm:left-6 ${theme.logoBadge}`}>
                <div className="mb-2 flex gap-1">
                  {heroImages.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      aria-label={`Ver imagen ${index + 1}`}
                      onClick={() => setHeroImageIndex(index)}
                      className={`h-2.5 w-2.5 rounded-full transition-all ${
                        heroImageIndex === index ? 'bg-blue-900 scale-110' : 'bg-slate-300/80 hover:bg-slate-400'
                      }`}
                    />
                  ))}
                </div>
                <img src={logoUrl} alt="FACEP logo" className="h-8 w-auto" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`py-20 transition-colors duration-300 ${theme.sectionLight}`}>
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-14 text-center">
            <h2 className={`text-4xl font-black uppercase ${theme.accentTitle}`}>Por qué elegirnos</h2>
            <p className={`mx-auto mt-4 max-w-2xl text-lg ${theme.mutedText}`}>
              Trabajamos para que cada instalación o mantenimiento combine seguridad, rendimiento y confianza.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {benefits.map((benefit) => (
              <div key={benefit} className={`rounded-[2rem] border p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${theme.softCard}`}>
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${theme.benefitIcon}`}>
                  <ShieldCheck size={22} />
                </div>
                <p className={isDarkMode ? 'font-semibold leading-relaxed text-slate-200' : 'font-semibold leading-relaxed text-slate-700'}>
                  {benefit}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="servicios" className={`py-24 transition-colors duration-300 ${theme.sectionSoft}`}>
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-16 space-y-4 text-center">
            <h2 className={`text-4xl font-black uppercase ${theme.accentTitle}`}>Servicios Especializados</h2>
            <div className="mx-auto h-1.5 w-24 rounded-full bg-yellow-400" />
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service) => (
              <div key={service.title} className={`group rounded-[2.5rem] border p-10 transition-all hover:shadow-2xl ${theme.card}`}>
                <div className={`mb-6 w-fit rounded-2xl p-4 transition-colors group-hover:text-white ${theme.serviceIconWrap}`}>
                  {service.icon}
                </div>
                <h3 className={`mb-4 text-3xl font-black uppercase tracking-tight ${theme.accentTitle}`}>
                  {service.title}
                </h3>
                <p className={`mb-8 text-lg font-medium leading-relaxed ${theme.mutedText}`}>
                  {service.description}
                </p>
                <div className="grid grid-cols-1 gap-3">
                  {service.items.map((item) => (
                    <div key={item} className={isDarkMode ? 'flex items-center gap-3 font-bold text-slate-200' : 'flex items-center gap-3 font-bold text-slate-700'}>
                      <CheckCircle className="shrink-0 text-blue-600" size={18} />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="proyectos" className={`py-24 transition-colors duration-300 ${theme.sectionLight}`}>
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className={`mb-4 text-4xl font-black uppercase ${theme.accentTitle}`}>Nuestros Trabajos</h2>
          <p className={`mb-12 font-bold ${theme.softText}`}>Instalaciones certificadas y seguras.</p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.map((item) => (
              <div
                key={item.title}
                className={isDarkMode ? 'group relative aspect-square overflow-hidden rounded-[2rem] bg-slate-800 shadow-md' : 'group relative aspect-square overflow-hidden rounded-[2rem] bg-slate-100 shadow-md'}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-blue-900/90 to-transparent p-6 text-left opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="text-xs font-black uppercase tracking-widest text-yellow-400">
                    {item.category}
                  </span>
                  <h4 className="text-lg font-black text-white">{item.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`py-24 transition-colors duration-300 ${theme.sectionSoft}`}>
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className={`text-4xl font-black uppercase ${theme.accentTitle}`}>Lo que dicen nuestros clientes</h2>
          <p className={`mx-auto mt-4 max-w-2xl text-lg ${theme.mutedText}`}>
            Opiniones que refuerzan confianza y ayudan a convertir visitas en consultas reales.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <div key={item.name} className={`rounded-[2rem] p-8 text-left shadow-md transition hover:-translate-y-1 hover:shadow-xl ${theme.card}`}>
                <div className="mb-5 flex gap-1 text-yellow-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <p className={`text-lg leading-relaxed ${theme.mutedText}`}>“{item.text}”</p>
                <p className={`mt-6 font-black uppercase tracking-wide ${theme.accentTitle}`}>{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contacto" className="relative overflow-hidden bg-blue-900 py-24">
        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center text-white">
          <h2 className="mb-6 text-4xl font-black uppercase leading-tight md:text-5xl">
            ¿Necesitás una instalación?
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-xl font-medium text-blue-200">
            Contactá ahora con un profesional certificado de <strong>FACEP Alternative Energy</strong>{' '}
            para un presupuesto sin compromiso.
          </p>
          <div className="flex flex-col items-center justify-center gap-6 md:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-3 rounded-2xl bg-green-500 px-10 py-5 text-xl font-black text-white shadow-xl transition hover:bg-green-600 md:w-auto"
            >
              <MessageCircle size={28} />
              Enviar WhatsApp
            </a>
            <div className="flex flex-col items-center md:items-start">
              <p className="mb-1 text-xs font-black uppercase tracking-widest text-blue-300">
                O llamanos al:
              </p>
              <p className="text-2xl font-black text-white">{phoneDisplay}</p>
            </div>
          </div>
        </div>
        <div className="absolute right-0 top-0 h-96 w-96 translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-800 opacity-20" />
        <div className="absolute bottom-0 left-0 h-64 w-64 -translate-x-1/2 translate-y-1/2 rounded-full bg-yellow-500 opacity-10" />
      </section>

      <footer className={`border-t py-12 transition-colors duration-300 ${theme.footer}`}>
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-4 md:flex-row">
          <div className="flex items-center gap-3">
            <img src={logoUrl} alt="FACEP logo" className="h-10 w-auto" />
          </div>
          <div className="flex gap-6">
            <button type="button" className={`transition ${theme.footerIcon}`} aria-label="Instagram">
              <Instagram size={24} />
            </button>
            <button type="button" className={`transition ${theme.footerIcon}`} aria-label="Facebook">
              <Facebook size={24} />
            </button>
          </div>
          <p className={`text-xs font-black uppercase tracking-widest ${theme.softText}`}>
            © 2026 FACEP Energy. Todos los derechos reservados.
          </p>
        </div>
      </footer>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir chat de WhatsApp"
        className="group fixed bottom-6 right-6 z-50 flex items-center justify-center md:bottom-8 md:right-8"
      >
        <span className="absolute inline-flex h-16 w-16 animate-ping rounded-full bg-green-500/25" />
        <span className="absolute inline-flex h-16 w-16 animate-pulse rounded-full bg-green-500/15" />
        <span className="relative flex h-[72px] w-[72px] items-center justify-center rounded-full bg-green-500 text-white shadow-2xl transition-all hover:scale-110 md:h-16 md:w-16">
          <MessageCircle size={34} />
        </span>
      </a>
    </div>
  );
}
