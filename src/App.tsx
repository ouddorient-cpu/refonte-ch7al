/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  MapPin, 
  Plus, 
  Home, 
  TrendingUp, 
  User, 
  Bell, 
  Filter, 
  ChevronRight,
  Store,
  ShoppingBasket,
  Milk,
  Utensils,
  Sparkles,
  History,
  Info,
  Camera,
  X,
  Check,
  ChevronLeft,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface PriceUpdate {
  id: string;
  product: string;
  price: number;
  oldPrice?: number;
  category: string;
  store: string;
  location: string;
  timeAgo: string;
  user: string;
  isTrended?: boolean;
}

interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
}

// --- Mock Data ---
const CATEGORIES: Category[] = [
  { id: 'all', name: 'Tous', icon: <ShoppingBasket className="w-5 h-5" /> },
  { id: 'grocery', name: 'Épicerie', icon: <Utensils className="w-5 h-5" /> },
  { id: 'drinks', name: 'Boissons', icon: <Milk className="w-5 h-5" /> },
  { id: 'dairy', name: 'Crèmerie', icon: <History className="w-5 h-5" /> },
  { id: 'hygiene', name: 'Hygiène', icon: <Sparkles className="w-5 h-5" /> },
];

const RECENT_UPDATES: PriceUpdate[] = [
  {
    id: '1',
    product: 'Pain de Mie (Grand)',
    price: 13.5,
    oldPrice: 15.0,
    category: 'grocery',
    store: 'Hanout Mouhoub',
    location: 'Bourgogne, Casablanca',
    timeAgo: '2m ago',
    user: 'Amine_K',
    isTrended: true
  },
  {
    id: '2',
    product: 'Lait Centrale (1L)',
    price: 7.0,
    category: 'dairy',
    store: 'Hanout El Haj',
    location: 'Maarif, Casablanca',
    timeAgo: '15m ago',
    user: 'Sara_M'
  },
  {
    id: '3',
    product: 'Huile Lesieur (5L)',
    price: 98.0,
    oldPrice: 105.0,
    category: 'grocery',
    store: 'Bim El Harti',
    location: 'Sidi Maârouf, Casablanca',
    timeAgo: '1h ago',
    user: 'Youssef77',
    isTrended: true
  },
  {
    id: '4',
    product: 'Coca-Cola (1.5L)',
    price: 11.0,
    category: 'drinks',
    store: 'Hanout Lmoussaada',
    location: 'Gauthier, Casablanca',
    timeAgo: '2h ago',
    user: 'Nora_T'
  }
];

// --- Components ---

const Header = () => (
  <header className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
    <div className="relative w-full max-w-md group">
      <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
        <Search className="h-4 w-4 text-ink-light group-focus-within:text-primary transition-colors" />
      </div>
      <input 
        type="text" 
        placeholder="Rechercher un produit (Lait, Farine, Huile...)" 
        className="block w-full pl-12 pr-5 py-3 bg-surface border border-border-subtle rounded-full focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm text-ink placeholder-ink-light"
      />
    </div>
    
    <div className="flex items-center gap-4 self-end md:self-auto">
      <div className="bg-ink text-white px-5 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 shadow-sm">
        <MapPin className="w-3.5 h-3.5" /> Casablanca (Maarif)
      </div>
      <button className="p-2.5 rounded-full bg-surface border border-border-subtle text-ink-light hover:text-ink hover:border-ink transition-colors relative">
        <Bell className="w-5 h-5" />
        <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-red-500 rounded-full border border-surface"></span>
      </button>
    </div>
  </header>
);

const CategoryScroll = ({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) => (
  <div className="flex overflow-x-auto gap-3 py-4 no-scrollbar mb-6">
    {CATEGORIES.map((cat, idx) => (
      <motion.button
        key={cat.id}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: idx * 0.05 }}
        onClick={() => onSelect(cat.id)}
        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all whitespace-nowrap font-bold text-xs uppercase tracking-wider border ${
          selected === cat.id 
            ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' 
            : 'bg-surface border-border-subtle text-ink-light hover:border-ink shadow-polish'
        }`}
      >
        {cat.icon}
        <span>{cat.name}</span>
      </motion.button>
    ))}
  </div>
);

const PriceCard = ({ item }: { item: PriceUpdate; key?: string }) => (
  <motion.div 
    layout
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-surface p-4 rounded-[20px] border border-transparent shadow-polish hover:border-primary transition-all group cursor-pointer flex flex-col"
  >
    <div className="aspect-[4/3] w-full bg-gray-50 rounded-xl mb-4 flex items-center justify-center text-4xl group-hover:bg-primary/5 transition-colors">
      {item.category === 'dairy' ? '🥛' : item.category === 'drinks' ? '🥤' : item.category === 'grocery' ? '🍶' : item.category === 'hygiene' ? '🧼' : '🛒'}
    </div>
    
    <div className="bg-primary text-white inline-block px-3 py-1 rounded-lg font-extrabold text-lg mb-2 self-start">
      {item.price.toFixed(2)} DH
    </div>
    
    <h3 className="font-bold text-ink text-base mb-1 line-clamp-1">{item.product}</h3>
    
    <div className="flex items-center gap-1 text-xs text-ink-light mb-auto">
      <Store className="w-3.5 h-3.5" /> {item.store}
    </div>
    
    <div className="mt-3">
      <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${item.isTrended ? 'bg-primary/10 text-primary-dark' : 'bg-red-50 text-red-500'}`}>
        {item.isTrended ? '↓ PROMOTION' : '↑ HAUSSE'}
      </span>
    </div>
    
    <div className="flex items-center gap-2 mt-4 pt-3 border-t border-border-subtle">
      <div className="w-6 h-6 rounded-full bg-gray-200"></div>
      <div className="text-[10px] text-ink-light flex items-center justify-between flex-1">
        <span>Posté par @{item.user}</span>
        <span className="font-medium">{item.timeAgo}</span>
      </div>
    </div>
  </motion.div>
);

const Sidebar = ({ selectedCategory, setSelectedCategory }: { selectedCategory: string; setSelectedCategory: (id: string) => void }) => (
  <aside className="hidden lg:flex w-72 h-screen bg-surface border-r border-border-subtle p-8 flex-col sticky top-0 overflow-y-auto">
    <div className="text-primary font-black text-3xl mb-12 flex items-center gap-2">
      Ch7al<span className="text-emerald-500">?</span>
    </div>
    
    <nav className="space-y-8">
      <div>
        <p className="text-[11px] font-bold text-ink-light uppercase tracking-widest mb-4 opacity-60">Menu Principal</p>
        <div className="space-y-1">
          {['Le Feed', 'Meilleurs Plans', 'Ma Ville', 'Courses'].map((item, idx) => (
            <div key={item} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm cursor-pointer transition-colors ${idx === 0 ? 'bg-[#E6FAF2] text-primary-dark' : 'text-ink-light hover:bg-gray-50'}`}>
              {idx === 0 && <Home className="w-4 h-4" />}
              {idx === 1 && <TrendingUp className="w-4 h-4" />}
              {idx === 2 && <MapPin className="w-4 h-4" />}
              {idx === 3 && <ShoppingBasket className="w-4 h-4" />}
              {item}
            </div>
          ))}
        </div>
      </div>
      
      <div>
        <p className="text-[11px] font-bold text-ink-light uppercase tracking-widest mb-4 opacity-60">Catégories</p>
        <div className="space-y-1">
          {CATEGORIES.map(cat => (
            <div 
              key={cat.id} 
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm cursor-pointer transition-colors ${selectedCategory === cat.id ? 'bg-[#E6FAF2] text-primary-dark' : 'text-ink-light hover:bg-gray-50'}`}
            >
              <div className="opacity-70 group-hover:opacity-100">{cat.icon}</div>
              {cat.name}
            </div>
          ))}
        </div>
      </div>
    </nav>
  </aside>
);

const FAB = ({ onClick }: { onClick: () => void }) => (
  <motion.button 
    whileHover={{ scale: 1.05, y: -4 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className="fixed bottom-8 right-8 bg-primary text-white py-4 px-8 rounded-full font-black text-sm flex items-center gap-3 shadow-[0_10px_25px_rgba(0,208,132,0.3)] z-50 border-none outline-none group"
  >
    <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
    Partager un prix
  </motion.button>
);

const AddPriceModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [step, setStep] = useState(1);
  const [photo, setPhoto] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const startCamera = async () => {
    setIsCameraActive(true);
    setPhoto(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera error:", err);
      setIsCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
  };

  const takePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const data = canvasRef.current.toDataURL('image/png');
        setPhoto(data);
        stopCamera();
      }
    }
  };

  useEffect(() => {
    if (isOpen && step === 1 && !photo) {
      startCamera();
    }
    return () => {
      if (isCameraActive) stopCamera();
    };
  }, [isOpen, step, photo]);

  const handleClose = () => {
    stopCamera();
    setStep(1);
    setPhoto(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-ink/60 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
        >
          <motion.div 
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-surface w-full max-w-2xl h-[90vh] md:h-auto md:max-h-[85vh] rounded-[32px] shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-border-subtle flex items-center justify-between bg-surface sticky top-0 z-10">
              <button onClick={step > 1 ? () => setStep(step - 1) : handleClose} className="p-2 text-ink-light hover:text-primary transition-colors">
                {step > 1 ? <ChevronLeft className="w-6 h-6" /> : <X className="w-6 h-6" />}
              </button>
              <h2 className="font-black text-xl tracking-tight">Partager un prix</h2>
              <div className="w-10"></div>
            </div>

            {/* Stepper */}
            <div className="flex px-12 gap-2 mb-6">
              {[1, 2, 3].map(i => (
                <div key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${step >= i ? 'bg-primary' : 'bg-gray-100'}`}></div>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-8 pt-0">
              {step === 1 && (
                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="text-2xl font-black mb-2">Prenez une photo</h3>
                    <p className="text-ink-light text-sm font-medium">Capturez l'étiquette de prix ou le produit au Hanout.</p>
                  </div>
                  
                  <div className="aspect-square w-full max-w-md mx-auto relative rounded-[32px] overflow-hidden bg-gray-50 border-2 border-dashed border-border-subtle group">
                    {photo ? (
                      <img src={photo} alt="Taken" className="w-full h-full object-cover" />
                    ) : (
                      <video 
                        ref={videoRef} 
                        autoPlay 
                        playsInline 
                        className="w-full h-full object-cover"
                      />
                    )}
                    
                    {!photo && isCameraActive && (
                      <button 
                        onClick={takePhoto}
                        className="absolute bottom-6 left-1/2 -translate-x-1/2 w-16 h-16 bg-white rounded-full border-[6px] border-primary flex items-center justify-center shadow-xl active:scale-95 transition-transform"
                      >
                        <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                           <div className="w-6 h-6 bg-primary rounded-full"></div>
                        </div>
                      </button>
                    )}

                    {!isCameraActive && !photo && (
                       <button onClick={startCamera} className="absolute inset-0 flex flex-col items-center justify-center text-ink-light gap-2">
                         <Camera className="w-12 h-12 opacity-40" />
                         <span className="text-xs font-bold uppercase tracking-widest">Activer la caméra</span>
                       </button>
                    )}
                  </div>
                  
                  <canvas ref={canvasRef} className="hidden" />

                  {photo && (
                    <div className="flex justify-center gap-4">
                      <button onClick={() => setPhoto(null)} className="px-6 py-3 rounded-full border-2 border-border-subtle font-bold text-ink-light hover:border-ink hover:text-ink transition-all">Refaire</button>
                      <button onClick={() => setStep(2)} className="px-8 py-3 rounded-full bg-primary text-white font-black flex items-center gap-2 shadow-lg shadow-primary/20">
                        Continuer <ArrowRight className="w-5 h-5" />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {step === 2 && (
                <div className="space-y-8">
                  <div className="text-center">
                    <h3 className="text-2xl font-black mb-2">Les détails du prix</h3>
                    <p className="text-ink-light text-sm font-medium">Le prix doit être le plus précis possible.</p>
                  </div>

                  <div className="space-y-6 max-w-md mx-auto">
                    <div className="space-y-6">
                      <div className="relative">
                        <label className="text-[11px] font-black text-ink-light uppercase tracking-widest absolute -top-2 left-6 px-2 bg-surface">Prix en Dirham</label>
                        <input 
                          type="number" 
                          step="0.1"
                          placeholder="00.00"
                          className="w-full px-8 py-6 rounded-[24px] border-2 border-border-subtle focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none font-black text-3xl text-center"
                        />
                      </div>

                      <div className="relative">
                        <label className="text-[11px] font-black text-ink-light uppercase tracking-widest absolute -top-2 left-6 px-2 bg-surface">Nom du produit</label>
                        <div className="relative group">
                           <ShoppingBasket className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-primary" />
                           <input 
                            type="text" 
                            placeholder="Ex: Coca-Cola 1.5L"
                            className="w-full pl-16 pr-8 py-4 rounded-[20px] border-2 border-border-subtle focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none font-bold"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <button className="p-4 rounded-[20px] border-2 border-primary bg-primary/5 text-primary-dark font-bold text-xs flex flex-col items-center gap-2">
                           <TrendingUp className="w-5 h-5" />
                           Promotion / Bas
                        </button>
                        <button className="p-4 rounded-[20px] border-2 border-border-subtle text-ink-light font-bold text-xs flex flex-col items-center gap-2 hover:border-gray-300">
                           <TrendingUp className="w-5 h-5 rotate-180" />
                           Prix en hausse
                        </button>
                      </div>
                    </div>
                    
                    <button onClick={() => setStep(3)} className="w-full py-5 rounded-full bg-primary text-white font-black flex items-center justify-center gap-3 shadow-xl shadow-primary/30">
                      Étape suivante <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-8">
                  <div className="text-center">
                    <h3 className="text-2xl font-black mb-2">Choisir le Hanout</h3>
                    <p className="text-ink-light text-sm font-medium">Indiquez où vous avez trouvé ce prix.</p>
                  </div>

                  <div className="space-y-4 max-w-md mx-auto">
                    <div className="p-1 px-2 bg-gray-50 rounded-full flex gap-2">
                      <button className="flex-1 py-3 px-4 rounded-full bg-white shadow-sm font-bold text-sm text-primary">À proximité</button>
                      <button className="flex-1 py-3 px-4 rounded-full font-bold text-sm text-ink-light">Par nom</button>
                    </div>

                    <div className="space-y-3">
                       {[
                         { name: 'Hanout Mouhoub', dist: '50m', loc: 'Bourgogne' },
                         { name: 'Épicerie du Coin', dist: '120m', loc: 'Zerktouni' },
                         { name: 'Giga Market', dist: '300m', loc: 'Maarif' }
                       ].map((h, i) => (
                         <div key={i} className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-between ${i === 0 ? 'border-primary bg-primary/5' : 'border-border-subtle hover:border-gray-200 bg-white'}`}>
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 bg-white border border-border-subtle rounded-xl flex items-center justify-center text-xl">🏪</div>
                              <div className="text-left">
                                <h4 className="font-bold text-ink text-sm">{h.name}</h4>
                                <p className="text-[10px] uppercase font-black tracking-widest text-ink-light opacity-60 leading-none">{h.loc}</p>
                              </div>
                            </div>
                            <span className="text-[10px] font-bold text-primary-dark">{h.dist}</span>
                         </div>
                       ))}
                       <button className="w-full p-4 border-2 border-dashed border-primary/20 rounded-2xl text-primary font-bold text-xs flex items-center justify-center gap-2 hover:bg-gray-50">
                         <Plus className="w-4 h-4" /> Créer un nouveau Hanout
                       </button>
                    </div>

                    <button 
                      onClick={handleClose}
                      className="w-full py-5 rounded-full bg-ink text-white font-black flex items-center justify-center gap-3 shadow-xl mt-6 group overflow-hidden relative"
                    >
                      <span className="relative z-10">Publier le prix</span>
                      <Check className="w-5 h-5 relative z-10 group-hover:scale-125 transition-transform" />
                      <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform"></div>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const StatsBanner = () => (
  <div className="flex flex-col md:flex-row gap-4 mb-8">
    {[
      { val: '1,240', label: 'Hanouts répertoriés' },
      { val: '42,500', label: 'Prix partagés' },
      { val: 'Active', label: 'Communauté Casablanca' }
    ].map((stat, i) => (
      <div key={i} className="flex-1 bg-ink text-white p-6 rounded-[20px] shadow-lg flex flex-col items-center md:items-start">
        <span className="text-2xl font-black mb-1">{stat.val}</span>
        <span className="text-[11px] text-ink-light opacity-60 uppercase font-bold tracking-wider">{stat.label}</span>
      </div>
    ))}
  </div>
);

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-bg-app flex flex-col items-center justify-center">
        <motion.div 
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-4xl font-black text-primary"
        >
          Ch7al?
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-bg-app">
      <Sidebar selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
      
      <main className="flex-1 p-6 md:p-10 lg:p-14 overflow-x-hidden relative">
        <Header />
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-black text-ink tracking-tight">Les derniers prix au Hanout</h1>
            <p className="text-ink-light text-sm font-medium mt-1">Partagé par la communauté il y a quelques minutes</p>
          </div>
          <div className="text-right font-bold text-sm text-primary flex items-center gap-2 cursor-pointer hover:underline underline-offset-4">
            Filtrer par proximité <ChevronRight className="w-4 h-4 rotate-90" />
          </div>
        </div>

        <div className="lg:hidden">
          <CategoryScroll selected={selectedCategory} onSelect={setSelectedCategory} />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
          <AnimatePresence mode="popLayout">
            {RECENT_UPDATES
              .filter(item => selectedCategory === 'all' || item.category === selectedCategory)
              .map((item) => (
                <PriceCard key={item.id} item={item} />
              ))
            }
          </AnimatePresence>
        </div>

        {/* Empty state for demo */}
        {RECENT_UPDATES.filter(item => selectedCategory === 'all' || item.category === selectedCategory).length === 0 && (
          <div className="py-20 text-center bg-surface rounded-[32px] border border-border-subtle mb-12">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-ink-light">
              <ShoppingBasket className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-ink">Aucun résultat</h3>
            <p className="text-ink-light text-sm">Soyez le premier à partager un prix ici !</p>
          </div>
        )}
        
        <StatsBanner />
      </main>

      <FAB onClick={() => setIsModalOpen(true)} />
      <AddPriceModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
