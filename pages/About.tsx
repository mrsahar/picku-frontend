
import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import { Users, Building2, Car, Smile, Target, Eye, Heart, CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero Header */}
      <section className="bg-primaryNavy text-white py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-6xl font-extrabold mb-6">Our Story</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            New in PEI, built for safety.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="w-20 h-1 bg-primaryNavy"></div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-primaryNavy">Built for Prince Edward Island</h2>
              <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                <p>
                  Picku is launching in Prince Edward Island with a simple goal: make getting around feel easy, predictable, and safe.
                </p>
                <p>
                  We’re starting with three service areas—Summerside, Charlottetown, and Montague—focused on verified drivers, live tracking, and upfront pricing.
                </p>
                <p>
                  We’re building Picku around the communities we serve, with clear pricing and reliable pickups.
                </p>
              </div>
            </div>
            <div>
              <img src="/public/assets/images/hand.png" alt="Picku app in hand" className="rounded-2xl shadow-2xl object-cover h-[500px] w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12">
          <div className="p-10 rounded-3xl bg-primaryNavy text-white space-y-6">
            <Target className="w-12 h-12 text-blue-400" />
            <h2 className="text-3xl font-extrabold">Our Mission</h2>
            <p className="text-xl text-gray-300 leading-relaxed">
              To provide safe, reliable, and affordable transportation solutions that connect people and communities. We aim to make every journey comfortable and stress-free.
            </p>
          </div>
          <div className="p-10 rounded-3xl bg-gray-100 space-y-6">
            <Eye className="w-12 h-12 text-primaryNavy" />
            <h2 className="text-3xl font-extrabold text-primaryNavy">Our Vision</h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              To become the world's most trusted transportation platform, creating cleaner, smarter, and better-connected cities.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-extrabold text-primaryNavy mb-16">Our Core Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Users, title: "Customer First", desc: "Our riders and drivers are at the heart of everything we do." },
              { icon: Target, title: "Excellence", desc: "We strive for the highest standards in safety and service." },
              { icon: Eye, title: "Innovation", desc: "Leading the industry with technology-driven solutions." },
              { icon: Heart, title: "Community", desc: "Building better connections within the cities we serve." },
            ].map((val, i) => (
              <div key={i} className="space-y-4">
                <div className="w-16 h-16 bg-primaryNavy/5 rounded-full flex items-center justify-center mx-auto text-primaryNavy">
                  <val.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-primaryNavy">{val.title}</h3>
                <p className="text-gray-600">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Picku? */}
      <section className="py-24 bg-primaryNavy text-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-extrabold mb-12">Why Picku?</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                "Verified Drivers",
                "Real-time Tracking",
                "24/7 Support",
                "Multiple Payment Options"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-xl">
                  <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-end">
            <Link to="/contact">
              <Button size="lg" className="bg-white text-primaryNavy hover:bg-gray-100 w-full sm:w-auto">
                Book a Ride
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primaryNavy w-full sm:w-auto">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
