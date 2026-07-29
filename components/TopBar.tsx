import React from 'react';
import { MapPin, Phone } from 'lucide-react';

const TopBar = () => {
  return (
    <div className="hidden md:flex w-full bg-dark text-white text-xs py-2 px-6 justify-between items-center z-50 relative">
      <div className="flex items-center space-x-2">
        <span className="text-primary-light">New Launched 🎂</span>
        <span>Save 30% Off Your Order</span>
      </div>
      
      <div className="font-medium tracking-wide">
        Free Delivery For Orders Above $40
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-1">
          <Phone size={14} className="text-primary" />
          <span>+91 8160700255</span>
        </div>
        <div className="flex items-center space-x-1" title="SmitDhara Complex, opp. Hero bike showroom, nr. Vijay Cross Road, Sarvottam Nagar Society, Navrangpura, Ahmedabad, Gujarat 380009">
          <MapPin size={14} className="text-primary" />
          <span>SmitDhara Complex, Ahmedabad, Gujarat</span>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
