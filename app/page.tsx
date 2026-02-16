import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Building2, Map, Trees, Scale, ArrowRight, CheckCircle2, Layers, MousePointer2 } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      <Navbar />

      {/* ================= HERO SECTION ================= */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-slate-900">
        
        {/* 1. Static Image Fallback (Reliable City View) */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000"
            alt="Background"
            fill
            className="object-cover opacity-50"
            priority
            unoptimized
          />
        </div>

        {/* 2. Video Overlay */}
        <div className="absolute inset-0 z-0 mix-blend-overlay">
           <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-40"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-large-construction-site-with-cranes-4395-large.mp4" type="video/mp4" />
          </video>
        </div>

        {/* 3. Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent z-10" />
        
        {/* 4. Hero Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-10">
          <div className="max-w-4xl">
            {/* Glassmorphism Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm font-semibold backdrop-blur-md shadow-lg mb-8">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"/>
              Engineering & Architecture Consultants
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white tracking-tight leading-[1.1] mb-8 drop-shadow-2xl">
              Building the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400">
                Future of Kenya
              </span>
            </h1>

            <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl border-l-4 border-blue-500 max-w-2xl mb-10">
              <p className="text-xl md:text-2xl text-slate-100 font-light leading-relaxed">
                Aligning land, infrastructure, and environmental systems into 
                <strong className="text-white font-semibold"> functional and sustainable</strong> human settlements.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-5">
              <button className="bg-blue-600 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-3 shadow-xl shadow-blue-900/40 hover:-translate-y-1">
                Explore Services <ArrowRight size={22} />
              </button>
              <button className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white hover:text-slate-900 transition-all flex items-center justify-center">
                View Our Portfolio
              </button>
            </div>
          </div>
        </div>

        {/* 5. Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce text-slate-400">
          <MousePointer2 size={32} />
        </div>
      </section>

      {/* ================= TRUSTED BY (TICKER) ================= */}
      <div className="bg-slate-950 border-b border-slate-800 overflow-hidden py-6">
         <div className="max-w-7xl mx-auto px-4 flex items-center gap-8">
            <span className="text-slate-500 text-sm font-bold uppercase tracking-widest whitespace-nowrap">Trusted By:</span>
            <div className="flex gap-12 text-slate-400 font-semibold text-lg overflow-hidden whitespace-nowrap mask-linear-gradient">
               <span>KeRRA</span>
               <span>•</span>
               <span>National Land Commission</span>
               <span>•</span>
               <span>County Govt of Mombasa</span>
               <span>•</span>
               <span>Meru National Polytechnic</span>
               <span>•</span>
               <span>Kisii County</span>
               <span>•</span>
               <span>K.I.S.I.P</span>
            </div>
         </div>
      </div>

      {/* ================= ABOUT / DIFFERENTIATOR SECTION ================= */}
      <section id="about" className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-50/50 skew-x-12 translate-x-20 z-0" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-blue-600 font-bold tracking-wide uppercase text-sm mb-3">Our Approach</h2>
              <h3 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">
                Interconnected Systems, Not Separate Stages.
              </h3>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Rather than treating planning, environment, surveying, and engineering as isolated tasks, 
                Engarch structures them as a unified workflow. This reduces project risk, approval delays, 
                and implementation conflicts.
              </p>
              
              <div className="space-y-6">
                {[
                  "Plans are survey-informed",
                  "Designs are environmentally compliant",
                  "Infrastructure responds to spatial realities",
                  "Development decisions remain technically defensible"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <CheckCircle2 size={20} />
                    </div>
                    <span className="font-medium text-slate-800">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Image Grid Feature */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 translate-y-8">
                   <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                      {/* Urban Planning */}
                      <Image 
                        src="https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&q=80&w=800" 
                        alt="Urban Planning"
                        fill
                        unoptimized
                        className="object-cover hover:scale-110 transition-transform duration-700"
                      />
                   </div>
                   <div className="relative h-48 rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                      {/* Surveying - Equipment (FIXED) */}
                      <Image 
                        src="https://images.unsplash.com/photo-1533560906234-54cb79f1a076?auto=format&fit=crop&q=80&w=800" 
                        alt="Surveying"
                        fill
                        unoptimized
                        className="object-cover hover:scale-110 transition-transform duration-700"
                      />
                   </div>
                </div>
                <div className="space-y-4">
                   <div className="relative h-48 rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                      {/* Environmental - Nature */}
                      <Image 
                        src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=800" 
                        alt="Environmental"
                        fill
                        unoptimized
                        className="object-cover hover:scale-110 transition-transform duration-700"
                      />
                   </div>
                   <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                      {/* Civil Engineering - Blueprint/Model */}
                      <Image 
                        src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800" 
                        alt="Engineering"
                        fill
                        unoptimized
                        className="object-cover hover:scale-110 transition-transform duration-700"
                      />
                   </div>
                </div>
              </div>
              
              {/* Floating Stats Card */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-slate-900/95 backdrop-blur text-white p-6 rounded-2xl shadow-2xl border border-slate-700 text-center z-20">
                <Layers className="text-blue-500 mx-auto mb-2 h-10 w-10" />
                <div className="text-2xl font-bold">4+ Disciplines</div>
                <div className="text-xs text-slate-400">One Unified Workflow</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SERVICES SECTION ================= */}
      <section id="services" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-blue-600 font-bold tracking-wide uppercase text-sm mb-3">What We Do</h2>
            <h3 className="text-4xl font-bold text-slate-900 mb-6">Core Service Pillars</h3>
            <p className="text-slate-600 text-lg">
              Comprehensive consultancy services designed to support responsible investment 
              and regulatory approval.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Service 1: Urban Planning */}
            <div className="group bg-white rounded-2xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden border border-slate-100">
              <div className="h-48 relative bg-slate-200">
                <Image 
                   src="https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&q=80&w=800"
                   alt="Urban Planning"
                   fill
                   unoptimized
                   className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="bg-blue-600 p-2 rounded-lg w-fit mb-2">
                    <Map size={20} />
                  </div>
                  <h4 className="text-lg font-bold">Urban Planning</h4>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm text-slate-500 leading-relaxed mb-4">
                  Master Planning, Urban Design, and Land Use Regulations.
                </p>
                <ul className="text-xs text-slate-500 space-y-2 border-t pt-4 border-slate-100">
                  <li className="flex gap-2"><div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5"/>Regional Spatial Planning</li>
                  <li className="flex gap-2"><div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5"/>Development Applications</li>
                </ul>
              </div>
            </div>

            {/* Service 2: Environmental */}
            <div className="group bg-white rounded-2xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden border border-slate-100">
              <div className="h-48 relative bg-slate-200">
                 <Image 
                   src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=800"
                   alt="Environmental"
                   fill
                   unoptimized
                   className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="bg-emerald-600 p-2 rounded-lg w-fit mb-2">
                    <Trees size={20} />
                  </div>
                  <h4 className="text-lg font-bold">Environmental</h4>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm text-slate-500 leading-relaxed mb-4">
                  Impact Assessments (ESIA) and Audits for sustainability.
                </p>
                <ul className="text-xs text-slate-500 space-y-2 border-t pt-4 border-slate-100">
                  <li className="flex gap-2"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5"/>NEMA Compliance</li>
                  <li className="flex gap-2"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5"/>Climate Advisory</li>
                </ul>
              </div>
            </div>

            {/* Service 3: Surveying (FIXED) */}
            <div className="group bg-white rounded-2xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden border border-slate-100">
              <div className="h-48 relative bg-slate-200">
                 <Image 
                   src="https://images.unsplash.com/photo-1533560906234-54cb79f1a076?auto=format&fit=crop&q=80&w=800"
                   alt="Surveying"
                   fill
                   unoptimized
                   className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="bg-orange-600 p-2 rounded-lg w-fit mb-2">
                    <Scale size={20} />
                  </div>
                  <h4 className="text-lg font-bold">Surveying & GIS</h4>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm text-slate-500 leading-relaxed mb-4">
                  Topographical and Cadastral surveys for precise boundary data.
                </p>
                <ul className="text-xs text-slate-500 space-y-2 border-t pt-4 border-slate-100">
                  <li className="flex gap-2"><div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-1.5"/>GIS Mapping</li>
                  <li className="flex gap-2"><div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-1.5"/>Land Info Systems</li>
                </ul>
              </div>
            </div>

            {/* Service 4: Civil Engineering */}
            <div className="group bg-white rounded-2xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden border border-slate-100">
              <div className="h-48 relative bg-slate-200">
                 <Image 
                   src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800"
                   alt="Civil Engineering"
                   fill
                   unoptimized
                   className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="bg-indigo-600 p-2 rounded-lg w-fit mb-2">
                    <Building2 size={20} />
                  </div>
                  <h4 className="text-lg font-bold">Civil Engineering</h4>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm text-slate-500 leading-relaxed mb-4">
                  Roads, drainage, and site servicing design to bring plans to life.
                </p>
                <ul className="text-xs text-slate-500 space-y-2 border-t pt-4 border-slate-100">
                  <li className="flex gap-2"><div className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-1.5"/>Water & Sanitation</li>
                  <li className="flex gap-2"><div className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-1.5"/>Infrastructure Design</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}