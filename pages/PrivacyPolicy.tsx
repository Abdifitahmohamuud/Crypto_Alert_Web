
import React from 'react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="bg-slate-50 py-20 px-4">
      <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-200">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Privacy Policy</h1>
        <p className="text-slate-500 mb-10 italic">Last Updated: October 2023</p>

        <div className="space-y-8 text-slate-700 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4">1. Introduction</h2>
            <p>
              Welcome to <strong>Crypto Alert</strong>. We value your privacy and are committed to protecting any information that may be processed through our mobile application. This Privacy Policy outlines how we handle data and your rights as a user.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4">2. Data Collection</h2>
            <p className="mb-4">
              Our application is designed to function with minimal data collection. We do not require you to create an account, log in, or provide personal identity information (such as name, address, or phone number) to access basic features.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>No Personal Identification:</strong> We do not collect or store sensitive personal data.</li>
              <li><strong>Local Storage:</strong> Your custom alert settings and watchlist preferences are stored locally on your device unless you explicitly choose a cloud sync feature (if provided in future versions).</li>
              <li><strong>Device Information:</strong> We may collect non-identifiable technical data (e.g., device model, OS version) to help troubleshoot app performance issues.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4">3. Third-Party Services</h2>
            <p>
              To provide real-time functionality, Crypto Alert utilizes several third-party services:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li><strong>Market Data APIs:</strong> We fetch prices and news from external providers. These providers only receive the specific query (e.g., "request price for BTC") and do not receive any user data.</li>
              <li><strong>Google Services:</strong> We may use Google Firebase or Google Analytics for Firebase to monitor app stability and crashes. This data is aggregated and anonymized.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4">4. Data Usage & Sharing</h2>
            <p>
              We believe your data belongs to you.
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>We <strong>do not sell</strong> your data to third parties.</li>
              <li>We <strong>do not share</strong> your data for advertising purposes.</li>
              <li>Data is used solely to provide the core functionalities of the app, such as calculating price changes and delivering alerts.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4">5. Security Measures</h2>
            <p>
              We implement industry-standard security measures to protect the integrity of the application. However, as the app mostly stores data locally, the security of your device remains the primary safeguard for your preferences and alerts.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4">6. Children's Privacy</h2>
            <p>
              The application is not directed toward children under the age of 13. We do not knowingly collect information from children. If you believe we have inadvertently collected such data, please contact us immediately.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4">7. Changes to This Policy</h2>
            <p>
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.
            </p>
          </section>

          <section className="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h2 className="text-xl font-bold text-slate-900 mb-4">8. Contact Us</h2>
            <p>
              If you have any questions or concerns about this Privacy Policy, please reach out to us at:
            </p>
            <p className="mt-2 font-bold text-indigo-600">support@cryptoalert.app</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
