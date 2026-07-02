import React, { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { ArrowRight, Package, Truck, Calendar, MapPin, Star, ChevronUp, ChevronDown, Clock, ShieldCheck, Navigation, Mail, Phone } from 'lucide-react';
import HeroSection from '@/components/HeroSection';

// Images (non-hero)
import fleetImg from '@assets/ChatGPT_Image_Jul_1,_2026,_09_57_48_PM_1782958145651.png';
import warehouseImg from '@assets/ChatGPT_Image_Jul_1,_2026,_10_01_06_PM_1782958145661.png';
import deliveryImg from '@assets/ChatGPT_Image_Jul_1,_2026,_10_01_08_PM_1782958145661.png';
import careerImg from '@assets/ChatGPT_Image_Jul_1,_2026,_10_01_21_PM_1782958145662.png';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

function StatCounter({ end, suffix, label }: { end: number, suffix: string, label: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    const duration = 2000;
    
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeProgress * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    
    requestAnimationFrame(animate);
  }, [end]);

  return (
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-heading font-bold text-secondary mb-2">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-gray-300 font-medium tracking-wide uppercase text-sm">{label}</div>
    </div>
  );
}

const services = [
  { title: "Last-Mile Delivery", icon: MapPin, desc: "Fast and reliable final-leg delivery from warehouse to customer doorstep." },
  { title: "E-Commerce Solutions", icon: Package, desc: "Scalable fulfillment specifically tailored for growing online retailers." },
  { title: "Retail Delivery", icon: Truck, desc: "Store-to-door services ensuring your products reach local buyers same-day." },
  { title: "Fleet Support", icon: Navigation, desc: "Dedicated vehicles and drivers to supplement your existing logistics network." },
  { title: "Vehicle Transport", icon: Truck, desc: "Secure transport of commercial vehicles across our operational provinces." },
  { title: "Scheduled Delivery", icon: Calendar, desc: "Predictable, recurring route deliveries for businesses with regular needs." },
];

const faqs = [
  { q: "What areas do you service?", a: "We currently operate extensive routes across Ontario, Alberta, and British Columbia." },
  { q: "Do you offer weekend deliveries?", a: "Yes, Jaatram Logistics operates 7 days a week to ensure your packages are delivered without delay." },
  { q: "How can my business partner with you?", a: "We welcome partnerships with e-commerce sellers, warehouses, and retailers. Contact us via our Partnerships page to discuss dedicated capacity." },
  { q: "Are your shipments tracked?", a: "Absolutely. Our entire fleet is GPS tracked, and we provide real-time updates for all business accounts." },
];

export default function Home() {
  useEffect(() => {
    document.title = "Jaatram Logistics | Premium Last-Mile Delivery Solutions";
  }, []);

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-white">
      {/* 1. Hero Section — premium slideshow */}
      <HeroSection />

      {/* 2. Stats Bar */}
      <section className="bg-primary py-16 border-b border-white/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCounter end={6000} suffix="+" label="Deliveries / Month" />
            <StatCounter end={140} suffix="+" label="Team Members" />
            <StatCounter end={3} suffix="" label="Provinces" />
            <StatCounter end={7} suffix="" label="Day Operations" />
          </div>
        </div>
      </section>

      {/* 3. Services Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-heading font-bold text-primary mb-4">Our Services</h2>
            <div className="w-24 h-1 bg-secondary mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg">Comprehensive logistics solutions designed to scale with your business and exceed customer expectations.</p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.map((service, idx) => (
              <motion.div key={idx} variants={fadeIn} className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 hover:border-secondary hover:shadow-md transition-all group">
                <div className="w-14 h-14 bg-primary/5 text-primary rounded-lg flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-primary transition-colors">
                  <service.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.desc}</p>
                <Link href="/services" className="text-primary font-semibold flex items-center gap-2 group-hover:text-secondary transition-colors">
                  Learn more <ArrowRight size={16} />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. Fleet Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <div className="relative">
                <img src={fleetImg} alt="Jaatram Logistics Fleet" className="rounded-lg shadow-2xl z-10 relative" />
                <div className="absolute -bottom-6 -right-6 w-full h-full border-4 border-secondary rounded-lg z-0"></div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <h2 className="text-4xl font-heading font-bold text-primary mb-6">A Powerful, Modern Fleet</h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Our operations rely on a modern fleet of well-maintained cargo vans and step-vans. Every vehicle is equipped with advanced GPS tracking, safety sensors, and optimized routing technology to ensure your packages arrive on time.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-gray-700 font-medium">
                  <ShieldCheck className="text-secondary" size={24} /> Fully Licensed & Insured
                </li>
                <li className="flex items-center gap-3 text-gray-700 font-medium">
                  <Navigation className="text-secondary" size={24} /> Real-Time GPS Tracking
                </li>
                <li className="flex items-center gap-3 text-gray-700 font-medium">
                  <Clock className="text-secondary" size={24} /> Preventative Maintenance Program
                </li>
              </ul>
              <Link href="/fleet" className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded font-bold hover:bg-primary/90 transition-colors">
                View Fleet Specs <ArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Operations & 6. Partnerships (Dark Theme) */}
      <section className="bg-[#071122] text-white py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-16 mb-24">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <img src={warehouseImg} alt="Warehouse Operations" className="rounded-lg shadow-xl" />
            </motion.div>
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 text-secondary font-bold uppercase tracking-widest mb-4">
                <span className="w-8 h-[2px] bg-secondary"></span> Operations
              </div>
              <h2 className="text-4xl font-heading font-bold mb-6">Precision Logistics & Warehousing</h2>
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                Delivery isn't just about driving; it's about what happens before the package ever hits the road. Our operational team processes thousands of parcels daily with an accuracy rate that sets the industry standard.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 bg-primary p-12 rounded-xl border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <h2 className="text-3xl font-heading font-bold mb-4">Business Partnerships</h2>
              <p className="text-gray-300 mb-8">
                We provide dedicated delivery capacity for e-commerce sellers, retailers, marketplaces, and warehouse operators. If you need a reliable last-mile partner that acts as an extension of your own brand, we have the infrastructure ready.
              </p>
              <Link href="/partnerships" className="bg-secondary text-primary font-bold px-8 py-3 rounded hover:bg-secondary/90 transition-colors inline-block">
                Partner With Us
              </Link>
            </div>
            <div className="relative z-10 flex flex-col gap-4">
              <div className="bg-[#071122] p-6 rounded border border-white/5 flex items-start gap-4">
                <Package className="text-secondary shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="font-bold text-lg mb-1">High Volume Capacity</h4>
                  <p className="text-gray-400 text-sm">Scalable solutions to handle seasonal spikes and sustained growth.</p>
                </div>
              </div>
              <div className="bg-[#071122] p-6 rounded border border-white/5 flex items-start gap-4">
                <Truck className="text-secondary shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="font-bold text-lg mb-1">Dedicated Routes</h4>
                  <p className="text-gray-400 text-sm">Consistent, predictable delivery schedules for your customers.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Careers CTA */}
      <section className="relative py-24 flex items-center">
        <div className="absolute inset-0 z-0">
          <img src={careerImg} alt="Jaatram Logistics Driver" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">Drive With Jaatram Logistics</h2>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto mb-10">
            We are always looking for reliable, safety-focused professionals to join our growing fleet. Enjoy competitive pay, flexible shifts, and steady routes.
          </p>
          <Link href="/careers" className="bg-secondary text-primary font-bold px-10 py-4 rounded text-lg hover:bg-white transition-colors shadow-lg">
            Apply Now
          </Link>
        </div>
      </section>

      {/* 8. Reviews & 9. FAQ */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Reviews */}
            <div>
              <div className="mb-10">
                <h2 className="text-3xl font-heading font-bold text-primary mb-2">Client Testimonials</h2>
                <div className="w-16 h-1 bg-secondary"></div>
              </div>
              <div className="space-y-6">
                {[
                  { name: "Sarah Jenkins", company: "Apex Retail Solutions", quote: "Jaatram completely transformed our local fulfillment. Their drivers are professional and the on-time rate is phenomenal." },
                  { name: "Michael Chang", company: "North E-Commerce Hub", quote: "We struggled with last-mile capacity until we partnered with Jaatram. They scaled with our holiday volume seamlessly." },
                  { name: "David Thorne", company: "Urban Auto Parts", quote: "Reliable, communicative, and transparent. The best fleet support decision we've made this year." }
                ].map((review, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    key={idx} 
                    className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 relative"
                  >
                    <div className="flex gap-1 text-secondary mb-4">
                      {[1,2,3,4,5].map(star => <Star key={star} size={16} fill="currentColor" />)}
                    </div>
                    <p className="text-gray-700 italic mb-4">"{review.quote}"</p>
                    <div>
                      <div className="font-bold text-primary">{review.name}</div>
                      <div className="text-sm text-gray-500">{review.company}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* FAQs */}
            <div>
              <div className="mb-10">
                <h2 className="text-3xl font-heading font-bold text-primary mb-2">Common Questions</h2>
                <div className="w-16 h-1 bg-secondary"></div>
              </div>
              <div className="space-y-4">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                    <button 
                      className="w-full px-6 py-4 text-left font-bold text-primary flex items-center justify-between hover:bg-gray-50 transition-colors"
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    >
                      {faq.q}
                      {openFaq === idx ? <ChevronUp size={20} className="text-secondary" /> : <ChevronDown size={20} className="text-gray-400" />}
                    </button>
                    {openFaq === idx && (
                      <div className="px-6 pb-4 text-gray-600 bg-white">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 10. Contact Preview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="bg-primary rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
            <div className="md:w-5/12 bg-secondary p-12 text-primary flex flex-col justify-center">
              <h3 className="text-3xl font-heading font-bold mb-6">Ready to Ship?</h3>
              <p className="mb-8 font-medium">Contact our dispatch team today to discuss your delivery needs and get a custom quote.</p>
              <ul className="space-y-6">
                <li className="flex items-center gap-4 font-bold">
                  <Phone size={24} className="opacity-80" /> 1-800-555-0199
                </li>
                <li className="flex items-center gap-4 font-bold">
                  <Mail size={24} className="opacity-80" /> dispatch@jaatramlogistics.ca
                </li>
                <li className="flex items-center gap-4 font-bold">
                  <MapPin size={24} className="opacity-80" /> Toronto, ON
                </li>
              </ul>
            </div>
            <div className="md:w-7/12 p-12 bg-primary">
              <form className="space-y-4" onSubmit={(e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const name = (form.elements.namedItem('name') as HTMLInputElement)?.value?.trim();
                const email = (form.elements.namedItem('email') as HTMLInputElement)?.value?.trim();
                const message = (form.elements.namedItem('message') as HTMLTextAreaElement)?.value?.trim();
                if (!name || !email || !message) {
                  toast.error('Please fill in your name, email, and message.');
                  return;
                }
                toast.success('Message sent! We will get back to you shortly.');
                form.reset();
              }}>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Name *</label>
                    <input name="name" type="text" required placeholder="Your name" className="w-full bg-white/5 border border-white/10 rounded px-4 py-2 text-white placeholder-white/30 focus:outline-none focus:border-secondary transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Company</label>
                    <input name="company" type="text" placeholder="Company name" className="w-full bg-white/5 border border-white/10 rounded px-4 py-2 text-white placeholder-white/30 focus:outline-none focus:border-secondary transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Email *</label>
                  <input name="email" type="email" required placeholder="you@company.com" className="w-full bg-white/5 border border-white/10 rounded px-4 py-2 text-white placeholder-white/30 focus:outline-none focus:border-secondary transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Message *</label>
                  <textarea name="message" rows={4} required placeholder="Tell us about your delivery needs..." className="w-full bg-white/5 border border-white/10 rounded px-4 py-2 text-white placeholder-white/30 focus:outline-none focus:border-secondary transition-colors"></textarea>
                </div>
                <button type="submit" className="w-full bg-secondary text-primary font-bold py-3 rounded hover:bg-white transition-colors mt-2">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
