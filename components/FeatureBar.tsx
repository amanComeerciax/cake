import React from 'react';
import { Truck, HeadphonesIcon, Award, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: <Truck size={24} />,
    title: 'Fast Shipping',
    description: 'Quick and safe delivery anywhere.',
  },
  {
    icon: <HeadphonesIcon size={24} />,
    title: '24/7 Support',
    description: 'We are here to help anytime.',
  },
  {
    icon: <Award size={24} />,
    title: 'Premium Quality',
    description: 'Baked fresh with finest ingredients.',
  },
  {
    icon: <ShieldCheck size={24} />,
    title: 'Secure Payment',
    description: '100% secure payment processing.',
  },
];

const FeatureBar = () => {
  return (
    <section className="bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`flex items-center gap-4 ${
                index !== features.length - 1 ? 'lg:border-r border-gray-100 lg:pr-8' : 'lg:pl-8'
              } ${index !== 0 ? 'lg:pl-8' : ''}`}
            >
              <div className="w-14 h-14 rounded-full bg-primary-light/40 flex items-center justify-center text-primary flex-shrink-0">
                {feature.icon}
              </div>
              <div>
                <h4 className="font-heading font-bold text-dark text-lg">{feature.title}</h4>
                <p className="text-text-muted text-sm">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureBar;
