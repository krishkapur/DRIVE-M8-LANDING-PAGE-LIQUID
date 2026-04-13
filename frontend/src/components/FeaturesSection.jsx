import React from 'react';
import { Badge } from './ui/badge';
import * as LucideIcons from 'lucide-react';
import { features } from '../data/mock';

export const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 md:py-32 bg-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30 mb-4">
            Why Choose DriveM8
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Everything You Need for Smarter Driving
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Transform your driving experience with cutting-edge technology designed for real-world convenience.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = LucideIcons[feature.icon];
            return (
              <div
                key={index}
                className="group bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10 hover:-translate-y-1"
              >
                {/* Icon */}
                <div className="mb-6 inline-flex p-4 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  {IconComponent && (
                    <IconComponent className="w-8 h-8 text-cyan-400" />
                  )}
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-300 text-lg mb-6">
            Ready to upgrade your drive?
          </p>
          <a
            href="#products"
            className="inline-block bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold px-8 py-4 rounded-lg shadow-lg shadow-cyan-500/30 transition-all duration-300 hover:shadow-cyan-500/50 hover:scale-105"
          >
            Shop DriveM8 Now
          </a>
        </div>
      </div>
    </section>
  );
};
