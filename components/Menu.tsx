
import React from 'react';
import { MENU_DATA } from '../constants';

const Menu: React.FC = () => {
  return (
    <div className="py-16 md:py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Menu Highlights</h2>
          <p className="text-slate-600">Taste the authentic flavors of Andhra and beyond.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MENU_DATA.map((category) => (
            <div 
              key={category.id} 
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow border border-slate-100"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={category.image} 
                  alt={category.title} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-md">
                    Popular
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <span className="w-2 h-6 bg-orange-600 rounded-full inline-block"></span>
                  {category.title}
                </h3>
                <ul className="space-y-3">
                  {category.items.map((item, idx) => (
                    <li key={idx} className="flex justify-between items-center text-slate-700">
                      <span className="font-medium text-lg">{item.name}</span>
                      <div className="flex-grow mx-2 border-b border-dotted border-slate-300"></div>
                      <span className="text-slate-400 text-sm">Starting From...</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-slate-500 italic">Note: Prices and full menu available at the restaurant.</p>
        </div>
      </div>
    </div>
  );
};

export default Menu;
