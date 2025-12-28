
import React from 'react';
import { Link } from 'react-router-dom';
import { FEATURES, SAMPLE_PRICES } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-16 pb-20 md:pt-32 md:pb-40 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left space-y-8 animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight">
              Real-time Crypto <br />
              <span className="text-indigo-600">Smart Alerts</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-lg mx-auto md:mx-0">
              Your pocket-sized crypto command center. Get live prices, curated news, and customizable alerts to never miss a market move.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-1 transition-all">
                Download App
              </button>
              <Link
                to="/about"
                className="bg-slate-100 text-slate-700 px-8 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-all text-center"
              >
                Learn More
              </Link>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="absolute -z-10 bg-indigo-50 w-[120%] h-[120%] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl opacity-50"></div>
            <img 
              src="https://picsum.photos/seed/crypto/600/1200" 
              alt="App Interface Mockup" 
              className="w-full max-w-[320px] mx-auto rounded-[3rem] shadow-2xl border-8 border-slate-900 aspect-[9/19] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Live Feed Simulator Section */}
      <section className="py-12 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto gap-8 pb-4 no-scrollbar">
            {SAMPLE_PRICES.map((crypto, i) => (
              <div key={i} className="flex-shrink-0 bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4 min-w-[200px]">
                <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 font-bold">
                  {crypto.symbol[0]}
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{crypto.name}</p>
                  <p className="text-sm font-bold text-slate-900">{crypto.price}</p>
                  <p className={`text-xs font-medium ${crypto.color}`}>{crypto.change}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Crypto Alert?</h2>
          <p className="text-slate-500 mb-16 max-w-2xl mx-auto">Built by traders for traders. We prioritize speed, accuracy, and ease of use above all else.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES.map((feature, i) => (
              <div key={i} className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-indigo-200 hover:bg-white hover:shadow-xl hover:shadow-indigo-50 transition-all group">
                <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors">
                  <i className={`${feature.icon} text-indigo-600 text-2xl group-hover:text-white transition-colors`}></i>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-indigo-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Ready to trade smarter?</h2>
          <p className="text-indigo-100 text-lg">Join 100,000+ users tracking the markets with Crypto Alert. Free forever for individual traders.</p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <button className="bg-white text-indigo-600 px-8 py-4 rounded-2xl font-bold shadow-lg hover:scale-105 transition-transform flex items-center gap-2">
              <i className="fa-brands fa-apple text-xl"></i>
              App Store
            </button>
            <button className="bg-white text-indigo-600 px-8 py-4 rounded-2xl font-bold shadow-lg hover:scale-105 transition-transform flex items-center gap-2">
              <i className="fa-brands fa-google-play text-xl"></i>
              Google Play
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
