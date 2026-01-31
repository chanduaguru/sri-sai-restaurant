
import React from 'react';
import { RESTAURANT_NAME } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-500 py-8 px-4 text-center border-t border-slate-900">
      <div className="max-w-4xl mx-auto">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} {RESTAURANT_NAME}. All rights reserved.
        </p>
        <p className="text-xs mt-2">
          Saluru, Andhra Pradesh. Serving quality food with love.
        </p>
        <div className="mt-4 flex justify-center space-x-4">
           {/* Placeholder for social links if needed */}
           <div className="w-8 h-8 rounded-full bg-slate-900 hover:bg-orange-900 transition-colors flex items-center justify-center">
             <span className="sr-only">FB</span>
             <span className="text-xs font-bold">f</span>
           </div>
           <div className="w-8 h-8 rounded-full bg-slate-900 hover:bg-orange-900 transition-colors flex items-center justify-center">
             <span className="sr-only">IG</span>
             <span className="text-xs font-bold">i</span>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
