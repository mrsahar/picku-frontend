
import React, { useState } from 'react';
import Button from '../components/Button';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { CANADIAN_CITIES, CONTACT_INFO } from '../constants';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-6">
          <h1 className="text-4xl lg:text-6xl font-extrabold text-primaryNavy">We'd Love to Hear From You</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Have questions, feedback, or need assistance? Our team is here to help you 24/7.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100">
            <h2 className="text-3xl font-bold text-primaryNavy mb-8">Send Us a Message</h2>
            {submitted ? (
              <div className="bg-green-50 text-green-700 p-8 rounded-2xl flex flex-col items-center text-center space-y-4">
                <CheckCircle2 className="w-16 h-16" />
                <p className="text-xl font-bold">Message Sent!</p>
                <p>Thank you for reaching out. Our support team will get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primaryNavy focus:border-transparent outline-none transition-all"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primaryNavy focus:border-transparent outline-none transition-all"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Your Message</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="How can we help you?"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primaryNavy focus:border-transparent outline-none transition-all resize-none"
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  ></textarea>
                </div>
                <Button fullWidth size="lg" className="gap-2">
                  <Send className="w-5 h-5" /> Send Message
                </Button>
              </form>
            )}
          </div>

          {/* Contact Details */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-primaryNavy mb-8">Get in Touch</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="bg-primaryNavy/5 p-4 rounded-2xl text-primaryNavy">
                    <Mail className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Email Support</h4>
                    <p className="text-gray-600">{CONTACT_INFO.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="bg-primaryNavy/5 p-4 rounded-2xl text-primaryNavy">
                    <Phone className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Phone Support</h4>
                    <p className="text-gray-600">{CONTACT_INFO.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="bg-primaryNavy/5 p-4 rounded-2xl text-primaryNavy">
                    <MapPin className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Headquarters (PEI)</h4>
                    <p className="text-gray-600">{CONTACT_INFO.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="bg-primaryNavy/5 p-4 rounded-2xl text-primaryNavy">
                    <Clock className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Support Hours</h4>
                    <p className="text-gray-600">24/7 – Always Available</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 bg-primaryNavy text-white rounded-3xl">
              <h3 className="text-2xl font-bold mb-4">Cities We Serve (PEI)</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-3 gap-x-4">
                {CANADIAN_CITIES.map((city, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                    {city}
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-8 border-t border-white/10">
                <p className="text-sm font-medium text-gray-300">
                  Don't see your community? More PEI locations coming soon. <br />
                  <a href="#" className="text-white underline hover:text-blue-300">Add your city</a> — contact us and we’ll reach you as soon as possible.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
