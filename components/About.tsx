
import React from 'react';
import { RESTAURANT_NAME } from '../constants';

const About: React.FC = () => {
  return (
    <div className="py-16 md:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">About Our Restaurant</h2>
        <div className="w-24 h-1 bg-orange-600 mx-auto mb-8 rounded-full" />
        <p className="text-lg md:text-xl text-slate-700 leading-relaxed max-w-2xl mx-auto">
          Welcome to <span className="text-orange-600 font-semibold">{RESTAURANT_NAME}</span>.
          We serve fresh, tasty food made with quality ingredients.
          A comfortable place for family dining in the heart of Saluru.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-12">
          <div className="p-4">
            <div className="bg-orange-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-orange-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="font-bold text-lg mb-2">Quality Food</h3>
            <p className="text-slate-600 text-sm">Prepared fresh daily with hand-picked ingredients.</p>
          </div>
          <div className="p-4">
            <div className="bg-orange-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-orange-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="font-bold text-lg mb-2">Family Friendly</h3>
            <p className="text-slate-600 text-sm">Spacious seating perfect for big family gatherings.</p>
          </div>
          <div className="p-4">
            <div className="bg-orange-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-orange-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-bold text-lg mb-2">Local Service</h3>
            <p className="text-slate-600 text-sm">Proudly serving Saluru residents and visitors since years.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
