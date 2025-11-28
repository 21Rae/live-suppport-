import React, { useState } from 'react';
import { ShoppingBag, Star, Search } from 'lucide-react';
import { PRODUCTS } from '../services/mockData';

const ProductsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Audio', 'Wearables', 'Furniture', 'Accessories', 'Electronics', 'Home'];

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="pt-32 pb-20 min-h-screen bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Explore Catalog</h2>
            <p className="text-slate-400">Curated technology for the modern workspace.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 
                  ${activeCategory === cat 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25' 
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white border border-slate-700'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="h-48 overflow-hidden relative">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60"></div>
                <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-sm p-1.5 rounded-full">
                    <ShoppingBag className="w-4 h-4 text-white" />
                </div>
              </div>
              <div className="p-5">
                <div className="text-xs font-semibold text-blue-400 mb-1 uppercase tracking-wider">{product.category}</div>
                <h3 className="text-lg font-bold text-white mb-2">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300 font-medium">${product.price}</span>
                  <div className="flex items-center text-amber-400 text-xs">
                      <Star className="w-3 h-3 fill-current" />
                      <span className="ml-1 text-slate-500">4.9</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
            <div className="text-center py-20 text-slate-500">
              <ShoppingBag className="w-12 h-12 mx-auto mb-4 opacity-20" />
              <p>No products found in this category.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;