import React, { useEffect, useState } from 'react';
import { PackageSearch, Search, AlertCircle, Phone } from 'lucide-react';
import { Link } from 'wouter';

export default function Track() {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    document.title = "Track Shipment | Jaatram Logistics";
    window.scrollTo(0, 0);
  }, []);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingNumber.trim()) return;
    
    setIsSearching(true);
    setHasSearched(false);

    // Simulate API delay
    setTimeout(() => {
      setIsSearching(false);
      setHasSearched(true);
    }, 1200);
  };

  return (
    <div className="bg-gray-50 pt-20 min-h-screen flex flex-col">
      
      <section className="bg-primary text-white py-20 flex-1 flex flex-col justify-center relative overflow-hidden">
        {/* Background Graphic */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
          <PackageSearch size={600} />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">Track Your Shipment</h1>
            <p className="text-xl text-gray-300 mb-10">
              Enter your Jaatram tracking number or partner order ID to see the status of your delivery.
            </p>

            <form onSubmit={handleTrack} className="relative max-w-xl mx-auto mb-8">
              <input 
                type="text" 
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                placeholder="e.g. JTL-849201948"
                className="w-full bg-white text-gray-900 font-medium text-lg rounded-full pl-6 pr-32 py-4 shadow-xl focus:outline-none focus:ring-4 focus:ring-secondary/50 transition-all border-none uppercase"
              />
              <button 
                type="submit"
                disabled={isSearching || !trackingNumber.trim()}
                className="absolute right-2 top-2 bottom-2 bg-secondary text-primary font-bold px-6 rounded-full hover:bg-white transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                {isSearching ? 'Tracking...' : (
                  <>Track <Search size={18} /></>
                )}
              </button>
            </form>

            {/* Results Area */}
            {hasSearched && (
              <div className="bg-white text-left p-6 rounded-xl shadow-2xl max-w-xl mx-auto border border-gray-200 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-start gap-4 text-gray-800">
                  <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                    <AlertCircle size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">System Update</h3>
                    <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                      Our public tracking portal is currently undergoing scheduled maintenance to improve real-time GPS accuracy. 
                    </p>
                    <div className="bg-gray-50 p-4 rounded border border-gray-200">
                      <p className="text-sm text-gray-700 font-medium mb-2">For immediate status updates on tracking <span className="font-mono bg-gray-200 px-1 rounded">{trackingNumber.toUpperCase()}</span>:</p>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-primary font-bold">
                          <Phone size={16} className="text-secondary" /> 1-800-555-0199
                        </li>
                        <li className="text-xs text-gray-500">
                          Please have your tracking number ready when speaking with dispatch.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

    </div>
  );
}
