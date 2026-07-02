import React, { useEffect } from 'react';
import { ShieldCheck, Navigation, Clock, Award } from 'lucide-react';
import { motion } from 'framer-motion';

import teamImg from '@assets/ChatGPT_Image_Jul_1,_2026,_10_01_21_PM_1782958145662.png';
import warehouseImg from '@assets/ChatGPT_Image_Jul_1,_2026,_10_01_06_PM_1782958145661.png';

export default function About() {
  useEffect(() => {
    document.title = "About Us | Jaatram Logistics";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-gray-50 pt-20">
      {/* Header */}
      <section className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">About Jaatram Logistics</h1>
          <p className="text-xl text-gray-300">
            A premier last-mile delivery partner built on precision, reliability, and scale.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 text-secondary font-bold uppercase tracking-widest mb-4">
                <span className="w-8 h-[2px] bg-secondary"></span> Our Story
              </div>
              <h2 className="text-3xl font-heading font-bold text-primary mb-6">Driven By Excellence</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Jaatram Logistics was founded with a clear mission: to elevate the standard of last-mile delivery across Canada. We recognized that the final leg of the supply chain is often the most critical—it's the only time a logistics process directly touches the end consumer.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Operating originally on a high-volume DSP (Delivery Service Partner) model, our infrastructure was stress-tested in the most demanding delivery environments. We learned how to route efficiently, manage large fleets, and maintain a safety-first culture while hitting rigorous delivery targets.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, we bring that enterprise-grade capability to businesses of all sizes across Ontario, Alberta, and British Columbia. From e-commerce giants to local retailers, we ensure every package is treated with priority.
              </p>
            </div>
            <div className="lg:w-1/2">
              <div className="relative">
                <img src={teamImg} alt="Jaatram Team" className="rounded-lg shadow-xl relative z-10" />
                <div className="absolute top-6 -right-6 w-full h-full bg-secondary/20 rounded-lg z-0"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-white border-y border-gray-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center mb-4 text-primary">
                <ShieldCheck size={32} />
              </div>
              <h3 className="font-bold text-primary mb-2">Licensed & Insured</h3>
              <p className="text-sm text-gray-500">Full commercial coverage</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center mb-4 text-primary">
                <Navigation size={32} />
              </div>
              <h3 className="font-bold text-primary mb-2">GPS Tracked</h3>
              <p className="text-sm text-gray-500">Real-time fleet visibility</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center mb-4 text-primary">
                <Clock size={32} />
              </div>
              <h3 className="font-bold text-primary mb-2">7-Day Operations</h3>
              <p className="text-sm text-gray-500">Weekend delivery standard</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center mb-4 text-primary">
                <Award size={32} />
              </div>
              <h3 className="font-bold text-primary mb-2">Professional Team</h3>
              <p className="text-sm text-gray-500">Uniformed & vetted drivers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Values */}
      <section className="py-20 bg-[#071122] text-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row-reverse gap-16 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-heading font-bold mb-8">Our Core Values</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded bg-secondary text-primary flex items-center justify-center shrink-0 font-bold">01</div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Safety Above All</h4>
                    <p className="text-gray-400">Our drivers are our greatest asset. Strict protocols, regular vehicle maintenance, and comprehensive training ensure safety on every route.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded bg-secondary text-primary flex items-center justify-center shrink-0 font-bold">02</div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Operational Precision</h4>
                    <p className="text-gray-400">Logistics is a game of margins. We utilize data, technology, and robust management to optimize every delivery window.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded bg-secondary text-primary flex items-center justify-center shrink-0 font-bold">03</div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Client Trust</h4>
                    <p className="text-gray-400">When we deliver a package, we are representing your business. We treat your brand's reputation as carefully as we treat our own.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <img src={warehouseImg} alt="Warehouse operations" className="rounded-xl shadow-2xl opacity-90 hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
