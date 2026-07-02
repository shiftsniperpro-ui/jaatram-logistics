import React, { useEffect, useState } from 'react';
import { Calculator, ArrowRight, ShieldCheck, Clock } from 'lucide-react';
import { toast } from 'sonner';

export default function Quote() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    document.title = "Get a Quote | Jaatram Logistics";
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Quote request submitted! A dispatch agent will email you pricing within 2 hours.");
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="bg-gray-50 pt-20 pb-24 min-h-screen flex flex-col">
      
      <section className="bg-primary text-white py-16">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h1 className="text-4xl font-heading font-bold mb-4">Request a Delivery Quote</h1>
          <p className="text-gray-300">Provide the details of your shipment or operational needs, and our team will provide competitive pricing.</p>
        </div>
      </section>

      <div className="container mx-auto px-4 -mt-8 flex-1">
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="grid md:grid-cols-3">
            
            {/* Sidebar Info */}
            <div className="bg-gray-100 p-8 border-r border-gray-200 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mb-6">
                  <Calculator size={24} />
                </div>
                <h3 className="font-bold text-primary text-xl mb-4">Transparent Pricing</h3>
                <p className="text-sm text-gray-600 mb-8">We build our pricing models based on volume, distance, and SLA requirements. No hidden fuel surcharges or unexpected fees.</p>
                
                <ul className="space-y-4">
                  <li className="flex gap-3">
                    <Clock className="text-secondary shrink-0" size={20} />
                    <span className="text-sm text-gray-700">Quotes provided within 2 business hours</span>
                  </li>
                  <li className="flex gap-3">
                    <ShieldCheck className="text-secondary shrink-0" size={20} />
                    <span className="text-sm text-gray-700">All quotes include standard insurance</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Form */}
            <div className="md:col-span-2 p-8 md:p-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="pb-4 border-b border-gray-100 mb-6">
                  <h4 className="font-heading font-bold text-lg text-primary">Shipment Details</h4>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Pickup City *</label>
                    <input required type="text" className="w-full border border-gray-300 rounded px-3 py-2 focus:border-primary outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Delivery City *</label>
                    <input required type="text" className="w-full border border-gray-300 rounded px-3 py-2 focus:border-primary outline-none" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
                    <select required className="w-full border border-gray-300 rounded px-3 py-2 focus:border-primary outline-none bg-white">
                      <option value="parcel">Parcel</option>
                      <option value="skid">Pallet / Skid</option>
                      <option value="vehicle">Vehicle</option>
                      <option value="route">Dedicated Route</option>
                    </select>
                  </div>
                  <div className="col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Weight (lbs)</label>
                    <input type="number" className="w-full border border-gray-300 rounded px-3 py-2 focus:border-primary outline-none" />
                  </div>
                  <div className="col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Target Date</label>
                    <input type="date" className="w-full border border-gray-300 rounded px-3 py-2 focus:border-primary outline-none text-gray-600" />
                  </div>
                </div>

                <div className="pb-4 border-b border-gray-100 mt-8 mb-6">
                  <h4 className="font-heading font-bold text-lg text-primary">Contact Information</h4>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Business Name</label>
                  <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 focus:border-primary outline-none" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                    <input required type="email" className="w-full border border-gray-300 rounded px-3 py-2 focus:border-primary outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                    <input required type="tel" className="w-full border border-gray-300 rounded px-3 py-2 focus:border-primary outline-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Special Requirements / Notes</label>
                  <textarea rows={3} className="w-full border border-gray-300 rounded px-3 py-2 focus:border-primary outline-none"></textarea>
                </div>

                <div className="pt-4 flex justify-end">
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="bg-primary text-white font-bold px-8 py-3 rounded hover:bg-primary/90 transition-colors flex items-center gap-2 disabled:opacity-70"
                  >
                    {isSubmitting ? 'Sending...' : 'Request Quote'} <ArrowRight size={18} />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
