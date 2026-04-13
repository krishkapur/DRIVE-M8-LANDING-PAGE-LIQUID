import React from 'react';
import * as LucideIcons from 'lucide-react';
import { trustBadges } from '../data/mock';

export const TrustSection = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-slate-900 to-slate-800 border-y border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustBadges.map((badge, index) => {
            const IconComponent = LucideIcons[badge.icon];
            return (
              <div key={index} className="flex items-start gap-4 group">
                <div className="flex-shrink-0 p-3 bg-cyan-500/10 rounded-lg group-hover:bg-cyan-500/20 transition-colors">
                  {IconComponent && (
                    <IconComponent className="w-6 h-6 text-cyan-400" />
                  )}
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">{badge.title}</h3>
                  <p className="text-sm text-gray-400">{badge.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
