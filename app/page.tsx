import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Building2, Map, Trees, Scale, ArrowRight, CheckCircle2, Layers, MousePointer2, Quote } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      <Navbar />

      {/* ================= HERO SECTION (VISION) ================= */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-slate-900">
        
        {/* Static Image Fallback */}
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

        {/* Video Overlay */}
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

        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent z-10" />
        
        {/* Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-10">
          <div className="max-w-5xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm font-semibold backdrop-blur-md shadow-lg mb-8">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"/>
              Engineering & Architecture Consultants
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-8 drop-shadow-2xl">
              Functional & <br />
              Sustainable <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400">Human Settlements</span>
            </h1>

            <div className="bg-slate-900/60 backdrop-blur-md p-8 rounded-2xl border-l-4 border-blue-500 max-w-3xl mb-10">
              <p className="text-xl text-slate-100 font-light leading-relaxed">
                "To enable well-coordinated development by aligning land, infrastructure, and environmental systems."
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-5">
              <button className="bg-blue-600 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-3 shadow-xl shadow-blue-900/40 hover:-translate-y-1">
                Explore Services <ArrowRight size={22} />
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce text-slate-400">
          <MousePointer2 size={32} />
        </div>
      </section>

      {/* ================= MISSION & COMPANY STATEMENT ================= */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Mission Column */}
            <div className="relative">
               <div className="absolute -left-4 -top-4 text-slate-100">
                  <Quote size={80} />
               </div>
               <h2 className="text-blue-600 font-bold tracking-wide uppercase text-sm mb-4 relative z-10">Our Mission</h2>
               <h3 className="text-3xl font-bold text-slate-900 mb-6 relative z-10">
                 Guiding development from spatial conception to technical realization.
               </h3>
               <p className="text-lg text-slate-600 leading-relaxed mb-6">
                 Engarch Consultants Limited delivers integrated urban planning, environmental assessment, 
                 surveying, and civil engineering services. We combine analytical planning, environmental 
                 compliance, precise surveying, and infrastructure design to support responsible investment, 
                 regulatory approval, and long-term settlement performance.
               </p>
            </div>

            {/* Company Statement Column */}
            <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100">
               <h2 className="text-blue-600 font-bold tracking-wide uppercase text-sm mb-4">Who We Are</h2>
               <h3 className="text-2xl font-bold text-slate-900 mb-4">
                 A Multidisciplinary Consultancy
               </h3>
               <p className="text-slate-600 leading-relaxed mb-6">
                 We work at the intersection where land development decisions, environmental responsibility, 
                 and infrastructure delivery meet.
               </p>
               <div className="space-y-4">
                 <div className="flex gap-4 items-start">
                   <div className="bg-blue-100 p-2 rounded-lg text-blue-600 mt-1"><Layers size={20} /></div>
                   <p className="text-sm text-slate-700">
                     Our approach integrates spatial planning frameworks, ESIA, geospatial surveying, and engineering coordination into a <strong>unified development process</strong>.
                   </p>
                 </div>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= DIFFERENTIATOR (What Makes Us Different) ================= */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
             <h2 className="text-blue-400 font-bold tracking-wide uppercase text-sm mb-3">Our Differentiation</h2>
             <h3 className="text-4xl font-bold mb-6">What Makes Engarch Different?</h3>
             <p className="text-slate-400 text-lg">
               Rather than treating planning, environment, surveying, and engineering as separate stages, 
               Engarch structures them as <strong>interconnected systems</strong>.
             </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
             {[
               { title: "Survey-Informed Plans", desc: "Ensuring spatial accuracy from day one." },
               { title: "Environmentally Compliant", desc: "Designs that respect ecological systems." },
               { title: "Spatial Reality Response", desc: "Infrastructure that fits the land." },
               { title: "Technically Defensible", desc: "Decisions that stand up to scrutiny." }
             ].map((item, i) => (
               <div key={i} className="bg-slate-800/50 backdrop-blur border border-slate-700 p-8 rounded-2xl hover:bg-slate-800 transition-colors">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-6 text-white shadow-lg shadow-blue-600/30">
                    <CheckCircle2 size={24} />
                  </div>
                  <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                  <p className="text-slate-400 text-sm">{item.desc}</p>
               </div>
             ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-slate-300 italic">
              "This integrated workflow reduces project risk, approval delays, and implementation conflicts."
            </p>
          </div>
        </div>
      </section>

      {/* ================= CORE SERVICE PILLARS ================= */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-blue-600 font-bold tracking-wide uppercase text-sm mb-3">Core Service Pillars</h2>
            <h3 className="text-4xl font-bold text-slate-900 mb-6">Comprehensive Development Solutions</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Service 1: Urban Planning */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:shadow-xl transition-shadow duration-300">
               <div className="flex items-center gap-4 mb-6">
                 <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                    <Map size={32} />
                 </div>
                 <h4 className="text-2xl font-bold text-slate-900">Urban Planning & Development</h4>
               </div>
               <div className="h-64 relative rounded-xl overflow-hidden mb-8">
                  <Image 
                     src="https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&q=80&w=800"
                     alt="Urban Planning"
                     fill
                     unoptimized
                     className="object-cover"
                  />
               </div>
               <ul className="space-y-3">
                 {[
                   "Physical and Land Use Development Plans",
                   "Municipal & Regional Spatial Planning",
                   "Master Planning & Urban Design",
                   "Development Applications & Planning Reports",
                   "Land Use Regulations & Development Control"
                 ].map((item, i) => (
                   <li key={i} className="flex gap-3 text-slate-700">
                     <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                     {item}
                   </li>
                 ))}
               </ul>
            </div>

            {/* Service 2: Environmental */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:shadow-xl transition-shadow duration-300">
               <div className="flex items-center gap-4 mb-6">
                 <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
                    <Trees size={32} />
                 </div>
                 <h4 className="text-2xl font-bold text-slate-900">Environmental & ESIA Services</h4>
               </div>
               <div className="h-64 relative rounded-xl overflow-hidden mb-8">
                  <Image 
                     src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=800"
                     alt="Environmental"
                     fill
                     unoptimized
                     className="object-cover"
                  />
               </div>
               <ul className="space-y-3">
                 {[
                   "Environmental & Social Impact Assessments (ESIA)",
                   "Environmental Impact Assessments (EIA)",
                   "Environmental Audits & Compliance Monitoring",
                   "Environmental Management Plans (EMP/ESMP)",
                   "Climate and sustainability advisory"
                 ].map((item, i) => (
                   <li key={i} className="flex gap-3 text-slate-700">
                     <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                     {item}
                   </li>
                 ))}
               </ul>
            </div>

            {/* Service 3: Surveying */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:shadow-xl transition-shadow duration-300">
               <div className="flex items-center gap-4 mb-6">
                 <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600">
                    <Scale size={32} />
                 </div>
                 <h4 className="text-2xl font-bold text-slate-900">Surveying & Geospatial</h4>
               </div>
               <div className="h-64 relative rounded-xl overflow-hidden mb-8">
                  <Image 
                     src="https://images.unsplash.com/photo-1581093588402-4857474d2f78?auto=format&fit=crop&q=80&w=800"
                     alt="Surveying"
                     fill
                     unoptimized
                     className="object-cover"
                  />
               </div>
               <ul className="space-y-3">
                 {[
                   "Topographical and Engineering Surveys",
                   "Cadastral & Boundary Surveys",
                   "GIS Mapping & Spatial Analysis",
                   "Digital Base Mapping",
                   "Land Information Systems (LIS)"
                 ].map((item, i) => (
                   <li key={i} className="flex gap-3 text-slate-700">
                     <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
                     {item}
                   </li>
                 ))}
               </ul>
            </div>

            {/* Service 4: Civil Engineering */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:shadow-xl transition-shadow duration-300">
               <div className="flex items-center gap-4 mb-6">
                 <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600">
                    <Building2 size={32} />
                 </div>
                 <h4 className="text-2xl font-bold text-slate-900">Civil Engineering Support</h4>
               </div>
               <div className="h-64 relative rounded-xl overflow-hidden mb-8">
                  <Image 
                     src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800"
                     alt="Civil Engineering"
                     fill
                     unoptimized
                     className="object-cover"
                  />
               </div>
               <ul className="space-y-3">
                 {[
                   "Infrastructure planning and layout design",
                   "Roads, drainage, and site servicing design",
                   "Water and sanitation planning support",
                   "Engineering coordination within planning projects"
                 ].map((item, i) => (
                   <li key={i} className="flex gap-3 text-slate-700">
                     <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                     {item}
                   </li>
                 ))}
               </ul>
            </div>

          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}