import React, { useEffect, useState } from 'react';
import { Building2, Handshake, BarChart3, Clock, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import partnershipImg from '@assets/ChatGPT_Image_Jul_1,_2026,_10_02_21_PM_1782958145662.png';

export default function Partnerships() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    document.title = "Business Partnerships | Jaatram Logistics";
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Partnership inquiry submitted successfully! Our team will contact you shortly.");
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="bg-gray-50 pt-20">
      
      {/* Header */}
      <section className="bg-[#071122] text-white py-24 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-30 mix-blend-screen mask-image-gradient">
          <img src={partnershipImg} alt="Logistics Network" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-secondary font-bold uppercase tracking-widest mb-6">
              <span className="w-8 h-[2px] bg-secondary"></span> B2B Logistics
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Scale Your Operations. We'll Handle the Road.</h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Dedicated delivery capacity for online retailers, warehouse operators, and growing brands. Treat our fleet like your own.
            </p>
          </div>
        </div>
      </section>

      {/* Target Audience & Benefits */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-16">
            
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-heading font-bold text-primary mb-8">Why Partner With Jaatram?</h2>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/5 text-primary flex items-center justify-center shrink-0">
                    <BarChart3 size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-primary mb-2">Volume Elasticity</h3>
                    <p className="text-gray-600">Peak seasons can break internal delivery teams. We offer the elasticity to handle sudden spikes in volume without compromising on delivery speed or customer satisfaction.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/5 text-primary flex items-center justify-center shrink-0">
                    <Handshake size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-primary mb-2">Brand Extension</h3>
                    <p className="text-gray-600">Our drivers are uniformed, professional, and courteous. We understand that we are the final face your customer sees. We protect your brand equity at the doorstep.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/5 text-primary flex items-center justify-center shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-primary mb-2">Dedicated Routes & Schedules</h3>
                    <p className="text-gray-600">Need specific injection times? Want a dedicated route running 7 days a week? We build custom Service Level Agreements (SLAs) tailored to your operational rhythm.</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 bg-gray-50 p-8 rounded-xl border border-gray-100">
                <h3 className="font-heading font-bold text-primary text-xl mb-4">Ideal Partners</h3>
                <ul className="grid sm:grid-cols-2 gap-3">
                  <li className="flex items-center gap-2 text-gray-700"><CheckCircle2 className="text-secondary" size={18} /> E-Commerce Sellers</li>
                  <li className="flex items-center gap-2 text-gray-700"><CheckCircle2 className="text-secondary" size={18} /> 3PL & Warehouses</li>
                  <li className="flex items-center gap-2 text-gray-700"><CheckCircle2 className="text-secondary" size={18} /> Subscription Services</li>
                  <li className="flex items-center gap-2 text-gray-700"><CheckCircle2 className="text-secondary" size={18} /> Medical & Pharmacy</li>
                  <li className="flex items-center gap-2 text-gray-700"><CheckCircle2 className="text-secondary" size={18} /> Large Retailers</li>
                  <li className="flex items-center gap-2 text-gray-700"><CheckCircle2 className="text-secondary" size={18} /> Freight Forwarders</li>
                </ul>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-xl shadow-xl border border-gray-100 p-8 sticky top-28">
                <div className="flex items-center gap-3 mb-6">
                  <Building2 className="text-secondary" size={28} />
                  <h3 className="text-2xl font-heading font-bold text-primary">Partnership Inquiry</h3>
                </div>
                <p className="text-sm text-gray-500 mb-6">Fill out the form below to connect with our B2B account management team.</p>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Company Name *</label>
                    <input required type="text" className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Contact Name *</label>
                      <input required type="text" className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-primary transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                      <input required type="tel" className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-primary transition-colors" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Work Email *</label>
                    <input required type="email" className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-primary transition-colors" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Monthly Volume</label>
                    <select className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-primary bg-white text-gray-700">
                      <option value="">Select volume...</option>
                      <option value="1-500">1 - 500 packages</option>
                      <option value="501-2000">501 - 2,000 packages</option>
                      <option value="2001-5000">2,001 - 5,000 packages</option>
                      <option value="5000+">5,000+ packages</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">How can we help? *</label>
                    <textarea required rows={4} className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-primary transition-colors"></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-primary text-white font-bold py-3 rounded hover:bg-primary/90 transition-colors mt-4 flex items-center justify-center disabled:opacity-70"
                  >
                    {isSubmitting ? 'Sending Inquiry...' : 'Submit Inquiry'}
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
