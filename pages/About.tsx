
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="bg-white py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-8 border-l-4 border-indigo-600 pl-6">About Crypto Alert</h1>
        
        <div className="prose prose-lg text-slate-600 space-y-8">
          <p className="text-xl leading-relaxed">
            Crypto Alert was founded with a single mission: to provide the fastest and most reliable notification system for the volatile world of cryptocurrency.
          </p>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">What We Do</h2>
            <p>
              Our application serves as a comprehensive dashboard for modern investors. We bridge the gap between complex exchange data and simple, actionable insights. Whether you are a day trader or a long-term HODLer, our tools are designed to keep you updated.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Live Tracking:</strong> Real-time price updates for over 5,000 assets.</li>
              <li><strong>Curated News:</strong> Aggregated feeds from top-tier financial news providers.</li>
              <li><strong>Dynamic Alerts:</strong> Set price triggers based on value or percentage change.</li>
            </ul>
          </section>

          <section className="bg-indigo-50 p-8 rounded-3xl border border-indigo-100">
            <h2 className="text-2xl font-bold text-indigo-900 mb-4">Data Integrity</h2>
            <p className="text-indigo-800">
              Accuracy is our priority. All market data and news headlines are sourced via official third-party APIs from industry leaders like CoinGecko and CryptoCompare. We ensure that the information you see is consistent with global market averages.
            </p>
          </section>

          <section className="bg-slate-900 text-white p-8 rounded-3xl">
            <h2 className="text-2xl font-bold mb-4 text-red-400 flex items-center gap-3">
              <i className="fa-solid fa-triangle-exclamation"></i>
              Financial Disclaimer
            </h2>
            <p className="text-slate-300 italic">
              Crypto Alert is an information and tool-based application. We do not provide financial, investment, or legal advice. Trading cryptocurrencies involves significant risk and can result in the loss of your capital. Always perform your own research and consult with a certified financial advisor before making investment decisions.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;
