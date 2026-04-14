
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import { 
  ShieldCheck, MapPin, Clock, Headset, Smartphone, 
  Car, Star, ChevronDown, ChevronUp, CheckCircle2,
  Zap, Users, ShieldAlert, Award
} from 'lucide-react';
import { APP_LINKS } from '../constants';

const Home: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="overflow-hidden">
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-10 pb-20 lg:pt-0 lg:pb-0 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 max-w-2xl">
              <div className="inline-flex items-center px-4 py-2 bg-primaryNavy/5 text-primaryNavy rounded-full text-sm font-semibold tracking-wide border border-primaryNavy/10">
                <span className="flex h-2 w-2 rounded-full bg-blue-500 mr-2 animate-pulse"></span>
                Now serving Summerside, Charlottetown, and Montague.
              </div>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-primaryNavy leading-[1.1]">
                PEI’s Smarter <br /><span className="text-blue-600">Way to Ride</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
                Safe, affordable, and reliable ride-hailing built for Prince Edward Island. Serving Summerside, Charlottetown, and Montague with upfront pricing and dependable pickups.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button size="lg" className="w-full sm:w-auto">
                    Book a Ride
                  </Button>
                </Link>
                <a href="#app">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    Download the App
                  </Button>
                </a>
              </div>
              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <img
                      key={i}
                      src={`https://i.pravatar.cc/150?u=${i + 10}`}
                      alt="User"
                      className="w-12 h-12 rounded-full border-2 border-white object-cover"
                    />
                  ))}
                </div>
                <p className="text-sm font-medium text-gray-500">
                  Trusted by riders in Prince Edward Island
                </p>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-primaryNavy/5 rounded-full blur-3xl -z-10"></div>
              <img
                src="/public/assets/images/hand.png"
                alt="Picku app in hand"
                className="rounded-3xl shadow-2xl relative z-10 object-cover w-full h-[550px]"
              />
              <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-2xl shadow-2xl z-20 border border-gray-100 animate-bounce-slow">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-50 p-3 rounded-xl">
                    <Car className="text-primaryNavy w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Driver Arriving</p>
                    <p className="text-xl font-black text-primaryNavy">3 Minutes</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Features Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-extrabold text-primaryNavy mb-6">Why PEI Riders Choose Picku</h2>
            <p className="text-lg text-gray-600">A ride-hailing service built with local focus and safety-first design.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "Verified Drivers", desc: "Rigorous background checks and vehicle inspections for your peace of mind." },
              { icon: MapPin, title: "Real-time Tracking", desc: "Track your ride live and share your arrival time with family and friends." },
              { icon: Zap, title: "Smart Routing", desc: "Our AI avoids traffic to get you to your destination faster than ever." },
              { icon: Headset, title: "24/7 Support", desc: "Our support team is ready to help you, anytime you need it." },
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-primaryNavy/20 hover:shadow-2xl transition-all duration-300">
                <div className="w-14 h-14 bg-primaryNavy/5 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-primaryNavy" />
                </div>
                <h3 className="text-xl font-bold text-primaryNavy mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Service Areas Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-extrabold text-primaryNavy">New in PEI, built for safety.</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Picku is launching in Summerside, Charlottetown, and Montague with verified drivers, live tracking, and upfront pricing.
                We automatically match you with the nearest available driver.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button size="lg" className="w-full sm:w-auto">Book a Ride</Button>
                </Link>
                <a href="#app" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="w-full">Download the App</Button>
                </a>
              </div>
            </div>
            <div className="bg-gray-50 border border-gray-100 rounded-3xl p-10">
              <h3 className="text-2xl font-bold text-primaryNavy mb-6">Service areas</h3>
              <ul className="space-y-3 text-gray-700 font-medium">
                {["Summerside", "Charlottetown", "Montague"].map((city) => (
                  <li key={city} className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                    {city}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Safety First Section */}
      <section className="py-24 bg-primaryNavy text-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-extrabold leading-tight">Safety First, Always.</h2>
              <p className="text-xl text-gray-300">Our commitment to safety is woven into every part of the Picku experience, built for the realities of driving in PEI.</p>
              <ul className="space-y-4">
                {[
                  "Winter-ready vehicles with mandatory snow tires.",
                  "Mandatory driver rest periods for alertness."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="bg-blue-500 p-1 rounded-full mt-1">
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="secondary" size="lg">Read Our Safety Guide</Button>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/10 p-8 rounded-3xl backdrop-blur-sm text-center min-h-[220px] flex flex-col justify-center">
                <ShieldAlert className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                <h4 className="font-bold text-xl mb-2">24/7 Monitoring</h4>
                <p className="text-sm text-gray-400">GPS tracking on every trip for your security.</p>
              </div>
              <div className="bg-white/10 p-8 rounded-3xl backdrop-blur-sm text-center min-h-[220px] flex flex-col justify-center">
                <Award className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                <h4 className="font-bold text-xl mb-2">Verified Drivers</h4>
                <p className="text-sm text-gray-400">Professional drivers with clean records.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. How It Works */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-extrabold text-primaryNavy mb-6">How It Works</h2>
            <p className="text-lg text-gray-600">Simple, fast, and seamless. Just the way a ride should be.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12 relative">
            {[
              { step: "1", title: "Set Your Destination", desc: "Open the app and enter where you're going in Summerside, Charlottetown, or Montague." },
              { step: "2", title: "Request Your Ride", desc: "See the upfront price and confirm. We’ll match you with the nearest available driver." },
              { step: "3", title: "Hop In & Relax", desc: "Follow your driver on the map and enjoy a comfortable journey." }
            ].map((item, i) => (
              <div key={i} className="relative text-center group">
                <div className="w-20 h-20 bg-primaryNavy text-white rounded-2xl flex items-center justify-center text-3xl font-bold mx-auto mb-8 shadow-xl group-hover:rotate-6 transition-transform">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold text-primaryNavy mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed px-6">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-primaryNavy mb-4">What Riders are Saying</h2>
            <div className="flex justify-center gap-1 text-yellow-400">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-current" />)}
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Sarah J.", city: "Charlottetown", comment: "Clean app experience and very clear pricing. Booking a ride feels simple and safe." },
              { name: "Marc D.", city: "Summerside", comment: "Upfront pricing is a big deal for me. I like knowing the price before I confirm." },
              { name: "Elena R.", city: "Montague", comment: "Reliable pickups and helpful support. Looking forward to seeing Picku grow here." }
            ].map((review, i) => (
              <div key={i} className="p-10 rounded-3xl bg-gray-50 border border-gray-100 relative">
                <p className="text-gray-600 italic text-lg mb-8 leading-relaxed">"{review.comment}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primaryNavy/10 rounded-full flex items-center justify-center font-bold text-primaryNavy">
                    {review.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-primaryNavy">{review.name}</p>
                    <p className="text-sm text-gray-500">{review.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-4xl font-extrabold text-primaryNavy mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "How do I pay for my ride?", a: "Picku supports multiple payment options including Credit/Debit cards, Apple Pay, and Google Pay. You can securely add your payment method in the app settings." },
              { q: "Can I schedule a ride in advance?", a: "Yes! You can schedule a ride up to 30 days in advance. Perfect for airport trips and early morning appointments." },
              { q: "Are Picku drivers insured?", a: "Absolutely. Every ride on the Picku platform is covered by comprehensive commercial insurance in accordance with applicable regulations." },
              { q: "What should I do if I forget an item?", a: "You can contact your driver directly through the app up to 24 hours after your trip. After that, our support team can assist you." }
            ].map((faq, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <button 
                  onClick={() => toggleFaq(i)}
                  className="w-full p-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <span className="font-bold text-primaryNavy text-lg">{faq.q}</span>
                  {openFaq === i ? <ChevronUp /> : <ChevronDown />}
                </button>
                {openFaq === i && (
                  <div className="p-6 pt-0 text-gray-600 border-t border-gray-50">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Mobile App Section */}
      <section id="app" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-primaryNavy rounded-[3rem] overflow-hidden relative p-12 lg:p-24 shadow-2xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="text-white space-y-10 relative z-10">
                <h2 className="text-5xl lg:text-6xl font-extrabold leading-tight">Get the Picku App</h2>
                <p className="text-xl text-gray-300">
                  Join the smarter way to ride or drive in PEI. Choose the app that's right for you and get started today.
                </p>
                
                <div className="grid sm:grid-cols-2 gap-8 pt-4">
                  <div className="space-y-4">
                    <p className="font-bold text-blue-400 uppercase tracking-widest text-sm">Ride with Picku</p>
                    <div className="flex flex-col gap-3">
                      <a href={APP_LINKS.rider.apple} target="_blank" rel="noopener noreferrer" className="hover:scale-105 transition-transform flex items-center">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="Rider App Store" className="h-12" />
                      </a>
                      <a href={APP_LINKS.rider.google} target="_blank" rel="noopener noreferrer" className="hover:scale-105 transition-transform flex items-center">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Rider Google Play" className="h-12" />
                      </a>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <p className="font-bold text-blue-400 uppercase tracking-widest text-sm">Drive with Picku</p>
                    <div className="flex flex-col gap-3">
                      <a href={APP_LINKS.driver.apple} target="_blank" rel="noopener noreferrer" className="hover:scale-105 transition-transform flex items-center">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="Driver App Store" className="h-12" />
                      </a>
                      <a href={APP_LINKS.driver.google} target="_blank" rel="noopener noreferrer" className="hover:scale-105 transition-transform flex items-center">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Driver Google Play" className="h-12" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block relative">
                <div className="relative w-[320px] h-[640px] bg-gray-900 rounded-[3.5rem] border-[10px] border-gray-800 shadow-2xl overflow-hidden mx-auto">
                    <img src="/public/assets/images/mobile.png" alt="Picku app preview" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. CTA Section */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="space-y-8 bg-primaryNavy/5 p-16 rounded-[3rem] border border-primaryNavy/10">
            <h2 className="text-4xl lg:text-5xl font-extrabold text-primaryNavy">Ready to experience better rides in PEI?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Don't just travel. Move better with Picku. Now serving Summerside, Charlottetown, and Montague.
            </p>
            <div className="pt-4">
              <Link to="/contact">
                <Button size="lg" className="px-16 py-6 text-xl">
                  Start Riding with Picku
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
