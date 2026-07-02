import React, { useEffect, useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { toast } from 'sonner';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    document.title = "Contact Us | Jaatram Logistics";
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Message sent! Our support team will get back to you shortly.");
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="bg-gray-50 pt-20 pb-24">
      
      {/* Header */}
      <section className="bg-primary text-white py-16">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Contact Jaatram</h1>
          <p className="text-lg text-gray-300">We operate 7 days a week. Reach out to our dispatch or sales team for immediate assistance.</p>
        </div>
      </section>

      <div className="container mx-auto px-4 mt-12">
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          
          {/* Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/5 text-primary rounded-lg flex items-center justify-center shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-bold text-primary text-lg mb-1">Headquarters</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Toronto, Ontario<br />
                  Operations across ON, AB, BC<br />
                  Canada
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/5 text-primary rounded-lg flex items-center justify-center shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="font-bold text-primary text-lg mb-1">Dispatch & Support</h3>
                <p className="text-primary font-medium mb-1">1-800-555-0199</p>
                <p className="text-gray-500 text-xs">For active delivery inquiries</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/5 text-primary rounded-lg flex items-center justify-center shrink-0">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="font-bold text-primary text-lg mb-1">Email Us</h3>
                <p className="text-primary text-sm font-medium mb-1 hover:text-secondary cursor-pointer">dispatch@jaatramlogistics.ca</p>
                <p className="text-primary text-sm font-medium hover:text-secondary cursor-pointer">sales@jaatramlogistics.ca</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/5 text-primary rounded-lg flex items-center justify-center shrink-0">
                <Clock size={24} />
              </div>
              <div>
                <h3 className="font-bold text-primary text-lg mb-1">Operating Hours</h3>
                <p className="text-gray-600 text-sm">Monday - Sunday</p>
                <p className="text-gray-600 text-sm">6:00 AM - 10:00 PM EST</p>
              </div>
            </div>
          </div>

          {/* Contact Form & Map */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 md:p-10 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-heading font-bold text-primary mb-6">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Your Name *</label>
                    <input required type="text" className="w-full border border-gray-300 rounded px-4 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Company (Optional)</label>
                    <input type="text" className="w-full border border-gray-300 rounded px-4 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                    <input required type="email" className="w-full border border-gray-300 rounded px-4 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input type="tel" className="w-full border border-gray-300 rounded px-4 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subject *</label>
                  <select required className="w-full border border-gray-300 rounded px-4 py-2.5 focus:border-primary outline-none bg-white">
                    <option value="">Select a subject...</option>
                    <option value="sales">Sales & Partnerships</option>
                    <option value="tracking">Track a Shipment</option>
                    <option value="careers">Careers & Hiring</option>
                    <option value="other">Other Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                  <textarea required rows={5} className="w-full border border-gray-300 rounded px-4 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary outline-none"></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="bg-primary text-white font-bold px-8 py-3 rounded hover:bg-primary/90 transition-colors flex items-center gap-2 disabled:opacity-70"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'} <Send size={18} />
                </button>
              </form>
            </div>

            {/* Map Placeholder */}
            <div className="bg-gray-200 h-64 rounded-xl border border-gray-300 overflow-hidden relative group">
              {/* Fake Map UI */}
              <div className="absolute inset-0 opacity-40 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0wIDIwaDQwTTAgMTBoNDBNMCAzMGg0ME0yMCAwdjQwTTEwIDB2NDBNMzAgMHY0MCIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjEiIG9wYWNpdHk9Ii4xIi8+PC9zdmc+')]"></div>
              <div className="absolute inset-0 flex items-center justify-center flex-col text-primary">
                <MapPin size={48} className="text-secondary drop-shadow-lg mb-2" />
                <div className="bg-white px-4 py-2 rounded-full font-bold shadow-md text-sm border border-gray-200">
                  Toronto, ON
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
