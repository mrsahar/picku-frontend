
import React from 'react';

const Terms: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-24">
      <h1 className="text-4xl font-extrabold text-primaryNavy mb-12">Terms of Service</h1>
      <div className="prose prose-blue max-w-none text-gray-600 space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-primaryNavy mb-4">1. Acceptance of Terms</h2>
          <p>By accessing or using the Picku platform, you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-primaryNavy mb-4">2. Services Description</h2>
          <p>Picku provides a ride-hailing platform that connects riders with independent transportation providers. We do not provide transportation services ourselves.</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-primaryNavy mb-4">3. User Conduct</h2>
          <p>Users are expected to maintain respectful behavior during all rides. We reserve the right to suspend or terminate accounts for any violations of safety or community standards.</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-primaryNavy mb-4">4. Payments and Refunds</h2>
          <p>Fares are calculated based on distance, time, and demand. Payment is processed through the app. Refunds are handled on a case-by-case basis through our support team.</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-primaryNavy mb-4">5. Limitation of Liability</h2>
          <p>Picku is not liable for indirect, incidental, or consequential damages arising out of your use of the service. Safety is our top priority, but users assume certain risks inherent in transportation.</p>
        </section>
      </div>
    </div>
  );
};

export default Terms;
