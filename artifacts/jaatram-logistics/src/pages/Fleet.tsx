import React, { useEffect } from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Truck, ShieldCheck, Map, Settings, Zap, Key } from 'lucide-react';
import fleetImg from '@assets/ChatGPT_Image_Jul_1,_2026,_09_57_48_PM_1782958145651.png';
import fleetImg2 from '@assets/ChatGPT_Image_Jul_1,_2026,_10_03_31_PM_1782958145666.png';

export default function Fleet() {
  useEffect(() => {
    document.title = "Our Fleet | Jaatram Logistics";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-gray-50 pt-20">
      
      {/* Header */}
      <section className="bg-primary text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={fleetImg2} alt="Vans" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 text-center max-w-3xl relative z-10">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">The Jaatram Fleet</h1>
          <p className="text-xl text-gray-300">
            A modern, well-maintained fleet engineered for maximum uptime and reliable delivery capacity.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-heading font-bold text-primary mb-6">Built for the Long Haul (and the Last Mile)</h2>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                You can't deliver excellence with broken equipment. Our operations rely on a standardized fleet of commercial cargo vans, specifically selected for payload capacity, urban maneuverability, and reliability. 
              </p>
              <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                By maintaining a uniform fleet, we streamline maintenance, reduce downtime, and ensure our drivers are operating vehicles they are intimately familiar with.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-gray-50 p-4 rounded border-l-4 border-secondary">
                  <div className="text-3xl font-heading font-bold text-primary mb-1">100+</div>
                  <div className="text-sm text-gray-500 font-medium uppercase">Active Vehicles</div>
                </div>
                <div className="bg-gray-50 p-4 rounded border-l-4 border-secondary">
                  <div className="text-3xl font-heading font-bold text-primary mb-1">99.8%</div>
                  <div className="text-sm text-gray-500 font-medium uppercase">Fleet Uptime</div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <img src={fleetImg} alt="Jaatram Fleet Lineup" className="rounded-xl shadow-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Specs / Tech */}
      <section className="py-20 bg-[#071122] text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-bold mb-4">Fleet Technology & Standards</h2>
            <div className="w-24 h-1 bg-secondary mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white/5 border border-white/10 p-8 rounded-xl hover:border-secondary/50 transition-colors">
              <Map className="text-secondary mb-4" size={36} />
              <h3 className="text-xl font-bold mb-3">Telematics & GPS</h3>
              <p className="text-gray-400">Every vehicle is equipped with advanced telematics providing real-time location data, route history, and geofencing capabilities.</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-8 rounded-xl hover:border-secondary/50 transition-colors">
              <ShieldCheck className="text-secondary mb-4" size={36} />
              <h3 className="text-xl font-bold mb-3">Safety Sensors</h3>
              <p className="text-gray-400">Backup cameras, collision avoidance systems, and blind-spot monitoring protect our drivers and the public.</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-8 rounded-xl hover:border-secondary/50 transition-colors">
              <Settings className="text-secondary mb-4" size={36} />
              <h3 className="text-xl font-bold mb-3">Preventative Maintenance</h3>
              <p className="text-gray-400">Strict preventative schedules and daily driver vehicle inspection reports (DVIR) catch issues before they cause breakdowns.</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-8 rounded-xl hover:border-secondary/50 transition-colors">
              <Key className="text-secondary mb-4" size={36} />
              <h3 className="text-xl font-bold mb-3">Secure Cargo Holds</h3>
              <p className="text-gray-400">Reinforced bulkhead partitions, automated locking systems, and structural shelving to protect high-value freight.</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-8 rounded-xl hover:border-secondary/50 transition-colors">
              <Truck className="text-secondary mb-4" size={36} />
              <h3 className="text-xl font-bold mb-3">Standardized Uniformity</h3>
              <p className="text-gray-400">Clean, clearly branded navy and gold livery. Professional presentation on every street and at every loading dock.</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-8 rounded-xl hover:border-secondary/50 transition-colors">
              <Zap className="text-secondary mb-4" size={36} />
              <h3 className="text-xl font-bold mb-3">EV Ready Infrastructure</h3>
              <p className="text-gray-400">We are actively assessing and integrating electric cargo vehicles to prepare for a sustainable, zero-emission logistics future.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-50 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-heading font-bold text-primary mb-6">Need dedicated capacity?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Our fleet is available to support your growing delivery demands. Learn more about how we partner with businesses.
          </p>
          <Link href="/partnerships" className="bg-primary text-white font-bold px-8 py-4 rounded hover:bg-primary/90 transition-colors inline-block">
            Explore Business Partnerships
          </Link>
        </div>
      </section>

    </div>
  );
}
