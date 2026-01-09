
import React from 'react';
import { MapPin, BedDouble, Bath, Square, Eye } from 'lucide-react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
  actions?: React.ReactNode;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, actions }) => {
  return (
    <div className="bg-white dark:bg-galaxy-card rounded-3xl shadow-sm border border-slate-100 dark:border-galaxy-border overflow-hidden hover:shadow-lg transition-all duration-300 group relative">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={property.image} 
          alt={property.title} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 bg-white/30 backdrop-blur-md p-2 rounded-full text-white hover:bg-white hover:text-emerald-500 transition-colors cursor-pointer">
          <Eye size={16} />
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
           <h3 className="font-bold text-slate-800 dark:text-white text-lg truncate pr-2">{property.title}</h3>
           <span className="font-bold text-emerald-500 text-lg">${property.price.toLocaleString()}</span>
        </div>
        
        <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-xs font-medium mb-5">
          <MapPin size={14} />
          {property.location}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-800">
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300 text-xs font-semibold bg-slate-50 dark:bg-slate-800 px-2 py-1.5 rounded-lg">
            <BedDouble size={14} className="text-slate-400" />
            {property.beds}
          </div>
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300 text-xs font-semibold bg-slate-50 dark:bg-slate-800 px-2 py-1.5 rounded-lg">
            <Bath size={14} className="text-slate-400" />
            {property.baths}
          </div>
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300 text-xs font-semibold bg-slate-50 dark:bg-slate-800 px-2 py-1.5 rounded-lg">
            <Square size={14} className="text-slate-400" />
            {property.sqft}
          </div>
        </div>

        {actions && (
          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex gap-2">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
};
