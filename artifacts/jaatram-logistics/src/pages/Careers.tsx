import React, { useEffect, useState } from 'react';
import { MapPin, DollarSign, CalendarDays, Award, Upload } from 'lucide-react';
import { toast } from 'sonner';
import careerHeroImg from '@assets/ChatGPT_Image_Jul_1,_2026,_10_06_37_PM_1782958145670.png';

export default function Careers() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [availabilityError, setAvailabilityError] = useState<string | null>(null);
  const [availability, setAvailability] = useState<string[]>([]);

  useEffect(() => {
    document.title = "Careers | Jaatram Logistics";
    window.scrollTo(0, 0);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const allowed = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!allowed.includes(file.type)) {
        setFileError('Only PDF, DOC, or DOCX files are accepted.');
        e.target.value = '';
        setFileName(null);
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setFileError('File must be 5MB or smaller.');
        e.target.value = '';
        setFileName(null);
        return;
      }
      setFileName(file.name);
    }
  };

  const toggleAvailability = (opt: string) => {
    setAvailabilityError(null);
    setAvailability(prev => prev.includes(opt) ? prev.filter(o => o !== opt) : [...prev, opt]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (availability.length === 0) {
      setAvailabilityError('Please select at least one availability option.');
      return;
    }
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Application submitted successfully! Our recruiting team will review it soon.");
      (e.target as HTMLFormElement).reset();
      setFileName(null);
      setAvailability([]);
    }, 2000);
  };

  return (
    <div className="bg-gray-50 pt-20">
      
      {/* Hero */}
      <section className="relative h-[500px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img src={careerHeroImg} alt="Driver taking a break" className="w-full h-full object-cover object-top" />
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">Drive With Us</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto mb-8">
            Join a fast-growing, professional team. We offer competitive pay, steady routes, and a culture that puts safety and respect first.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-16">
            
            {/* Why Join */}
            <div className="lg:col-span-5 lg:col-start-1">
              <h2 className="text-3xl font-heading font-bold text-primary mb-8">Why Jaatram Logistics?</h2>
              
              <div className="grid gap-6">
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 flex gap-4">
                  <DollarSign className="text-secondary shrink-0 mt-1" size={28} />
                  <div>
                    <h3 className="font-bold text-primary text-lg mb-2">Competitive Pay</h3>
                    <p className="text-gray-600 text-sm">Industry-leading hourly rates, performance bonuses, and reliable bi-weekly pay via direct deposit.</p>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 flex gap-4">
                  <CalendarDays className="text-secondary shrink-0 mt-1" size={28} />
                  <div>
                    <h3 className="font-bold text-primary text-lg mb-2">Steady, Flexible Shifts</h3>
                    <p className="text-gray-600 text-sm">Full-time and part-time schedules available. We operate 7 days a week, giving you the flexibility to work when you want.</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 flex gap-4">
                  <Award className="text-secondary shrink-0 mt-1" size={28} />
                  <div>
                    <h3 className="font-bold text-primary text-lg mb-2">Top-Tier Fleet</h3>
                    <p className="text-gray-600 text-sm">Drive modern, fully-maintained, and climate-controlled vans equipped with the latest safety technology.</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 flex gap-4">
                  <MapPin className="text-secondary shrink-0 mt-1" size={28} />
                  <div>
                    <h3 className="font-bold text-primary text-lg mb-2">Local Routes</h3>
                    <p className="text-gray-600 text-sm">Start and end your day in the same city. No long-haul trucking or overnight out-of-town stays required.</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-6 bg-[#071122] text-white rounded-xl">
                <h3 className="font-heading font-bold text-xl mb-4">Requirements:</h3>
                <ul className="space-y-2 text-sm text-gray-300 list-disc list-inside pl-4">
                  <li>Valid provincial driver's license</li>
                  <li>Clean driving record (abstract required)</li>
                  <li>Ability to lift packages up to 50 lbs</li>
                  <li>Must be at least 21 years of age</li>
                  <li>Strong communication and customer service skills</li>
                </ul>
              </div>
            </div>

            {/* Application Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 md:p-10">
                <h2 className="text-3xl font-heading font-bold text-primary mb-2">Driver Application</h2>
                <p className="text-gray-500 mb-8">Take the first step. Fill out the form below to apply.</p>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                      <input required type="text" className="w-full border border-gray-300 rounded px-4 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                      <input required type="tel" className="w-full border border-gray-300 rounded px-4 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                      <input required type="email" className="w-full border border-gray-300 rounded px-4 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">City / Province *</label>
                      <input required type="text" placeholder="e.g. Toronto, ON" className="w-full border border-gray-300 rounded px-4 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">License Type *</label>
                      <select required className="w-full border border-gray-300 rounded px-4 py-2.5 focus:border-primary outline-none bg-white">
                        <option value="">Select license...</option>
                        <option value="G">Class G (or provincial equivalent)</option>
                        <option value="G2">Class G2</option>
                        <option value="DZ">Class DZ</option>
                        <option value="AZ">Class AZ</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Experience *</label>
                      <select required className="w-full border border-gray-300 rounded px-4 py-2.5 focus:border-primary outline-none bg-white">
                        <option value="">Select experience...</option>
                        <option value="none">Less than 1 year</option>
                        <option value="1-2">1 - 2 years</option>
                        <option value="3-5">3 - 5 years</option>
                        <option value="5+">5+ years</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Availability *</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {['Weekdays', 'Weekends', 'Full-Time', 'Part-Time'].map(opt => (
                        <label key={opt} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={availability.includes(opt)}
                            onChange={() => toggleAvailability(opt)}
                            className="w-4 h-4 text-primary rounded border-gray-300 focus:ring-primary"
                          />
                          {opt}
                        </label>
                      ))}
                    </div>
                    {availabilityError && <p className="text-red-500 text-xs mt-2">{availabilityError}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Upload Resume</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:bg-gray-50 transition-colors relative">
                      <input 
                        type="file" 
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                      />
                      <Upload className="mx-auto text-gray-400 mb-2" size={24} />
                      <p className="text-sm text-gray-600 font-medium">
                        {fileName ? fileName : 'Click or drag file to upload'}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">PDF, DOC, DOCX up to 5MB</p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Message / Additional Info</label>
                    <textarea rows={3} className="w-full border border-gray-300 rounded px-4 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary outline-none"></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-secondary text-primary font-bold py-4 rounded text-lg hover:bg-secondary/90 transition-colors flex items-center justify-center shadow-lg"
                  >
                    {isSubmitting ? 'Submitting Application...' : 'Submit Application'}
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
