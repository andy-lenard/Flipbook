import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CloudUpload, 
  ArrowRight, 
  CheckCircle, 
  Zap, 
  Layout as LayoutIcon, 
  Palette, 
  Sparkles, 
  MousePointer2, 
  Rocket, 
  Settings, 
  HelpCircle, 
  Volume2, 
  ZoomIn, 
  Maximize2, 
  ChevronRight, 
  MoreHorizontal, 
  Wand2,
  Search,
  Share2,
  ArrowLeft,
  BookOpen,
  Menu,
  X
} from 'lucide-react';
import { cn } from './lib/utils';
import { Screen, EditorSettings, PageProperties } from './types';

// --- Components ---

const Navbar = ({ onNavigate }: { onNavigate: (screen: Screen) => void }) => (
  <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl flex justify-between items-center px-8 h-16 border-b border-outline-variant/10">
    <div className="flex items-center gap-8">
      <span 
        className="text-xl font-black text-primary font-headline tracking-tight cursor-pointer"
        onClick={() => onNavigate('landing')}
      >
        DigitalArchitect
      </span>
      <div className="hidden md:flex gap-6">
        {['Features', 'Pricing', 'Showcase', 'Documentation'].map((item) => (
          <a key={item} href="#" className="text-on-surface-variant hover:text-primary font-bold text-sm transition-colors">
            {item}
          </a>
        ))}
      </div>
    </div>
    <div className="flex gap-4">
      <button className="px-4 py-2 text-on-surface-variant hover:text-primary font-bold text-sm transition-all">
        Log In
      </button>
      <button className="px-6 py-2 cta-gradient text-white rounded-lg font-bold text-sm shadow-sm hover:shadow-md transition-all active:scale-95">
        Try for Free
      </button>
    </div>
  </nav>
);

const LandingPage = ({ onStart }: { onStart: () => void }) => (
  <div className="pt-16">
    <section className="relative px-8 py-24 md:py-32 overflow-hidden bg-surface">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative z-10"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold text-primary leading-[1.1] tracking-tighter mb-6">
            Static PDFs to <span className="text-primary-container">Living</span> Flipbooks.
          </h1>
          <p className="text-lg md:text-xl text-on-surface-variant mb-10 max-w-xl leading-relaxed">
            Transform your boring documents into immersive, page-turning digital experiences in seconds. Professional-grade results, <strong>completely free forever</strong>.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 bg-secondary-container text-on-secondary-container px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <CheckCircle size={14} />
              100% Free - No Limits
            </div>
            <div className="flex items-center gap-2 bg-on-primary-container text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <Zap size={14} />
              Lightning Fast Conversion
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative"
        >
          <div className="bg-surface-container-lowest rounded-xl p-8 shadow-xl border border-outline-variant/15">
            <div 
              onClick={onStart}
              className="border-2 border-dashed border-primary-container/30 bg-surface-container-low rounded-lg p-12 text-center flex flex-col items-center justify-center group cursor-pointer hover:bg-surface-container transition-colors"
            >
              <div className="w-20 h-20 bg-primary-container/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <CloudUpload className="text-primary" size={40} />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-2">Upload your PDF</h3>
              <p className="text-on-surface-variant mb-6">Drag and drop or browse to get started for free</p>
              <button className="cta-gradient text-white font-bold px-8 py-3 rounded-lg flex items-center gap-2 hover:shadow-lg transition-all">
                Select Document
                <ArrowRight size={20} />
              </button>
              <p className="mt-6 text-xs text-outline font-medium">Supported formats: PDF, DOCX (Max 100MB)</p>
            </div>
          </div>
          <div className="absolute -z-10 -top-12 -right-12 w-64 h-64 bg-primary-container/10 blur-3xl rounded-full" />
          <div className="absolute -z-10 -bottom-12 -left-12 w-48 h-48 bg-secondary-container/20 blur-3xl rounded-full" />
        </motion.div>
      </div>
    </section>

    <section className="py-24 px-8 bg-surface-container-low">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-primary font-bold text-sm uppercase tracking-[0.2em] block mb-4">The Editorial Edge</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-primary tracking-tight">Engineered for Engagement</h2>
          </div>
          <p className="text-on-surface-variant max-w-sm text-sm">Our platform combines Swiss-style readability with advanced interactive physics for the perfect reading experience.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/5 flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1 order-2 md:order-1">
              <BookOpen className="text-secondary mb-4" size={32} />
              <h3 className="text-2xl font-bold text-primary mb-4">Realistic Page Turning</h3>
              <p className="text-on-surface-variant leading-relaxed">Proprietary physics engine that mimics the tactile sensation of high-quality paper. Sound effects and haptic feedback included.</p>
            </div>
            <div className="flex-1 order-1 md:order-2 w-full h-48 rounded-lg overflow-hidden bg-surface-container-high">
              <img 
                src="https://picsum.photos/seed/book/800/600" 
                alt="Book" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="bg-primary text-white p-8 rounded-xl shadow-sm flex flex-col">
            <Palette className="text-on-primary-container mb-4" size={32} />
            <h3 className="text-2xl font-bold mb-4">Custom Backgrounds</h3>
            <p className="text-on-primary-container/80 leading-relaxed">Match your brand's DNA with curated environmental textures and immersive ambient lighting.</p>
            <div className="mt-auto pt-8 flex gap-2">
              <div className="w-8 h-8 rounded-full bg-slate-800 border-2 border-white/20" />
              <div className="w-8 h-8 rounded-full bg-teal-800 border-2 border-white/20" />
              <div className="w-8 h-8 rounded-full bg-orange-100 border-2 border-white/20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
);

const ConversionScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 1;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="pt-32 pb-24 min-h-screen px-6 max-w-7xl mx-auto flex flex-col items-center">
      <div className="text-center mb-16">
        <h1 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tighter text-on-surface mb-4">
          Converting PDF to Interactive Flipbook...
        </h1>
        <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">
          We're meticulously layering and optimizing each page for the perfect digital viewing experience.
        </p>
      </div>

      <div className="relative w-full max-w-4xl aspect-video bg-surface-container-low rounded-xl mb-12 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-surface-tint/[0.02] pointer-events-none" />
        <div className="perspective-lg flex items-center justify-center">
          <motion.div 
            animate={{ rotateY: [-20, -10, -20], rotateX: [10, 5, 10] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-64 h-80 bg-surface-container-lowest rounded-lg book-shadow flex items-center justify-center border-l-4 border-primary"
          >
            <img 
              src="https://picsum.photos/seed/arch/400/500" 
              alt="Preview" 
              className="w-full h-full object-cover opacity-60 rounded-lg"
              referrerPolicy="no-referrer"
            />
            <motion.div 
              animate={{ rotateY: [-110, 0, -110] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 bg-surface-container-lowest rounded-lg origin-left border-l-2 border-outline-variant/20 shadow-xl"
            />
          </motion.div>
        </div>

        <div className="absolute bottom-12 left-12 right-12">
          <div className="flex justify-between items-end mb-3">
            <span className="font-label text-xs uppercase tracking-widest text-primary font-bold">
              Processing Page {Math.floor(progress * 0.48)} of 48
            </span>
            <span className="font-headline font-bold text-xl text-primary">{progress}%</span>
          </div>
          <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-primary to-primary-container rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        <div className="bg-surface-container-lowest p-8 rounded-xl flex flex-col justify-between">
          <div>
            <h3 className="font-headline text-xl font-bold mb-2">Need to stop?</h3>
            <p className="text-on-surface-variant text-sm mb-6 leading-relaxed">You can cancel the conversion now. Your original PDF will remain in your library.</p>
          </div>
          <button className="w-full py-3 text-red-600 border-2 border-red-100 hover:bg-red-50 rounded-lg font-bold transition-colors">
            Cancel Conversion
          </button>
        </div>
        <div className="md:col-span-2 bg-secondary-container/20 p-8 rounded-xl relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="text-secondary" />
              <h3 className="font-headline text-xl font-bold text-on-secondary-container">Sharing Your Masterpiece</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { title: 'Direct URL', desc: 'Instantly copy the live link once processing is complete.' },
                { title: 'Social Embed', desc: 'Use our smart-embed snippets for high-fidelity previews.' },
                { title: 'Email Campaign', desc: 'Export a GIF of the page-flip to include in newsletters.' },
                { title: 'QR Generation', desc: 'Generate branded QR codes for physical marketing.' }
              ].map((tip, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center shrink-0">
                    <span className="font-label text-xs font-bold text-on-secondary-container">0{i+1}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm mb-1">{tip.title}</h4>
                    <p className="text-on-surface-variant text-xs leading-normal">{tip.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const EditorScreen = ({ onPreview }: { onPreview: () => void }) => {
  const [settings, setSettings] = useState<EditorSettings>({
    pageThickness: 0.5,
    shadowIntensity: 50,
    pageTurnSFX: true
  });

  const [properties, setProperties] = useState<PageProperties>({
    bleed: '3mm',
    finish: 'matte'
  });

  return (
    <div className="flex h-screen pt-16 overflow-hidden">
      <aside className="w-64 border-r border-outline-variant/10 bg-surface-container-low flex flex-col py-6">
        <div className="px-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center text-white shadow-sm">
              <BookOpen size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-primary font-headline leading-tight">Flipbook Editor</h2>
              <p className="text-[10px] text-outline font-label uppercase tracking-wider">v1.2.0</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 space-y-1">
          {[
            { icon: LayoutIcon, label: 'Layout', active: true },
            { icon: Palette, label: 'Backgrounds' },
            { icon: Sparkles, label: 'Effects' },
            { icon: MousePointer2, label: 'Interactivity' },
            { icon: Rocket, label: 'Publish' }
          ].map((item) => (
            <a 
              key={item.label}
              href="#" 
              className={cn(
                "flex items-center gap-3 px-4 py-3 text-sm font-medium mx-2 rounded-lg transition-all",
                item.active ? "bg-white text-primary shadow-sm" : "text-on-surface-variant hover:bg-surface-container-high"
              )}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
        <div className="px-4 mt-auto space-y-1">
          <button 
            onClick={onPreview}
            className="w-full mb-6 bg-secondary text-white py-2.5 rounded-lg font-bold text-sm shadow-sm hover:translate-x-1 transition-transform"
          >
            Preview Mode
          </button>
          <a href="#" className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-on-surface-variant hover:bg-surface-container-high rounded-lg mx-2">
            <Settings size={18} />
            <span>Settings</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-on-surface-variant hover:bg-surface-container-high rounded-lg mx-2">
            <HelpCircle size={18} />
            <span>Help</span>
          </a>
        </div>
      </aside>

      <main className="flex-1 bg-surface relative flex flex-col overflow-hidden">
        <header className="h-20 flex items-center justify-between px-10 border-b border-outline-variant/10">
          <div className="flex items-center gap-12">
            <div className="flex flex-col">
              <label className="text-[10px] font-bold uppercase tracking-widest text-outline mb-1">Page Thickness</label>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-primary">{settings.pageThickness}mm</span>
                <input 
                  type="range" 
                  min="0.1" max="2.0" step="0.1"
                  value={settings.pageThickness}
                  onChange={(e) => setSettings({ ...settings, pageThickness: parseFloat(e.target.value) })}
                  className="w-24 accent-primary h-1 bg-surface-container-highest rounded-full appearance-none" 
                />
                <span className="text-xs font-semibold text-outline">2.0mm</span>
              </div>
            </div>
            <div className="flex flex-col">
              <label className="text-[10px] font-bold uppercase tracking-widest text-outline mb-1">Shadow Intensity</label>
              <div className="flex items-center gap-3">
                <Sparkles size={14} className="text-outline" />
                <input 
                  type="range" 
                  value={settings.shadowIntensity}
                  onChange={(e) => setSettings({ ...settings, shadowIntensity: parseInt(e.target.value) })}
                  className="w-24 accent-primary h-1 bg-surface-container-highest rounded-full appearance-none" 
                />
                <Palette size={14} className="text-outline" />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-full">
              <Volume2 size={16} className="text-secondary" />
              <span className="text-xs font-bold text-on-surface-variant">Page Turn SFX</span>
              <button 
                onClick={() => setSettings({ ...settings, pageTurnSFX: !settings.pageTurnSFX })}
                className={cn(
                  "w-8 h-4 rounded-full relative transition-colors",
                  settings.pageTurnSFX ? "bg-secondary" : "bg-outline-variant"
                )}
              >
                <div className={cn(
                  "absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all",
                  settings.pageTurnSFX ? "right-0.5" : "left-0.5"
                )} />
              </button>
            </div>
            <div className="flex gap-2">
              <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-white border border-outline-variant/15 text-on-surface-variant hover:bg-surface-container-high">
                <ZoomIn size={18} />
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-white border border-outline-variant/15 text-on-surface-variant hover:bg-surface-container-high">
                <Maximize2 size={18} />
              </button>
            </div>
          </div>
        </header>

        <div className="flex-1 flex items-center justify-center p-12 bg-surface-container-low relative">
          <div className="absolute -left-8 top-12 z-0 opacity-10">
            <h1 className="font-headline text-[8rem] font-extrabold text-primary-container leading-none select-none -rotate-12">DRAFT</h1>
          </div>
          
          <div className="flex gap-1 relative z-10 scale-110">
            <div className="w-[400px] h-[560px] bg-white rounded-l-lg overflow-hidden relative shadow-2xl">
              <img 
                src="https://picsum.photos/seed/portrait/800/1120" 
                alt="Page 1" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 text-[10px] font-bold text-white/80 tracking-widest mix-blend-difference">01 / ARCHITECTURE SERIES</div>
            </div>
            <div className="w-3 bg-gradient-to-r from-black/10 via-black/30 to-black/10" />
            <div className="w-[400px] h-[560px] bg-white rounded-r-lg overflow-hidden relative shadow-2xl">
              <div className="p-12 h-full flex flex-col">
                <div className="w-12 h-1 bg-primary mb-8" />
                <h3 className="font-headline text-3xl font-bold text-on-surface mb-6 leading-tight">The Brutalist<br/>Metropolis</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-8">Exploring the intersection of raw concrete and urban light through a digital lens. Every texture, every shadow tells a story of permanence in an ephemeral world.</p>
                <div className="mt-auto flex items-end justify-between">
                  <div className="space-y-1">
                    <div className="w-32 h-2 bg-surface-container-highest rounded-full" />
                    <div className="w-24 h-2 bg-surface-container-highest rounded-full" />
                  </div>
                  <span className="text-[10px] font-bold text-outline tracking-widest">02</span>
                </div>
              </div>
            </div>
            <div className="absolute -right-16 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 group cursor-pointer">
              <div className="w-12 h-12 rounded-full bg-secondary text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <ChevronRight size={24} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-tighter text-secondary">Flip Page</span>
            </div>
          </div>

          <div className="absolute bottom-10 right-10 w-72 glass-panel rounded-xl border border-white/40 p-6 z-20 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-headline text-sm font-bold text-primary">Page Properties</h4>
              <MoreHorizontal size={16} className="text-outline" />
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-outline">Bleed</span>
                <span className="text-xs font-bold text-on-surface">{properties.bleed}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-outline">Finish</span>
                <div className="flex gap-1">
                  <button 
                    onClick={() => setProperties({ ...properties, finish: 'matte' })}
                    className={cn(
                      "px-2 py-0.5 text-[10px] font-bold rounded-full transition-colors",
                      properties.finish === 'matte' ? "bg-secondary-container text-on-secondary-container" : "bg-surface-container-highest text-outline"
                    )}
                  >
                    Matte
                  </button>
                  <button 
                    onClick={() => setProperties({ ...properties, finish: 'gloss' })}
                    className={cn(
                      "px-2 py-0.5 text-[10px] font-bold rounded-full transition-colors",
                      properties.finish === 'gloss' ? "bg-secondary-container text-on-secondary-container" : "bg-surface-container-highest text-outline"
                    )}
                  >
                    Gloss
                  </button>
                </div>
              </div>
              <div className="pt-4 border-t border-outline-variant/10">
                <button className="w-full py-2 bg-primary-container text-white rounded-lg text-xs font-bold flex items-center justify-center gap-2 hover:bg-primary transition-colors">
                  <Wand2 size={14} />
                  Auto-Optimize Page
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-10 flex items-center gap-4 text-[10px] font-bold text-outline uppercase tracking-[0.2em] z-10">
          <span>Viewport: 100%</span>
          <span className="w-1 h-1 bg-outline-variant rounded-full" />
          <span>Active Layer: Photography_Main</span>
          <span className="w-1 h-1 bg-outline-variant rounded-full" />
          <span className="text-secondary">Syncing Changes...</span>
        </div>
      </main>
    </div>
  );
};

const ViewerScreen = ({ onExit }: { onExit: () => void }) => {
  return (
    <div className="h-screen flex flex-col overflow-hidden bg-surface">
      <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-auto px-6 h-14 glass-panel rounded-full shadow-lg flex items-center justify-between gap-8 border border-white/20">
        <div className="flex items-center gap-3">
          <span className="text-primary font-headline font-black text-lg tracking-tight">DigitalArchitect</span>
          <div className="h-4 w-[1px] bg-outline-variant/30" />
          <span className="text-on-surface-variant text-sm font-medium">Interactive Report 2024</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 text-on-surface-variant hover:bg-surface-container-high rounded-full transition-all active:scale-90">
            <Search size={18} />
          </button>
          <button className="p-2 text-on-surface-variant hover:bg-surface-container-high rounded-full transition-all active:scale-90">
            <Share2 size={18} />
          </button>
          <button 
            onClick={onExit}
            className="p-2 text-on-surface-variant hover:bg-surface-container-high rounded-full transition-all active:scale-90"
          >
            <X size={18} />
          </button>
        </div>
      </header>

      <main className="relative flex-1 flex items-center justify-center overflow-hidden bg-surface-container-low">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img 
            src="https://picsum.photos/seed/office/1920/1080?blur=10" 
            alt="Background" 
            className="w-full h-full object-cover grayscale-[0.3]"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-20 flex flex-col items-center gap-12 w-full max-w-7xl px-12">
          <div className="flex items-center justify-center w-full aspect-[16/10] perspective-lg">
            <div className="relative w-1/2 h-full bg-white rounded-l-lg shadow-2xl flex flex-col p-12 overflow-hidden ring-1 ring-black/5">
              <img 
                src="https://picsum.photos/seed/chart/800/600" 
                alt="Chart" 
                className="w-full h-2/3 object-cover rounded mb-8"
                referrerPolicy="no-referrer"
              />
              <div className="space-y-4">
                <h2 className="font-headline text-3xl text-on-surface font-bold leading-tight">Quarterly Growth<br/>Architectures</h2>
                <p className="text-on-surface-variant leading-relaxed">Systematic overview of digital asset appreciation within the architectural visualization sector.</p>
              </div>
            </div>
            <div className="w-2 h-[98%] bg-gradient-to-r from-slate-300 via-slate-100 to-slate-300 shadow-xl z-30" />
            <div className="relative w-1/2 h-full bg-white rounded-r-lg shadow-2xl flex flex-col p-12 overflow-hidden ring-1 ring-black/5">
              <div className="space-y-8 h-full">
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-40 bg-surface-container rounded-lg flex items-center justify-center p-4">
                    <LayoutIcon className="text-primary/40" size={40} />
                  </div>
                  <div className="h-40 bg-surface-container rounded-lg flex items-center justify-center p-4">
                    <Sparkles className="text-primary/40" size={40} />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-headline text-xl text-primary font-bold mb-4">Executive Summary</h3>
                  <div className="space-y-4">
                    <div className="h-3 w-3/4 bg-surface-container-highest rounded-full" />
                    <div className="h-3 w-full bg-surface-container-highest rounded-full" />
                    <div className="h-3 w-5/6 bg-surface-container-highest rounded-full" />
                    <div className="h-3 w-2/3 bg-surface-container-highest rounded-full" />
                  </div>
                </div>
                <div className="flex justify-between items-center mt-auto border-t border-surface-container pt-4">
                  <span className="text-xs font-label text-outline uppercase tracking-widest">Page 04 — 05</span>
                  <div className="flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <div className="w-2 h-2 rounded-full bg-outline-variant" />
                    <div className="w-2 h-2 rounded-full bg-outline-variant" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-8 glass-panel px-8 py-4 rounded-full shadow-2xl border border-white/30">
            <button className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors">
              <ArrowLeft size={16} />
              <span className="text-sm font-medium">Prev</span>
            </button>
            <div className="flex items-center gap-4 bg-surface-container-high/50 px-4 py-2 rounded-lg">
              <span className="font-bold text-primary">04</span>
              <span className="text-outline">/</span>
              <span className="text-on-surface-variant font-medium">48</span>
            </div>
            <button className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors">
              <span className="text-sm font-medium">Next</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="absolute right-8 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-4">
          <div className="flex flex-col glass-panel p-2 rounded-xl shadow-xl border border-white/20">
            <button className="p-3 text-on-surface-variant hover:bg-primary-container hover:text-white rounded-lg transition-all mb-1">
              <ZoomIn size={20} />
            </button>
            <button className="p-3 text-on-surface-variant hover:bg-primary-container hover:text-white rounded-lg transition-all mb-1">
              <Search size={20} />
            </button>
            <div className="h-[1px] w-8 mx-auto bg-outline-variant/30 my-1" />
            <button className="p-3 text-on-surface-variant hover:bg-primary-container hover:text-white rounded-lg transition-all">
              <Maximize2 size={20} />
            </button>
          </div>
          <button className="glass-panel p-4 rounded-xl shadow-xl border border-white/20 text-on-surface-variant hover:text-secondary transition-all">
            <BookOpen size={20} />
          </button>
        </div>
      </main>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');

  return (
    <div className="min-h-screen bg-surface selection:bg-primary/20">
      {currentScreen !== 'editor' && currentScreen !== 'viewer' && (
        <Navbar onNavigate={setCurrentScreen} />
      )}
      
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {currentScreen === 'landing' && (
            <LandingPage onStart={() => setCurrentScreen('conversion')} />
          )}
          {currentScreen === 'conversion' && (
            <ConversionScreen onComplete={() => setCurrentScreen('editor')} />
          )}
          {currentScreen === 'editor' && (
            <EditorScreen onPreview={() => setCurrentScreen('viewer')} />
          )}
          {currentScreen === 'viewer' && (
            <ViewerScreen onExit={() => setCurrentScreen('editor')} />
          )}
        </motion.div>
      </AnimatePresence>

      <footer className="bg-surface-container-low border-t border-outline-variant/10 w-full py-12 px-8 mt-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-7xl mx-auto">
          <div>
            <h5 className="font-headline text-xs uppercase tracking-widest text-primary font-bold mb-6">Product</h5>
            <ul className="space-y-4">
              {['Features', 'Showcase', 'Updates'].map(item => (
                <li key={item}><a href="#" className="text-xs uppercase tracking-widest text-outline hover:text-primary transition-all">{item}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="font-headline text-xs uppercase tracking-widest text-primary font-bold mb-6">Resources</h5>
            <ul className="space-y-4">
              {['Documentation', 'API Reference', 'Guides'].map(item => (
                <li key={item}><a href="#" className="text-xs uppercase tracking-widest text-outline hover:text-primary transition-all">{item}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="font-headline text-xs uppercase tracking-widest text-primary font-bold mb-6">Company</h5>
            <ul className="space-y-4">
              {['About Us', 'Careers', 'Privacy Policy'].map(item => (
                <li key={item}><a href="#" className="text-xs uppercase tracking-widest text-outline hover:text-primary transition-all">{item}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="font-headline text-xs uppercase tracking-widest text-primary font-bold mb-6">Newsletter</h5>
            <p className="text-xs text-outline mb-4">Stay updated with our latest design trends.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email" 
                className="w-full bg-surface-container-high border-0 rounded-l-lg text-xs focus:ring-2 focus:ring-primary"
              />
              <button className="bg-primary text-white px-4 rounded-r-lg hover:bg-primary-container transition-colors">
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-outline-variant/15 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-xs uppercase tracking-widest text-outline">© 2024 DigitalArchitect. All rights reserved.</span>
          <div className="flex gap-6">
            <Share2 size={16} className="text-outline hover:text-primary cursor-pointer" />
            <HelpCircle size={16} className="text-outline hover:text-primary cursor-pointer" />
          </div>
        </div>
      </footer>
    </div>
  );
}
