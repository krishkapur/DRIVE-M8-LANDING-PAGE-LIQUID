import React from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Check, ExternalLink, Star } from 'lucide-react';
import { products } from '../data/mock';

export const ProductsSection = () => {
  return (
    <section id="products" className="py-20 md:py-32 bg-gradient-to-b from-slate-950 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30 mb-4">
            Our Products
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Choose Your Perfect Upgrade
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Premium quality, affordable prices. All units come with our 100-day guarantee.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 hover:-translate-y-2"
            >
              {/* Discount Badge */}
              <div className="absolute top-4 right-4 z-10">
                <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold px-3 py-1 shadow-lg">
                  SAVE {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                </Badge>
              </div>

              {/* Product Image */}
              <div className="relative h-64 md:h-80 overflow-hidden bg-slate-800">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
              </div>

              {/* Product Details */}
              <div className="p-8">
                <div className="mb-4">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                    {product.name}
                  </h3>
                  <p className="text-cyan-400 font-medium">{product.subtitle}</p>
                </div>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  {product.description}
                </p>

                {/* Features List */}
                <ul className="space-y-3 mb-8">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-300">
                      <div className="flex-shrink-0 w-5 h-5 bg-cyan-500/20 rounded-full flex items-center justify-center">
                        <Check size={14} className="text-cyan-400" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Pricing */}
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-4xl font-bold text-white">
                    ${product.price}
                  </span>
                  <span className="text-xl text-gray-500 line-through">
                    ${product.originalPrice}
                  </span>
                  <span className="text-sm text-gray-400">{product.currency}</span>
                </div>

                {/* CTA Button */}
                <a
                  href={product.shopifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button
                    size="lg"
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold text-lg shadow-lg shadow-cyan-500/30 transition-all duration-300 hover:shadow-cyan-500/50 group"
                  >
                    Buy Now - Limited Stock
                    <ExternalLink className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={20} />
                  </Button>
                </a>

                {/* Trust Badge */}
                <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-400">
                  <Star size={16} className="text-yellow-500 fill-yellow-500" />
                  <span>100-Day Money Back Guarantee</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
