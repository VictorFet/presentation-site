'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  ChevronLeft, 
  Menu, 
  X, 
  ArrowRight, 
  CheckCircle2, 
  Shield, 
  Zap, 
  Layers, 
  TrendingUp,
  Wallet,
  ArrowLeftRight,
  Users,
  History,
  Settings,
  Lock,
  Search,
  BarChart3,
  MessageSquare,
  Layout,
  Database,
  Cpu,
  ShieldCheck,
  Clock,
  XCircle
} from 'lucide-react';
import { PRESENTATION_DATA } from '@/lib/presentation-data';
import { cn } from '@/lib/utils';

// --- Components ---

const Navigation = ({ 
  currentSlide, 
  totalSlides, 
  onNext, 
  onPrev, 
  onGoTo,
  isMenuOpen,
  setIsMenuOpen
}: { 
  currentSlide: number; 
  totalSlides: number; 
  onNext: () => void; 
  onPrev: () => void;
  onGoTo: (index: number) => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (val: boolean) => void;
}) => {
  return (
    <>
      {/* Top Bar */}
      <div className="fixed top-0 left-0 w-full z-50 px-4 md:px-6 py-3 md:py-4 flex justify-between items-center bg-black/40 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-2 md:gap-3">
          <div className="w-7 h-7 md:w-8 md:h-8 accent-gradient rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Zap className="w-4 h-4 md:w-5 md:h-5 text-black" fill="currentColor" />
          </div>
          <span className="font-display font-bold text-lg md:text-xl tracking-tight uppercase">
            {PRESENTATION_DATA.title}
          </span>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2">
            {Array.from({ length: totalSlides }).map((_, i) => (
              <button
                key={i}
                onClick={() => onGoTo(i)}
                className={cn(
                  "h-1 rounded-full transition-all duration-300",
                  currentSlide === i ? "w-8 bg-emerald-400" : "w-2 bg-white/20 hover:bg-white/40"
                )}
              />
            ))}
          </div>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Side Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full md:w-80 bg-[#0F0F0F] border-l border-white/10 z-[60] p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-12">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-500">Навигация</h3>
              <button onClick={() => setIsMenuOpen(false)} className="p-2 hover:bg-white/10 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-col gap-2 overflow-y-auto">
              {SLIDES.map((slide, i) => (
                <button
                  key={i}
                  onClick={() => {
                    onGoTo(i);
                    setIsMenuOpen(false);
                  }}
                  className={cn(
                    "text-left px-4 py-3 rounded-xl transition-all flex items-center gap-4 group",
                    currentSlide === i ? "bg-emerald-500/10 text-emerald-400" : "hover:bg-white/5 text-slate-400 hover:text-white"
                  )}
                >
                  <span className="text-xs font-mono opacity-40 group-hover:opacity-100">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-medium">{slide.label}</span>
                </button>
              ))}
            </div>
            <div className="mt-auto pt-8 border-t border-white/5">
              <p className="text-xs text-slate-500 leading-relaxed">
                Commercial Proposal<br />
                © 2026 Solution Architect Team
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Controls */}
      <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 flex items-center gap-3 md:gap-4">
        <button
          onClick={onPrev}
          disabled={currentSlide === 0}
          className="w-10 h-10 md:w-12 md:h-12 rounded-full backdrop-blur-xl bg-white/5 flex items-center justify-center disabled:opacity-20 hover:bg-white/10 transition-all border border-white/10"
        >
          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
        </button>
        <button
          onClick={onNext}
          disabled={currentSlide === totalSlides - 1}
          className="w-10 h-10 md:w-12 md:h-12 rounded-full accent-gradient flex items-center justify-center disabled:opacity-20 hover:scale-105 transition-all shadow-lg shadow-emerald-500/20"
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-black" />
        </button>
      </div>
    </>
  );
};

// --- Slides ---

const HeroSlide = () => (
  <div className="relative min-h-screen flex flex-col justify-center px-6 md:px-24 pt-24 pb-32">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-4xl"
    >
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-8">
        <Zap className="w-3 h-3" /> Presale Proposal 2026
      </div>
      <h1 className="text-4xl md:text-8xl font-display font-bold leading-[1.1] md:leading-[1] mb-8 pb-2 text-gradient">
        {PRESENTATION_DATA.hero.headline}
      </h1>
      <p className="text-xl md:text-2xl text-slate-400 max-w-2xl leading-relaxed mb-12">
        {PRESENTATION_DATA.hero.subheadline}
      </p>
      <div className="flex flex-wrap gap-4">
        <div className="flex items-center gap-4 px-6 py-4 rounded-2xl glass border-white/10">
          <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
            <Shield className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Безопасность</p>
            <p className="font-semibold">AML & Audit Ready</p>
          </div>
        </div>
        <div className="flex items-center gap-4 px-6 py-4 rounded-2xl glass border-white/10">
          <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
            <Clock className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Сроки</p>
            <p className="font-semibold">Launch in 6 Weeks</p>
          </div>
        </div>
      </div>
    </motion.div>
    
    {/* Decorative background element */}
    <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 blur-[120px] rounded-full -z-10" />
  </div>
);

const ContextSlide = () => (
  <div className="min-h-screen flex flex-col justify-center px-6 md:px-24 pt-24 pb-32">
    <div className="grid md:grid-cols-2 gap-16 items-center">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-6xl font-display font-bold mb-8">{PRESENTATION_DATA.context.title}</h2>
        <p className="text-xl text-slate-400 leading-relaxed mb-12">
          {PRESENTATION_DATA.context.description}
        </p>
        <div className="space-y-4">
          {PRESENTATION_DATA.context.challenges.map((challenge, i) => (
            <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
              <div className="mt-1 w-5 h-5 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0">
                <div className="w-2 h-2 rounded-full bg-red-500" />
              </div>
              <p className="text-slate-300">{challenge}</p>
            </div>
          ))}
        </div>
      </motion.div>
      <div className="relative">
        <div className="aspect-square glass rounded-3xl p-8 flex flex-col justify-center items-center text-center">
          <div className="w-24 h-24 accent-gradient rounded-3xl flex items-center justify-center mb-8 shadow-2xl shadow-emerald-500/40">
            <TrendingUp className="w-12 h-12 text-black" />
          </div>
          <h3 className="text-2xl font-bold mb-4">Market Opportunity</h3>
          <p className="text-slate-400">
            Telegram становится главной точкой входа в крипто-экономику. Мы предлагаем решение, которое использует этот тренд на 100%.
          </p>
        </div>
        <div className="absolute -top-4 -right-4 w-24 h-24 bg-emerald-500/20 blur-3xl -z-10" />
      </div>
    </div>
  </div>
);

const ScopeSlide = () => (
  <div className="min-h-screen flex flex-col justify-center px-6 md:px-24 pt-24 pb-32">
    <h2 className="text-3xl md:text-6xl font-display font-bold mb-12">{PRESENTATION_DATA.scope.title}</h2>
    <div className="grid md:grid-cols-2 gap-8">
      <div className="p-8 rounded-3xl bg-emerald-500/5 border border-emerald-500/10">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-3 text-emerald-400">
          <CheckCircle2 className="w-6 h-6" /> Входит в MVP (In Scope)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {PRESENTATION_DATA.scope.in.map((item, i) => (
            <div key={i} className="flex items-center gap-3 text-slate-300 text-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              {item}
            </div>
          ))}
        </div>
      </div>
      <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-3 text-slate-400">
          <XCircle className="w-6 h-6" /> Вне рамок MVP (Out of Scope)
        </h3>
        <div className="grid grid-cols-1 gap-4">
          {PRESENTATION_DATA.scope.out.map((item, i) => (
            <div key={i} className="flex items-center gap-3 text-slate-500 text-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
              {item}
            </div>
          ))}
        </div>
        <p className="mt-8 text-xs text-slate-500 italic">
          * Эти модули могут быть добавлены на этапе Phase 2 как отдельные bounded contexts.
        </p>
      </div>
    </div>
  </div>
);

const OptionsSlide = () => {
  const [activeOption, setActiveOption] = useState(2);

  return (
    <div className="min-h-screen flex flex-col justify-center px-6 md:px-24 pt-24 pb-32">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
        <div>
          <h2 className="text-3xl md:text-6xl font-display font-bold mb-4">Варианты реализации</h2>
          <p className="text-slate-400 max-w-xl">
            Выберите стратегию запуска: быстрый старт через бота или премиальный UX с Mini App.
          </p>
        </div>
        <div className="flex p-1 bg-white/5 rounded-2xl border border-white/10">
          {PRESENTATION_DATA.options.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setActiveOption(opt.id)}
              className={cn(
                "px-6 py-3 rounded-xl text-sm font-bold transition-all",
                activeOption === opt.id ? "bg-emerald-500 text-black shadow-lg shadow-emerald-500/20" : "text-slate-400 hover:text-white"
              )}
            >
              Option {opt.id}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-8 items-stretch">
        <div className="md:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeOption}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="h-full p-8 md:p-12 rounded-[40px] glass border-white/10 relative overflow-hidden"
            >
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center">
                    {activeOption === 1 ? <MessageSquare className="text-emerald-400" /> : <Layout className="text-emerald-400" />}
                  </div>
                  <h3 className="text-3xl font-bold">{PRESENTATION_DATA.options[activeOption - 1].title}</h3>
                </div>
                <p className="text-xl text-slate-300 mb-12 leading-relaxed">
                  {PRESENTATION_DATA.options[activeOption - 1].description}
                </p>
                <div className="grid grid-cols-2 gap-8 mb-12">
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-2">Бюджет</p>
                    <p className="text-3xl font-display font-bold text-emerald-400">{PRESENTATION_DATA.options[activeOption - 1].budget}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-2">Сроки</p>
                    <p className="text-3xl font-display font-bold">{PRESENTATION_DATA.options[activeOption - 1].duration}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {PRESENTATION_DATA.options[activeOption - 1].pros.map((pro, i) => (
                    <div key={i} className="flex items-center gap-3 text-slate-300">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      {pro}
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-emerald-500/5 blur-[100px] rounded-full" />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="md:col-span-5 flex flex-col gap-4">
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 flex-1">
            <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-6">Технический состав</h4>
            <div className="space-y-4">
              {PRESENTATION_DATA.options[activeOption - 1].features.map((f, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-black/40 border border-white/5">
                  <span className="text-slate-300">{f}</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500/40" />
                </div>
              ))}
            </div>
          </div>
          <div className="p-8 rounded-3xl accent-gradient text-black">
            <h4 className="text-sm font-bold uppercase tracking-widest opacity-60 mb-2">Рекомендация</h4>
            <p className="font-bold text-lg leading-tight">
              {activeOption === 2 
                ? "Выбирайте Option 2 для долгосрочного развития продукта и лучшего удержания пользователей." 
                : "Option 1 идеален для проверки гипотезы при ограниченных ресурсах."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const ArchitectureSlide = () => (
  <div className="min-h-screen flex flex-col justify-center px-6 md:px-24 pt-24 pb-32">
    <div className="text-center max-w-3xl mx-auto mb-16">
      <h2 className="text-3xl md:text-6xl font-display font-bold mb-6">{PRESENTATION_DATA.architecture.title}</h2>
      <p className="text-xl text-slate-400">
        {PRESENTATION_DATA.architecture.description}
      </p>
    </div>
    
    <div className="grid md:grid-cols-4 gap-6">
      {PRESENTATION_DATA.architecture.layers.map((layer, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="p-8 rounded-3xl glass border-white/10 flex flex-col items-center text-center group hover:bg-white/10 transition-all"
        >
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <layer.icon className="w-8 h-8 text-emerald-400" />
          </div>
          <h3 className="text-lg font-bold mb-4">{layer.name}</h3>
          <div className="space-y-2">
            {layer.items.map((item, j) => (
              <p key={j} className="text-sm text-slate-400">{item}</p>
            ))}
          </div>
        </motion.div>
      ))}
    </div>

    <div className="mt-16 p-6 rounded-2xl bg-white/5 border border-white/5 flex flex-wrap justify-center gap-12">
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-emerald-500" />
        <span className="text-xs font-bold uppercase tracking-widest text-slate-500">PostgreSQL</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-emerald-500" />
        <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Redis</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-emerald-500" />
        <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Node.js / NestJS</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-emerald-500" />
        <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Docker</span>
      </div>
    </div>
  </div>
);

const SecuritySlide = () => (
  <div className="min-h-screen flex flex-col justify-center px-6 md:px-24 pt-24 pb-32">
    <div className="grid md:grid-cols-2 gap-16 items-center">
      <div>
        <h2 className="text-3xl md:text-6xl font-display font-bold mb-8">{PRESENTATION_DATA.security.title}</h2>
        <div className="grid gap-6">
          {PRESENTATION_DATA.security.points.map((point, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-emerald-500/30 transition-colors">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                {point.title}
              </h3>
              <p className="text-slate-400 leading-relaxed">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="relative hidden md:block">
        <div className="aspect-square rounded-full border border-white/5 p-12 flex items-center justify-center">
          <div className="aspect-square w-full rounded-full border border-emerald-500/10 p-12 flex items-center justify-center animate-pulse">
            <div className="aspect-square w-full rounded-full bg-emerald-500/5 flex items-center justify-center">
              <Lock className="w-32 h-32 text-emerald-500/20" />
            </div>
          </div>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-emerald-500/20 blur-[100px]" />
      </div>
    </div>
  </div>
);

const RoadmapSlide = () => (
  <div className="min-h-screen flex flex-col justify-center px-6 md:px-24 pt-24 pb-32">
    <h2 className="text-3xl md:text-6xl font-display font-bold mb-16 text-center">План реализации</h2>
    <div className="relative max-w-4xl mx-auto w-full">
      {/* Vertical Line */}
      <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2" />
      
      <div className="space-y-12">
        {PRESENTATION_DATA.roadmap.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={cn(
              "relative flex flex-col md:flex-row items-start md:items-center gap-8",
              i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            )}
          >
            {/* Dot */}
            <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-[#0A0A0A] border-2 border-emerald-500 -translate-x-1/2 z-10 shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
            
            {/* Content */}
            <div className="flex-1 pl-16 md:pl-0 md:text-right">
              {i % 2 === 0 ? (
                <div className="md:pr-12">
                  <h3 className="text-xl font-bold mb-1">{step.stage}</h3>
                  <p className="text-emerald-400 font-mono text-sm">{step.duration}</p>
                </div>
              ) : null}
            </div>
            <div className="flex-1 pl-16 md:pl-0 md:text-left">
              {i % 2 !== 0 ? (
                <div className="md:pl-12">
                  <h3 className="text-xl font-bold mb-1">{step.stage}</h3>
                  <p className="text-emerald-400 font-mono text-sm">{step.duration}</p>
                </div>
              ) : null}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
    <div className="mt-16 text-center">
      <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-slate-400">
        <Clock className="w-5 h-5" />
        <span>Общий срок разработки: <strong className="text-white">~6 недель</strong></span>
      </div>
    </div>
  </div>
);

const EstimateSlide = () => {
  const [view, setView] = useState<'opt1' | 'opt2'>('opt2');
  const data = view === 'opt1' ? PRESENTATION_DATA.estimate.option1 : PRESENTATION_DATA.estimate.option2;
  const total = data.reduce((acc, curr) => acc + curr.cost, 0);

  return (
    <div className="min-h-screen flex flex-col justify-center px-6 md:px-24 pt-24 pb-32">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
        <div>
          <h2 className="text-3xl md:text-6xl font-display font-bold mb-4">Смета проекта</h2>
          <p className="text-slate-400 max-w-xl">
            Прозрачная оценка трудозатрат по ролям. Все суммы указаны в USD.
          </p>
        </div>
        <div className="flex p-1 bg-white/5 rounded-2xl border border-white/10">
          <button
            onClick={() => setView('opt1')}
            className={cn(
              "px-6 py-2 rounded-xl text-sm font-bold transition-all",
              view === 'opt1' ? "bg-white text-black" : "text-slate-400"
            )}
          >
            Option 1
          </button>
          <button
            onClick={() => setView('opt2')}
            className={cn(
              "px-6 py-2 rounded-xl text-sm font-bold transition-all",
              view === 'opt2' ? "bg-white text-black" : "text-slate-400"
            )}
          >
            Option 2
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="space-y-2">
          {data.map((item, i) => (
            <div key={i} className="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-colors group">
              <span className="text-slate-400 group-hover:text-white transition-colors">{item.role}</span>
              <div className="flex items-center gap-4">
                <div className="h-px w-24 bg-white/10 hidden sm:block" />
                <span className="font-mono font-bold">${item.cost.toLocaleString()}</span>
              </div>
            </div>
          ))}
          <div className="mt-6 p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex justify-between items-center">
            <span className="text-xl font-bold">Итого (Estimate)</span>
            <span className="text-3xl font-display font-bold text-emerald-400">${total.toLocaleString()}</span>
          </div>
        </div>
        
        <div className="space-y-6">
          <div className="p-8 rounded-3xl glass border-white/10">
            <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-6">Важные примечания</h4>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                </div>
                <p className="text-sm text-slate-400">Внешние расходы (AML provider, Cloud, Blockchain fees) оплачиваются отдельно.</p>
              </div>
              <div className="flex gap-4">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                </div>
                <p className="text-sm text-slate-400">Оценка включает PM Reserve для компенсации неопределенности на этапе MVP.</p>
              </div>
              <div className="flex gap-4">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                </div>
                <p className="text-sm text-slate-400">Срок действия предложения: 30 дней.</p>
              </div>
            </div>
          </div>
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
            <p className="text-slate-400 text-sm leading-relaxed">
              Мы предлагаем фиксированную стоимость (Fixed Price) на основе данного scope, что гарантирует предсказуемость бюджета для вашего бизнеса.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const WhyUsSlide = () => (
  <div className="min-h-screen flex flex-col justify-center px-6 md:px-24 pt-24 pb-32">
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-6xl font-display font-bold mb-6">Почему мы?</h2>
      <p className="text-xl text-slate-400 max-w-2xl mx-auto">
        Мы не просто пишем код. Мы строим финансовые продукты с учетом всех операционных и технических рисков.
      </p>
    </div>
    <div className="grid md:grid-cols-3 gap-8">
      {PRESENTATION_DATA.whyUs.map((item, i) => (
        <div key={i} className="p-10 rounded-[40px] glass border-white/10 flex flex-col items-center text-center group hover:bg-white/10 transition-all">
          <div className="w-20 h-20 rounded-3xl bg-emerald-500/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
            {i === 0 ? <Zap className="w-10 h-10 text-emerald-400" /> : i === 1 ? <Shield className="w-10 h-10 text-emerald-400" /> : <TrendingUp className="w-10 h-10 text-emerald-400" />}
          </div>
          <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
          <p className="text-slate-400 leading-relaxed">
            {item.description}
          </p>
        </div>
      ))}
    </div>
  </div>
);

const ClosingSlide = () => (
  <div className="min-h-screen flex flex-col justify-center items-center text-center px-6 md:px-24 pt-24 pb-32 relative overflow-hidden">
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      className="max-w-4xl relative z-10"
    >
      <h2 className="text-4xl md:text-8xl font-display font-bold mb-8 text-gradient">Готовы к запуску?</h2>
      <p className="text-xl md:text-2xl text-slate-400 mb-12 max-w-2xl mx-auto">
        Давайте обсудим детали и выберем оптимальный вариант реализации для вашего бизнеса.
      </p>
      <div className="flex flex-col sm:flex-row gap-6 justify-center">
        <a 
          href="https://t.me/VictorFetisov" 
          target="_blank" 
          rel="noopener noreferrer"
          className="px-12 py-6 rounded-2xl accent-gradient text-black font-bold text-xl hover:scale-105 transition-all shadow-2xl shadow-emerald-500/40 flex items-center justify-center gap-3"
        >
          Обсудить сотрудничество <ArrowRight className="w-6 h-6" />
        </a>
        <a 
          href="https://docs.google.com/document/d/1Dl7wCty1gAi8Xpphd9MIR_Qe8qoUO8J-0enH1WIS02A/edit?usp=sharing" 
          target="_blank" 
          rel="noopener noreferrer"
          className="px-12 py-6 rounded-2xl glass border-white/10 font-bold text-xl hover:bg-white/10 transition-all flex items-center justify-center"
        >
          ТЗ и Смета проекта
        </a>
      </div>
    </motion.div>
    
    {/* Background effects */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/5 blur-[150px] rounded-full -z-10" />
    <div className="absolute -bottom-20 left-0 right-0 h-64 bg-gradient-to-t from-emerald-500/10 to-transparent -z-10" />
  </div>
);

// --- Main Page ---

const SLIDES = [
  { component: HeroSlide, label: "Введение" },
  { component: ContextSlide, label: "Контекст" },
  { component: ScopeSlide, label: "Объем работ" },
  { component: OptionsSlide, label: "Варианты" },
  { component: ArchitectureSlide, label: "Архитектура" },
  { component: SecuritySlide, label: "Безопасность" },
  { component: RoadmapSlide, label: "Дорожная карта" },
  { component: EstimateSlide, label: "Смета" },
  { component: WhyUsSlide, label: "О нас" },
  { component: ClosingSlide, label: "Финал" },
];

export default function PresentationPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [direction, setDirection] = useState(0);

  const nextSlide = () => {
    if (currentSlide < SLIDES.length - 1) {
      setDirection(1);
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  // Scroll to top on slide change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentSlide]);

  const CurrentSlideComponent = SLIDES[currentSlide].component;

  return (
    <main className="min-h-screen w-full relative bg-[#0A0A0A] overflow-x-hidden">
      <Navigation 
        currentSlide={currentSlide} 
        totalSlides={SLIDES.length} 
        onNext={nextSlide} 
        onPrev={prevSlide}
        onGoTo={goToSlide}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />

      <div className="relative w-full">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            initial={{ opacity: 0, x: direction * 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -50 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            <CurrentSlideComponent />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Progress Bar */}
      <div className="fixed bottom-0 left-0 h-1 bg-white/5 w-full z-50">
        <motion.div 
          className="h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
          initial={{ width: 0 }}
          animate={{ width: `${((currentSlide + 1) / SLIDES.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </main>
  );
}
