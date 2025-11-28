import React, { useState } from 'react';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import SupportPage from './pages/SupportPage';

type Page = 'home' | 'products' | 'support';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = (page: Page) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500/30">
      
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div 
              className="flex items-center gap-2 cursor-pointer" 
              onClick={() => navigate('home')}
            >
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white">A</div>
              <span className="font-bold text-xl tracking-tight">Aura<span className="text-blue-500">Store</span></span>
            </div>
            
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <button 
                  onClick={() => navigate('home')} 
                  className={`${currentPage === 'home' ? 'text-white' : 'text-slate-400 hover:text-blue-400'} transition-colors px-3 py-2 rounded-md text-sm font-medium`}
                >
                  Home
                </button>
                <button 
                  onClick={() => navigate('products')} 
                  className={`${currentPage === 'products' ? 'text-white' : 'text-slate-400 hover:text-blue-400'} transition-colors px-3 py-2 rounded-md text-sm font-medium`}
                >
                  Products
                </button>
                <button 
                  onClick={() => navigate('support')} 
                  className={`${currentPage === 'support' ? 'text-blue-400' : 'text-slate-400 hover:text-blue-300'} px-3 py-2 rounded-md text-sm font-medium`}
                >
                  Live Support
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button disabled className="p-2 text-slate-600 cursor-not-allowed" title="Search unavailable">
                <Search className="w-5 h-5" />
              </button>
              <button 
                className="p-2 text-slate-400 hover:text-white transition-colors relative"
                onClick={() => navigate('products')}
              >
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full"></span>
              </button>
              <button 
                className="md:hidden p-2 text-slate-400 hover:text-white"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <button onClick={() => navigate('home')} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800">Home</button>
              <button onClick={() => navigate('products')} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800">Products</button>
              <button onClick={() => navigate('support')} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-blue-400 hover:text-blue-300 hover:bg-slate-800">Live Support</button>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main>
        {currentPage === 'home' && <HomePage onNavigate={navigate} />}
        {currentPage === 'products' && <ProductsPage />}
        {currentPage === 'support' && <SupportPage />}
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <h3 className="text-white font-bold mb-4">Shop</h3>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><button onClick={() => navigate('products')} className="hover:text-blue-400 text-left transition-colors">All Products</button></li>
                <li><button onClick={() => navigate('products')} className="hover:text-blue-400 text-left transition-colors">Featured</button></li>
                <li><button onClick={() => navigate('products')} className="hover:text-blue-400 text-left transition-colors">New Arrivals</button></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Support</h3>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><button onClick={() => navigate('support')} className="hover:text-blue-400 text-left transition-colors">Track Order</button></li>
                <li><button onClick={() => navigate('support')} className="hover:text-blue-400 text-left transition-colors">Returns</button></li>
                <li><button onClick={() => navigate('support')} className="hover:text-blue-400 text-left transition-colors">FAQ</button></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Company</h3>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><span className="text-slate-600 cursor-not-allowed">About Us</span></li>
                <li><span className="text-slate-600 cursor-not-allowed">Careers</span></li>
                <li><span className="text-slate-600 cursor-not-allowed">Press</span></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Connect</h3>
              <p className="text-slate-400 text-sm mb-4">Subscribe to our newsletter for the latest drops.</p>
              <div className="flex">
                <input disabled type="email" placeholder="Email address" className="bg-slate-900 border-none rounded-l-lg px-4 py-2 text-sm w-full cursor-not-allowed opacity-50" />
                <button disabled className="bg-slate-800 text-slate-500 px-4 py-2 rounded-r-lg text-sm cursor-not-allowed border border-slate-800">Join</button>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-600 text-sm">© 2024 Aura Store. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;