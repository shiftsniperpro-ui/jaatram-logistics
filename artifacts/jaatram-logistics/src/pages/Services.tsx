import React, { useEffect } from 'react';
import { Link } from 'wouter';
import { MapPin, Package, Truck, Navigation, Calendar, Settings, Briefcase, Warehouse, LineChart, ArrowRight } from 'lucide-react';
import deliveryImg from '@assets/ChatGPT_Image_Jul_1,_2026,_10_01_08_PM_1782958145661.png';

const allServices = [
  {
    icon: MapPin,
    title: "Last-Mile Delivery",
    desc: "The critical final step of the supply chain. We ensure packages move from the local distribution hub to the customer's doorstep swiftly and securely."
  },
  {
    icon: Package,
    title: "E-Commerce Delivery",
    desc: "Tailored fulfillment for online sellers. We integrate with your existing workflow to provide reliable, high-volume parcel delivery."
  },
  {
    icon: Briefcase,
    title: "Retail & Store Delivery",
    desc: "Store-to-door services for brick-and-mortar locations needing same-day or next-day local delivery for their customers."
  },
  {
    icon: Truck,
    title: "Vehicle Transport",
    desc: "Safe, insured commercial transport of vans and fleet vehicles between operational centers or maintenance facilities."
  },
  {
    icon: Settings,
    title: "Fleet Support",
    desc: "Supplement your existing logistics network. We provide fully equipped vehicles and trained drivers on a dedicated basis."
  },
  {
    icon: Calendar,
    title: "Scheduled Delivery",
    desc: "Predictable, recurring deliveries. Perfect for medical supplies, corporate mail runs, or subscription box companies."
  },
  {
    icon: Warehouse,
    title: "Warehouse Support",
    desc: "Pre-sort, cross-docking, and staging assistance to ensure smooth transitions from freight delivery to local dispatch."
  },
  {
    icon: Navigation,
    title: "Route Support & Optimization",
    desc: "Utilizing advanced routing software to assist businesses in mapping out their own efficient delivery networks."
  },
  {
    icon: LineChart,
    title: "Volume Scalability",
    desc: "Surge capacity for peak seasons (Q4, Prime Day, Black Friday) without the overhead of hiring temporary staff."
  }
];

export default function Services() {
  useEffect(() => {
    document.title = "Our Services | Jaatram Logistics";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-gray-50 pt-20">
      
      {/* Header */}
      <section className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">Our Services</h1>
          <p className="text-xl text-gray-300">
            End-to-end delivery and logistics solutions engineered for businesses that demand reliability.
          </p>
        </div>
      </section>

      {/* Intro section with Image */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-heading font-bold text-primary mb-6">More Than Just Driving</h2>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                Logistics is a complex puzzle. At Jaatram Logistics, we provide more than just a truck and a driver—we provide a comprehensive operational system. From the moment a parcel hits our hub to the second it is safely photographed at a customer's door, our service stack is designed to minimize loss and maximize speed.
              </p>
              <Link href="/quote" className="inline-flex items-center gap-2 font-bold text-primary hover:text-secondary transition-colors border-b-2 border-secondary pb-1">
                Request a Custom Service Quote <ArrowRight size={18} />
              </Link>
            </div>
            <div className="lg:w-1/2">
              <img src={deliveryImg} alt="Driver delivering a package" className="rounded-lg shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allServices.map((service, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:border-secondary hover:shadow-lg transition-all group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 rounded-bl-full -z-10 group-hover:bg-secondary/10 transition-colors"></div>
                <div className="w-16 h-16 bg-primary text-white rounded-xl flex items-center justify-center mb-6 shadow-md relative z-10 group-hover:scale-110 transition-transform">
                  <service.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4 relative z-10">{service.title}</h3>
                <p className="text-gray-600 relative z-10">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Bottom */}
      <section className="bg-primary py-20 text-center border-t border-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">Need a custom logistics solution?</h2>
          <p className="text-gray-300 mb-10 max-w-2xl mx-auto">
            Every business is unique. We can tailor our fleet, schedules, and routing to fit your exact operational requirements. Contact our dispatch team to build a plan.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/quote" className="bg-secondary text-primary font-bold px-8 py-4 rounded hover:bg-white transition-colors">
              Get a Quote
            </Link>
            <Link href="/contact" className="bg-transparent border border-white text-white font-bold px-8 py-4 rounded hover:bg-white/10 transition-colors">
              Contact Dispatch
            </Link>
          </div>
        </div>
      </section>
      
    </div>
  );
}
