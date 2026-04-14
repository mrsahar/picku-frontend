
import React from 'react';

const Privacy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-24">
      <h1 className="text-4xl font-extrabold text-primaryNavy mb-12">Privacy Policy</h1>
      <div className="prose prose-blue max-w-none text-gray-600 space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-primaryNavy mb-4">1. Data Collection</h2>
          <p>We collect information you provide directly to us, such as your name, email, phone number, and payment information. We also collect location data to provide our core ride-hailing services.</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-primaryNavy mb-4">2. Use of Information</h2>
          <p>Your data is used to facilitate rides, improve our platform, ensure safety, and communicate with you about your trips and promotions.</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-primaryNavy mb-4">3. Data Sharing</h2>
          <p>We share necessary information with drivers (like your pickup location) and third-party service providers who assist our operations. We never sell your personal data to advertisers.</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-primaryNavy mb-4">4. Security</h2>
          <p>We implement industry-standard security measures to protect your data. However, no method of transmission over the internet is 100% secure.</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-primaryNavy mb-4">5. Your Rights</h2>
          <p>You have the right to access, correct, or delete your personal information through the app settings or by contacting our support team.</p>
        </section>
      </div>
    </div>
  );
};

export default Privacy;
