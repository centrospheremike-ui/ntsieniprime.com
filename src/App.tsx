/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Pickaxe, 
  Settings, 
  Truck, 
  ShieldCheck, 
  ChevronRight, 
  RefreshCcw,
  Construction,
  Factory,
  HardHat,
  Bookmark,
  BookmarkCheck,
  Tractor,
  Mountain,
  Drill,
  Zap,
  Layers,
  Container,
  User,
  Phone,
  MapPin,
  Mail,
  Info,
  Maximize2,
  X
} from 'lucide-react';

interface CompanyName {
  name: string;
  tagline: string;
}

interface Machinery {
  id: string;
  name: string;
  category: string;
  specs: string[];
  imageUrl: string;
}

const MACHINERY_CATALOG: Machinery[] = [
  {
    id: "ex-01",
    name: "JCB Heavy Excavator",
    category: "Earthmoving",
    specs: ["High-Torque Digging", "Reinforced Chassis", "Precision Control"],
    imageUrl: "https://ais-pre-nl53bi6h7fdohnvdydoloh-54378311007.europe-west2.run.app/artifact/jcb_excavator_mining.png"
  },
  {
    id: "dt-01",
    name: "CAT Haulage System",
    category: "Haulage",
    specs: ["High Payload Capacity", "Articulated Stability", "Night-Ops Ready"],
    imageUrl: "https://ais-pre-nl53bi6h7fdohnvdydoloh-54378311007.europe-west2.run.app/artifact/cat_articulated_truck.png"
  },
  {
    id: "loader-01",
    name: "Heavy Wheel Loader",
    category: "Loading",
    specs: ["Rapid Cycle Times", "9m³ Bucket", "High-Lift Capability"],
    imageUrl: "https://ais-pre-nl53bi6h7fdohnvdydoloh-54378311007.europe-west2.run.app/artifact/loader_loading_dt.png"
  },
  {
    id: "fleet-01",
    name: "Strategic Haul Fleet",
    category: "Fleet Supply",
    specs: ["Multi-unit Deployment", "Musina-Ops Ready", "Full Maintenance Support"],
    imageUrl: "https://ais-pre-nl53bi6h7fdohnvdydoloh-54378311007.europe-west2.run.app/artifact/fleet_lineup.png"
  },
  {
    id: "backhoe-01",
    name: "Utility Backhoe Loader",
    category: "Support",
    specs: ["Versatile Operations", "Compact Footprint", "Dual-End Functionality"],
    imageUrl: "https://ais-pre-nl53bi6h7fdohnvdydoloh-54378311007.europe-west2.run.app/artifact/backhoe_loader.png"
  },
  {
    id: "chart-01",
    name: "Full Equipment Directory",
    category: "Supply Logic",
    specs: ["All Tiers Available", "Specialized Attachments", "Safety Vetted"],
    imageUrl: "https://ais-pre-nl53bi6h7fdohnvdydoloh-54378311007.europe-west2.run.app/artifact/machinery_chart.png"
  }
];

export default function App() {
  const [names, setNames] = useState<CompanyName[]>([]);
  const [loading, setLoading] = useState(false);
  const [savedNames, setSavedNames] = useState<CompanyName[]>([]);
  const [activeTab, setActiveTab] = useState<'generate' | 'saved' | 'gallery' | 'director'>('generate');
  const [zoomMachinery, setZoomMachinery] = useState<Machinery | null>(null);

  const userData = {
    name: "Michael Ronewa",
    surname: "Ntsieni",
    age: 27,
    phone: "0766587150",
    address: "Musina Ext 9, House No 4749",
    role: "Managing Director"
  };

  const generateNames = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/generate-names', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      const data = await response.json();
      setNames(data.names || []);
    } catch (error) {
      console.error("Error generating names:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    generateNames();
  }, []);

  const toggleSave = (nameObj: CompanyName) => {
    if (savedNames.some(n => n.name === nameObj.name)) {
      setSavedNames(savedNames.filter(n => n.name !== nameObj.name));
    } else {
      setSavedNames([...savedNames, nameObj]);
    }
  };

  return (
    <div className="min-h-screen industrial-grid flex flex-col relative">
      {/* Cinematic Background Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20">
        <img 
          src="https://ais-pre-nl53bi6h7fdohnvdydoloh-54378311007.europe-west2.run.app/artifact/mining_sunset.png" 
          alt="Mining Operations" 
          className="w-full h-full object-cover grayscale brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-industrial-bg" />
      </div>

      {/* Top Navigation Bar */}
      <header className="border-b border-industrial-ink flex items-center justify-between px-6 py-4 bg-industrial-bg z-20 sticky top-0">
        <div className="flex items-center gap-3">
          <div className="bg-industrial-ink p-2 text-mining-safety rounded-sm shadow-lg shadow-mining-safety/10">
            <Pickaxe size={24} />
          </div>
          <div>
            <h1 className="font-mono font-bold text-lg tracking-tighter uppercase leading-none">
              Ntsieni Mining Systems
            </h1>
            <p className="text-[10px] font-mono opacity-50 uppercase tracking-widest mt-1">
              Industrial Supply / Southern Africa Division
            </p>
          </div>
        </div>

        <nav className="hidden lg:flex gap-8">
          {[
            { id: 'generate', label: '01. Branding' },
            { id: 'gallery', label: '02. Machinery' },
            { id: 'director', label: '03. Leadership' },
            { id: 'saved', label: '04. Portfolio' }
          ].map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`font-mono text-xs uppercase tracking-widest pb-1 border-b-2 transition-all ${
                activeTab === tab.id ? 'border-industrial-ink font-bold' : 'border-transparent opacity-40 hover:opacity-100'
              }`}
            >
              {tab.label}
              {tab.id === 'saved' && savedNames.length > 0 && ` (${savedNames.length})`}
            </button>
          ))}
        </nav>

        {/* Mobile Nav Trigger (Visible on mobile) */}
        <div className="lg:hidden flex font-mono text-[10px] uppercase tracking-tighter border border-industrial-ink p-2 rounded-sm">
          Menu / {activeTab}
        </div>
      </header>

      {/* Quick Access Mobile Nav (Visible on mobile) */}
      <div className="lg:hidden flex border-b border-industrial-ink bg-industrial-bg overflow-x-auto no-scrollbar">
        {['generate', 'gallery', 'director', 'saved'].map((tab) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`px-4 py-3 flex-shrink-0 font-mono text-[10px] uppercase tracking-widest border-r border-industrial-ink/10 ${
              activeTab === tab ? 'bg-industrial-ink text-mining-safety' : ''
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <main className="flex-1 p-6 md:p-12 max-w-7xl mx-auto w-full relative">
        <AnimatePresence mode="wait">
          {activeTab === 'generate' && (
            <motion.div 
              key="generate"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12"
            >
              {/* Left Column: Intro & Controls */}
              <div className="lg:col-span-12 xl:col-span-5 space-y-8">
                <div className="space-y-4">
                  <div className="inline-block py-1 px-2 border border-industrial-ink/20 rounded-full">
                    <p className="text-[10px] font-mono uppercase tracking-widest">Global Industrial Solutions</p>
                  </div>
                  <h2 className="text-5xl md:text-7xl font-bold tracking-tight leading-[0.9] italic font-serif">
                    Designing <span className="text-industrial-ink/40">The Future</span> of Extraction.
                  </h2>
                  <p className="text-lg opacity-70 leading-relaxed max-w-md">
                    Michael, your vision for Musina requires a brand that speaks of power and precision. Choose your legacy from our AI-crafted identities.
                  </p>

                  <div className="grid grid-cols-3 gap-3 pt-4">
                    <div className="p-4 bg-industrial-ink/5 border border-industrial-ink/10 rounded-sm flex flex-col gap-3 group hover:border-industrial-ink transition-colors">
                      <Tractor className="text-industrial-ink" size={24} />
                      <span className="text-[10px] font-mono uppercase tracking-widest font-bold">Earthmoving</span>
                    </div>
                    <div className="p-4 bg-industrial-ink/5 border border-industrial-ink/10 rounded-sm flex flex-col gap-3 group hover:border-industrial-ink transition-colors">
                      <div className="relative">
                        <Mountain className="text-industrial-ink" size={24} />
                        <Drill className="text-industrial-ink absolute -bottom-1 -right-1" size={12} />
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-widest font-bold">Extraction</span>
                    </div>
                    <div className="p-4 bg-industrial-ink/5 border border-industrial-ink/10 rounded-sm flex flex-col gap-3 group hover:border-industrial-ink transition-colors">
                      <HardHat className="text-industrial-ink" size={24} />
                      <span className="text-[10px] font-mono uppercase tracking-widest font-bold">Safety</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={generateNames}
                    disabled={loading}
                    className="bg-industrial-ink text-white px-8 py-4 flex items-center gap-3 hover:bg-black transition-all hover:scale-[1.02] active:scale-[0.98] group disabled:opacity-50 shadow-xl shadow-industrial-ink/20"
                  >
                    <span className="font-mono text-sm uppercase tracking-widest">
                      {loading ? "Vetting Data..." : "Regenerate Brands"}
                    </span>
                    <RefreshCcw size={18} className={`${loading ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-500'}`} />
                  </button>
                </div>
              </div>

              {/* Right Column: Results Grid */}
              <div className="lg:col-span-12 xl:col-span-7">
                <div className="grid grid-cols-1 gap-1 border-t border-l border-industrial-ink/20 bg-industrial-ink/5 backdrop-blur-sm">
                  {loading ? (
                    <div className="p-24 flex flex-col items-center justify-center space-y-6 border-r border-b border-industrial-ink/20">
                      <div className="relative">
                        <Settings size={48} className="animate-spin text-industrial-ink opacity-10" />
                        <Construction size={24} className="absolute inset-0 m-auto text-industrial-ink animate-bounce" />
                      </div>
                      <p className="font-mono text-xs uppercase tracking-[0.2em] animate-pulse">Running brand algorithms...</p>
                    </div>
                  ) : (
                    names.map((n, idx) => (
                      <motion.div 
                        key={n.name}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="group border-r border-b border-industrial-ink/20 p-6 flex items-start justify-between hover:bg-industrial-ink hover:text-white transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center gap-3 opacity-30 group-hover:opacity-100 transition-opacity">
                            <span className="font-mono text-[10px]">VERIFY-ID: {idx + 100}</span>
                            <ChevronRight size={14} />
                          </div>
                          <h3 className="text-2xl font-bold tracking-tight uppercase group-hover:text-mining-safety">{n.name}</h3>
                          <p className="font-mono text-[10px] uppercase tracking-widest opacity-60 group-hover:opacity-100 italic">{n.tagline}</p>
                        </div>
                        <button 
                          onClick={(e) => { e.stopPropagation(); toggleSave(n); }}
                          className="p-2 opacity-20 group-hover:opacity-100 hover:text-mining-safety transition-all"
                        >
                          {savedNames.some(sn => sn.name === n.name) ? (
                            <BookmarkCheck size={24} className="fill-mining-safety text-mining-safety" />
                          ) : (
                            <Bookmark size={24} />
                          )}
                        </button>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'gallery' && (
            <motion.div 
              key="gallery"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-12"
            >
              <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-industrial-ink pb-8">
                <div className="space-y-3">
                  <p className="font-mono text-xs uppercase tracking-widest opacity-40">Section 02 // Asset Catalog</p>
                  <h2 className="text-6xl font-bold italic font-serif">Heavy Machinery</h2>
                  <p className="font-mono text-sm opacity-60">Procurement and supply list for mining operations.</p>
                </div>
                <div className="flex gap-4">
                  <div className="p-4 border border-industrial-ink/10 bg-white/50 backdrop-blur-sm rounded-sm">
                    <p className="text-[10px] font-mono uppercase opacity-40">Fleet Status</p>
                    <p className="font-mono font-bold">READY</p>
                  </div>
                  <div className="p-4 border border-industrial-ink/10 bg-white/50 backdrop-blur-sm rounded-sm">
                    <p className="text-[10px] font-mono uppercase opacity-40">Support Level</p>
                    <p className="font-mono font-bold">ALPHA-IV</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {MACHINERY_CATALOG.map((item) => (
                  <div 
                    key={item.id} 
                    onClick={() => setZoomMachinery(item)}
                    className="group relative overflow-hidden bg-white border border-industrial-ink/10 cursor-zoom-in"
                  >
                    <div className="aspect-video overflow-hidden">
                      <img 
                        src={item.imageUrl} 
                        alt={item.name} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                      />
                    </div>
                    <div className="p-8 space-y-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-[10px] font-mono uppercase text-industrial-ink/40 mb-1">{item.category}</p>
                          <h3 className="text-2xl font-bold uppercase tracking-tight">{item.name}</h3>
                        </div>
                        <Maximize2 size={20} className="opacity-10 group-hover:opacity-40 transition-opacity" />
                      </div>
                      <div className="space-y-2 border-t border-industrial-ink/10 pt-4">
                        {item.specs.map(spec => (
                          <div key={spec} className="flex items-center gap-3">
                            <div className="w-1.5 h-1.5 bg-mining-safety shadow-[0_0_8px_rgba(255,215,0,0.5)]" />
                            <p className="font-mono text-xs opacity-70">{spec}</p>
                          </div>
                        ))}
                      </div>
                      <button 
                        onClick={(e) => { e.stopPropagation(); /* In real app, open contact modal */ }}
                        className="w-full border border-industrial-ink py-4 font-mono text-xs uppercase tracking-widest hover:bg-industrial-ink hover:text-white transition-all"
                      >
                        Request Quote
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'director' && (
            <motion.div 
              key="director"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-4xl mx-auto space-y-12"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
                <div className="md:col-span-5 relative">
                  <div className="aspect-[3/4] bg-industrial-ink flex items-center justify-center relative overflow-hidden">
                    <User size={120} className="text-white/10" />
                    <div className="absolute inset-0 bg-gradient-to-t from-industrial-ink to-transparent" />
                    <div className="absolute bottom-6 left-6">
                      <p className="font-mono text-xs text-mining-safety uppercase tracking-[0.3em]">ID: M-RN-27</p>
                    </div>
                  </div>
                  <div className="absolute -top-4 -left-4 w-24 h-24 border-l-2 border-t-2 border-industrial-ink" />
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-2 border-b-2 border-industrial-ink" />
                </div>
                
                <div className="md:col-span-7 space-y-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="h-px flex-1 bg-industrial-ink/20" />
                      <p className="font-mono text-[10px] uppercase tracking-widest opacity-40">Leadership Profile</p>
                    </div>
                    <h2 className="text-6xl font-bold tracking-tighter leading-none uppercase">
                      {userData.name} <span className="text-mining-safety">{userData.surname}</span>
                    </h2>
                    <p className="text-2xl font-serif italic opacity-60">{userData.role}</p>
                  </div>

                  <div className="space-y-6">
                    <p className="text-lg leading-relaxed opacity-80">
                      Visionary industrialist based in Musina, dedicated to engineering the supply chain of the modern African mining sector. Specializing in high-output equipment procurement and strategic mineral logistics.
                    </p>
                    
                    <div className="grid grid-cols-1 gap-4">
                      <div className="flex items-center gap-6 p-4 border border-industrial-ink/10 bg-white group hover:bg-industrial-ink transition-all">
                        <div className="w-12 h-12 bg-industrial-ink/5 rounded-full flex items-center justify-center group-hover:bg-white/10">
                          <Phone className="text-industrial-ink group-hover:text-mining-safety" size={20} />
                        </div>
                        <div>
                          <p className="text-[10px] font-mono uppercase opacity-40 group-hover:text-white/40">Direct Contact</p>
                          <p className="font-mono font-bold text-lg group-hover:text-white">{userData.phone}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-6 p-4 border border-industrial-ink/10 bg-white group hover:bg-industrial-ink transition-all">
                        <div className="w-12 h-12 bg-industrial-ink/5 rounded-full flex items-center justify-center group-hover:bg-white/10">
                          <MapPin className="text-industrial-ink group-hover:text-mining-safety" size={20} />
                        </div>
                        <div>
                          <p className="text-[10px] font-mono uppercase opacity-40 group-hover:text-white/40">Operations HQ</p>
                          <p className="font-mono font-bold text-lg group-hover:text-white">{userData.address}</p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-8 flex gap-8">
                      <div className="text-center">
                        <p className="text-3xl font-bold font-mono">{userData.age}</p>
                        <p className="text-[10px] font-mono uppercase opacity-40">Age</p>
                      </div>
                      <div className="text-center">
                        <p className="text-3xl font-bold font-mono">100%</p>
                        <p className="text-[10px] font-mono uppercase opacity-40">Commitment</p>
                      </div>
                      <div className="text-center">
                        <p className="text-3xl font-bold font-mono">L-01</p>
                        <p className="text-[10px] font-mono uppercase opacity-40">Tier Status</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'saved' && (
            <motion.div 
              key="saved"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-8"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-4xl font-bold italic font-serif">Selected Brands</h2>
                <p className="font-mono text-xs opacity-50 uppercase tracking-widest">System Record / M.R. Ntsieni</p>
              </div>

              {savedNames.length === 0 ? (
                <div className="p-24 border border-dashed border-industrial-ink/20 flex flex-col items-center justify-center space-y-4">
                  <HardHat size={32} className="opacity-20" />
                  <p className="font-mono text-sm uppercase tracking-widest opacity-40 text-center">
                    No brands selected for review.<br />Please return to the Branding section.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {savedNames.map((n, idx) => (
                    <motion.div 
                      layout
                      key={n.name}
                      className="p-8 bg-industrial-ink text-white border-l-4 border-mining-safety flex flex-col justify-between h-64 shadow-2xl"
                    >
                      <div>
                        <p className="font-mono text-[10px] opacity-40 mb-6">IP ASSET 0{idx + 1}</p>
                        <h3 className="text-3xl font-bold uppercase tracking-tighter mb-4 text-mining-safety">{n.name}</h3>
                        <p className="font-mono text-xs opacity-60 italic leading-relaxed">{n.tagline}</p>
                      </div>
                      <div className="flex items-center justify-between border-t border-white/10 pt-4">
                        <button 
                           onClick={() => toggleSave(n)}
                           className="text-[10px] font-mono hover:text-red-400 transition-colors uppercase tracking-widest flex items-center gap-2"
                        >
                          [Remove]
                        </button>
                        <Factory size={18} className="opacity-20 translate-y-1" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Image Zoom Modal */}
      <AnimatePresence>
        {zoomMachinery && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 md:p-12 bg-industrial-ink/90 backdrop-blur-md"
            onClick={() => setZoomMachinery(null)}
          >
            <motion.button 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-6 right-6 p-4 text-white hover:text-mining-safety transition-colors"
              onClick={() => setZoomMachinery(null)}
            >
              <X size={32} />
            </motion.button>

            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="max-w-6xl w-full bg-industrial-bg overflow-hidden flex flex-col lg:flex-row shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="lg:w-2/3 bg-black flex items-center justify-center">
                <img 
                  src={zoomMachinery.imageUrl} 
                  alt={zoomMachinery.name} 
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="lg:w-1/3 p-12 space-y-8 bg-industrial-bg border-t lg:border-t-0 lg:border-l border-industrial-ink/10 h-full overflow-y-auto">
                <div className="space-y-4">
                  <p className="font-mono text-xs uppercase tracking-widest text-industrial-ink/40">Technical Specifications</p>
                  <h3 className="text-4xl font-bold uppercase tracking-tighter leading-[0.95]">{zoomMachinery.name}</h3>
                  <div className="inline-block px-3 py-1 bg-industrial-ink text-mining-safety font-mono text-[10px] uppercase tracking-widest">
                    Category: {zoomMachinery.category}
                  </div>
                </div>

                <div className="space-y-4">
                  {zoomMachinery.specs.map((spec, i) => (
                    <div key={i} className="flex flex-col gap-1 border-b border-industrial-ink/5 pb-4">
                      <p className="font-mono text-[10px] uppercase opacity-40">Metric 0{i + 1}</p>
                      <p className="font-mono font-bold text-lg">{spec}</p>
                    </div>
                  ))}
                </div>

                <div className="pt-8 flex flex-col gap-4">
                  <button className="w-full bg-industrial-ink text-white py-6 font-mono text-xs uppercase tracking-widest hover:bg-black transition-all">
                    Initiate Procurement
                  </button>
                  <div className="flex items-center gap-4 p-4 border border-industrial-ink/10 opacity-50">
                     <ShieldCheck size={20} />
                     <p className="font-mono text-[10px] uppercase tracking-widest">Guaranteed OEM Certification</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Industrial Footer Bar */}
      <footer className="border-t border-industrial-ink px-6 py-4 bg-industrial-bg flex flex-col md:flex-row justify-between items-center gap-6 z-20">
        <div className="flex gap-6 overflow-x-auto no-scrollbar w-full md:w-auto">
          {[
            { icon: Truck, label: 'Logistics Ready' },
            { icon: ShieldCheck, label: 'Quality Control' },
            { icon: Zap, label: 'Grid Active' },
            { icon: Layers, label: 'Stratum Scan' },
            { icon: Container, label: 'Inventory Sync' }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2 opacity-30 hover:opacity-100 transition-opacity shrink-0">
              <item.icon size={14} />
              <span className="text-[10px] font-mono uppercase tracking-widest">{item.label}</span>
            </div>
          ))}
        </div>
        
        <div className="flex items-center gap-8 w-full md:w-auto justify-between border-t md:border-t-0 border-industrial-ink/10 pt-4 md:pt-0">
          <div className="flex items-center gap-3">
             <MapPin size={12} className="opacity-40" />
             <p className="text-[10px] font-mono opacity-40 uppercase tracking-widest">
               {userData.address}
             </p>
          </div>
          <p className="text-[10px] font-mono opacity-20 uppercase tracking-[0.3em] font-bold">
            &copy; 2026 NTSIENI GLOBAL OPS
          </p>
        </div>
      </footer>
    </div>
  );
}
