import React from 'react';
import { 
  Sun, Shield, Zap, IndianRupee, FileText, 
  ArrowRight, Phone, Mail, MapPin, CheckCircle,
  Building2, Home, Handshake, Headphones,
  MessageCircle, Gift, LayoutGrid, Package
} from 'lucide-react';
import SolarCalculator from '@/src/components/Calculator';
import BookingForm from '@/src/components/BookingForm';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

export default function LandingPage() {
  const brands = [
    'Tata Power', 'Adani Solar', 'Waaree', 
    'Luminous', 'UTL Solar', 'Vikram Solar'
  ];

  const services = [
    { title: 'Rooftop Solar', desc: 'Complete end-to-end installation for homes and businesses.', icon: Home },
    { title: 'Govt Subsidy', desc: 'Expert assistance in PM Surya Ghar & Odisha state subsidies.', icon: Gift },
    { title: 'Net Metering', desc: 'Complete support for grid connectivity and bidirectional meters.', icon: Zap },
    { title: 'Maintenance', desc: 'Panel cleaning, performance check, and regular servicing.', icon: Shield },
    { title: 'Finance Support', desc: 'Tie-ups with leading banks for easy solar loans.', icon: IndianRupee },
    { title: 'Consultation', desc: 'Free site analysis and detailed performance report.', icon: Headphones },
  ];

  function Gift(props: any) {
    return <div {...props}>🎁</div>;
  }

  const documents = [
    'Aadhaar Card', 'PAN Card', 'Current Electricity Bill', 
    'Bank Passbook/Cancelled Cheque', 'Gharabari Patta (RoR)', 'Passport Sized Photo'
  ];

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full badge-green text-xs font-bold mb-8">
                <Sun className="w-4 h-4" /> Leading Solar Provider in Odisha
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-primary-blue leading-[1.05] mb-8 tracking-tighter uppercase">
                Power Your Home,<br/>
                <span className="text-green-600">Save</span> For The Future.
              </h1>
              <p className="text-lg text-gray-500 mb-12 leading-relaxed max-w-lg font-medium">
                Save up to 80% on monthly bills with Odisha's most trusted solar installation partner. High quality components, 25-year performance warranty.
              </p>
              <div className="flex flex-col sm:flex-row gap-5">
                <a 
                  href="#calculator"
                  className="inline-flex items-center justify-center px-10 py-4.5 bg-primary-blue text-white font-black rounded-2xl shadow-2xl shadow-primary-blue/20 hover:bg-blue-900 transition-all gap-2 uppercase tracking-tight text-sm"
                >
                  Calculate Savings <ArrowRight className="w-5 h-5 text-accent-green" />
                </a>
                <a 
                  href="https://wa.me/917008364151"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-10 py-4.5 bg-white text-primary-blue font-black rounded-2xl border border-slate-200 hover:border-primary-blue transition-all uppercase tracking-tight text-sm shadow-sm gap-2"
                >
                  Chat with Nikesh <MessageCircle className="w-4 h-4 text-accent-green" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                 <img 
                  src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=1000&fm=webp" 
                  alt="Solar Panels" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  fetchPriority="high"
                  loading="eager"
                 />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-bold text-xl">25</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900 leading-none">Years Service</p>
                  <p className="text-xs text-gray-500 mt-1">Warranty Promise</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Brand Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-y border-slate-100 py-12">
        <p className="text-center text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-12">Authorized Partner Brands</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-12 items-center opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500">
          {brands.map((brand) => (
            <div key={brand} className="flex flex-col items-center gap-3 group">
              <Building2 className="w-7 h-7 text-slate-400 group-hover:text-primary-blue transition-colors" />
              <span className="font-bold text-[11px] text-gray-500 uppercase tracking-tight">{brand}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Calculator Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-black text-primary-blue mb-4 uppercase tracking-tight">Estimate Your Savings</h2>
          <p className="text-gray-500 font-medium leading-relaxed">Understand your investment, subsidies, and ROI period with our expert analysis tool.</p>
        </div>
        <SolarCalculator />
      </section>

      {/* How it Works */}
       <section className="bg-slate-50 py-24 scroll-mt-24" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black text-primary-blue mb-4 uppercase tracking-tight">How On-Grid Solar Works</h2>
            <p className="text-gray-500 font-medium mb-12">A seamless connection between your home and the sun.</p>
            <div className="flex flex-wrap justify-center gap-10 mt-12">
               {[
                { label: 'Sunlight', icon: Sun, color: 'text-yellow-500', bg: 'bg-yellow-50' },
                { label: 'Solar Panels', icon: LayoutGrid, color: 'text-blue-500', bg: 'bg-blue-50' },
                { label: 'Inverter', icon: Package, color: 'text-slate-600', bg: 'bg-slate-100' },
                { label: 'Grid / Home', icon: Zap, color: 'text-accent-green', bg: 'bg-green-50' }
               ].map((item, i, arr) => (
                <React.Fragment key={item.label}>
                  <div className="flex flex-col items-center gap-5">
                    <div className={cn("p-8 rounded-3xl shadow-sm border border-slate-200/50", item.bg, item.color)}>
                      <item.icon className="w-10 h-10" />
                    </div>
                    <span className="font-black text-xs uppercase tracking-widest text-slate-800">{item.label}</span>
                  </div>
                  {i < arr.length - 1 && (
                    <div className="hidden lg:flex items-center self-center h-24">
                      <ArrowRight className="w-8 h-8 text-slate-200" />
                    </div>
                  )}
                </React.Fragment>
               ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div 
                key={service.title}
                whileHover={{ y: -8 }}
                className="glass-card p-10 rounded-3xl"
              >
                <div className="w-12 h-12 bg-primary-blue/5 rounded-xl flex items-center justify-center mb-8 text-primary-blue">
                  <service.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-black text-primary-blue mb-4 uppercase tracking-tight">{service.title}</h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Document Checklist & Booking */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24" id="documents">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5">
            <h2 className="text-4xl font-black text-primary-blue mb-8 uppercase tracking-tight leading-none">Document<br/>Checklist</h2>
            <p className="text-slate-500 mb-12 font-medium leading-relaxed">
              Expedite your subsidy application by keeping these essential records organized and ready for submission.
            </p>
            <div className="grid grid-cols-1 gap-3">
              {documents.map((doc, index) => (
                <div key={index} className="flex items-center gap-4 p-5 rounded-2xl glass-card">
                  <div className="w-6 h-6 rounded-full bg-accent-green/10 flex items-center justify-center shrink-0">
                    <CheckCircle className="w-4 h-4 text-accent-green" />
                  </div>
                  <span className="font-bold text-sm text-slate-800 tracking-tight">{doc}</span>
                </div>
              ))}
            </div>
          </div>

          <div id="booking" className="lg:col-span-7 scroll-mt-24">
            <BookingForm />
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer className="bg-primary-blue text-white py-24 rounded-[3rem] mx-4 sm:mx-8 px-12 mb-12 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(34,197,94,0.05),transparent)] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 relative z-10">
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 overflow-hidden rounded-xl flex items-center justify-center bg-white transition-transform hover:scale-105 shadow-inner">
                <svg viewBox="0 0 100 100" className="w-8 h-8">
                  <path d="M20 80 L35 80 L50 40 L65 80 L80 80 L55 20 L45 20 Z" fill="#1E3A8A" />
                  <circle cx="75" cy="25" r="12" fill="#EAB308" />
                  <path d="M15 85 Q50 65 85 85" stroke="#22C55E" strokeWidth="6" fill="none" strokeLinecap="round" />
                </svg>
              </div>
              <span className="font-black text-2xl tracking-tighter uppercase">
                NEXSUN<span className="text-accent-green">CORE</span>
              </span>
            </div>
            <p className="text-blue-100/70 font-medium leading-relaxed text-sm">
              Empowering Odisha with premium sustainable energy solutions. End-to-end solar mastery from technical consultation to grid integration.
            </p>
          </div>

          <div className="space-y-8">
            <h4 className="font-black text-xs uppercase tracking-[0.2em] text-blue-300">Contact Infrastructure</h4>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-accent-green shrink-0 mt-1" />
                <div className="text-sm font-bold tracking-tight">
                  <p>7008364151</p>
                  <p>8658990099</p>
                </div>
              </div>
              <a 
                href="https://wa.me/917008364151" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-4 hover:text-accent-green transition-colors"
              >
                <div className="w-5 h-5 text-accent-green shrink-0">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.891L0 24l6.337-1.662a11.851 11.851 0 005.709 1.454h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </div>
                <p className="text-sm font-bold tracking-tight">Chat on WhatsApp</p>
              </a>
              <div className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-accent-green shrink-0" />
                <p className="text-sm font-bold tracking-tight">nexsuncore@gmail.com</p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="font-black text-xs uppercase tracking-[0.2em] text-blue-300">Corporate Office</h4>
            <div className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-accent-green shrink-0 mt-1" />
              <p className="text-sm font-bold tracking-tight leading-relaxed">
                CRPF Camp, Balangir, 767001, Odisha<br />
                <span className="text-blue-300/60 font-medium">Proprietor: Nikesh Kumbhar</span>
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="font-black text-xs uppercase tracking-[0.2em] text-blue-300">Quick Navigation</h4>
            <ul className="space-y-4 text-sm font-bold">
              <li><a href="#calculator" className="text-blue-100/60 hover:text-accent-green transition-colors">Savings Analytics</a></li>
              <li><a href="#services" className="text-blue-100/60 hover:text-accent-green transition-colors">Core Services</a></li>
              <li><a href="#booking" className="text-blue-100/60 hover:text-accent-green transition-colors">Reserve Site Survey</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-24 pt-10 border-t border-white/10 text-center">
          <p className="text-blue-100/40 text-[10px] font-black uppercase tracking-[0.3em]">
            © {new Date().getFullYear()} NEXSUN CORE Solar Provide & Services. Absolute Professional Excellence.
          </p>
        </div>
      </footer>
    </div>
  );
}
