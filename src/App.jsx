import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Menu, Quote } from 'lucide-react';

// --- REUSABLE COMPONENTS ---

// Highlighting text component (Mint, Pink, Yellow backgrounds)
const Highlight = ({ children, color = "mint", type = "bg" }) => {
  const colorMap = {
    mint: "bg-mint",
    pink: "bg-pinkish",
    yellow: "bg-highlightYellow"
  };

  if (type === "underline") {
    return (
      <span className="relative inline-block">
        <span className="relative z-10">{children}</span>
        <motion.span 
          initial={{ width: 0 }} whileInView={{ width: '100%' }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
          className={`absolute bottom-2 left-0 h-3 ${colorMap[color]} -z-10 rounded-full`}
        ></motion.span>
      </span>
    );
  }

  return (
    <span className="relative inline-block px-2">
      <span className="relative z-10">{children}</span>
      <motion.span 
        initial={{ scale: 0.8, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.4 }}
        className={`absolute inset-0 ${colorMap[color]} rounded-full -z-10`}
      ></motion.span>
    </span>
  );
};

const FadeIn = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

// --- MAIN SECTIONS ---

const Navbar = () => (
  <nav className="flex justify-between items-center py-6 px-8 md:px-16 max-w-7xl mx-auto">
    <div className="text-2xl font-semibold tracking-tight">Elementum</div>
    <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-600">
      <a href="#" className="hover:text-black transition">Home</a>
      <a href="#" className="hover:text-black transition">Studio</a>
      <a href="#" className="hover:text-black transition">Services</a>
      <a href="#" className="hover:text-black transition">Contact</a>
      <a href="#" className="hover:text-black transition">FAQs</a>
    </div>
    <Menu className="w-6 h-6 cursor-pointer md:hidden" />
    <div className="hidden md:block w-8 border-b-2 border-black cursor-pointer"></div>
  </nav>
);

const Hero = () => (
  <section className="relative max-w-5xl mx-auto px-6 pt-20 pb-32 text-center">
    <motion.h1 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
      className="text-5xl md:text-7xl font-medium leading-[1.1] tracking-tight mb-6"
    >
      The <Highlight type="underline" color="yellow">thinkers</Highlight> and <br />
      doers were <Highlight color="pink">changing</Highlight> <br />
      the <Highlight color="mint">status</Highlight> Quo with
    </motion.h1>
    <motion.p 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
      className="max-w-2xl mx-auto text-gray-500 mb-16"
    >
      We are a team of strategists, designers communicators, researchers. Together, we believe that progress only happens when you refuse to play things safe.
    </motion.p>
    
    {/* Floating Avatars (Positioned absolutely for desktop, hidden on mobile for simplicity) */}
    <div className="hidden md:block absolute inset-0 pointer-events-none">
      {/* Add your cropped face images here in place of pravatar */}
      <img src="https://i.pravatar.cc/150?img=11" className="absolute top-20 left-20 w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg" alt="Avatar" />
      <img src="https://i.pravatar.cc/150?img=12" className="absolute top-40 right-32 w-28 h-28 rounded-full object-cover border-4 border-white shadow-lg" alt="Avatar" />
      <img src="https://i.pravatar.cc/150?img=33" className="absolute bottom-10 left-40 w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg" alt="Avatar" />
      <img src="https://i.pravatar.cc/150?img=14" className="absolute bottom-0 right-48 w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg" alt="Avatar" />
    </div>
  </section>
);

const Features = () => (
  <section className="max-w-6xl mx-auto px-6 py-20 space-y-32">
    {/* Feature 1 */}
    <div className="flex flex-col md:flex-row items-center gap-16">
      <FadeIn className="flex-1 space-y-6">
        <h2 className="text-4xl md:text-5xl font-medium leading-tight">
          <Highlight type="underline" color="yellow">Tomorrow</Highlight> should <br />
          be better than <Highlight color="mint">today</Highlight>
        </h2>
        <p className="text-gray-500 max-w-md">
          We are a team of strategists, designers communicators, researchers. Together, we believe that progress only happens when you refuse to play things safe.
        </p>
        <button className="flex items-center gap-4 text-sm font-semibold hover:gap-6 transition-all">
          Read more <ArrowRight className="w-4 h-4" />
        </button>
      </FadeIn>
      <FadeIn className="flex-1 relative" delay={0.2}>
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-coral transform rotate-12 -z-10"></div>
        <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800" alt="Meeting" className="w-full h-[400px] object-cover rounded-full" />
      </FadeIn>
    </div>

    {/* Feature 2 */}
    <div className="flex flex-col md:flex-row-reverse items-center gap-16">
      <FadeIn className="flex-1 space-y-6">
        <h2 className="text-4xl md:text-5xl font-medium leading-tight">
          <Highlight color="mint">See</Highlight> how we can <br />
          help you <Highlight type="underline" color="yellow">progress</Highlight>
        </h2>
        <p className="text-gray-500 max-w-md">
          We add a layer of fearless insights and action that allows change makers to accelerate their progress in areas such as brand, design digital, comms and social research.
        </p>
        <button className="flex items-center gap-4 text-sm font-semibold hover:gap-6 transition-all">
          Read more <ArrowRight className="w-4 h-4" />
        </button>
      </FadeIn>
      <FadeIn className="flex-1 relative" delay={0.2}>
        <div className="absolute -bottom-10 left-10 w-0 h-0 border-l-[60px] border-l-transparent border-r-[60px] border-r-transparent border-b-[100px] border-b-coral -z-10"></div>
        <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" alt="Progress" className="w-full h-[400px] object-cover rounded-full" />
      </FadeIn>
    </div>
  </section>
);

const Services = () => {
  const services = [
    { title: "Collaborative & partnership", desc: "Office of multiple interest content" },
    { title: "We talk about our weight", desc: "The hanger US Air force digital experimental" },
    { title: "Piloting digital confidence", desc: "Delta faucet content, social, digital" }
  ];

  return (
    <section className="max-w-5xl mx-auto px-6 py-32">
      <FadeIn>
        <h2 className="text-5xl md:text-6xl font-medium mb-16">
          What we <Highlight color="mint">can</Highlight> <br />
          <Highlight type="underline" color="yellow">offer</Highlight> you!
        </h2>
      </FadeIn>
      <div className="space-y-0">
        {services.map((srv, idx) => (
          <FadeIn key={idx} delay={idx * 0.1} className="flex flex-col md:flex-row items-start md:items-center justify-between py-8 border-b border-gray-200 group hover:bg-gray-50 transition cursor-pointer px-4">
            <p className="text-gray-500 w-full md:w-1/4 mb-4 md:mb-0 text-sm">{srv.desc}</p>
            <h3 className="text-2xl md:text-4xl font-medium w-full md:w-2/4 group-hover:pl-4 transition-all duration-300">{srv.title}</h3>
            <ArrowRight className="w-6 h-6 text-gray-400 group-hover:text-black transform group-hover:translate-x-2 transition-all" />
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

const Testimonials = () => (
  <section className="max-w-6xl mx-auto px-6 py-20 text-center relative">
    <FadeIn>
      <h2 className="text-4xl md:text-5xl font-medium mb-16">
        <Highlight color="mint">What</Highlight> our customer <br />
        says <Highlight type="underline" color="yellow">About Us</Highlight>
      </h2>
    </FadeIn>
    <FadeIn delay={0.2} className="max-w-2xl mx-auto bg-mint rounded-3xl p-10 md:p-16 relative">
      <Quote className="absolute top-8 left-8 text-white w-12 h-12 opacity-50" />
      <p className="text-lg md:text-xl text-gray-700 relative z-10">
        "Elementum delivered the site within the timeline as they requested. In the end, the client found a 50% increase in traffic within days since its launch. They also had an impressive ability to use technologies that the company hasn't used, which have also proved to be easy to use and reliable."
      </p>
      <Quote className="absolute bottom-8 right-8 text-white w-12 h-12 opacity-50 rotate-180" />
    </FadeIn>
  </section>
);

const Footer = () => (
  <footer className="bg-[#dcfce7] pt-24 pb-12 mt-20 relative overflow-hidden">
    <div className="absolute right-0 top-1/4 w-32 h-64 bg-purple rounded-l-full"></div>
    
    <div className="max-w-6xl mx-auto px-6 text-center">
      <FadeIn>
        <h2 className="text-5xl md:text-7xl font-medium mb-4">
          Subscribe to <br /> our newsletter
        </h2>
        <p className="text-gray-600 mb-8">To make your stay special and even more memorable</p>
        <button className="bg-black text-white px-8 py-3 rounded-full hover:scale-105 transition-transform">
          Subscribe Now
        </button>
      </FadeIn>

      <div className="mt-32 pt-12 border-t border-gray-300 grid grid-cols-2 md:grid-cols-4 gap-8 text-left text-sm">
        <div>
          <h4 className="font-semibold text-lg mb-6">Company</h4>
          <ul className="space-y-4 text-gray-600">
            <li><a href="#" className="hover:text-black">Home</a></li>
            <li><a href="#" className="hover:text-black">Studio</a></li>
            <li><a href="#" className="hover:text-black">Service</a></li>
            <li><a href="#" className="hover:text-black">Blog</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-lg mb-6">Terms & Policies</h4>
          <ul className="space-y-4 text-gray-600">
            <li><a href="#" className="hover:text-black">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-black">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-black">Explore</a></li>
            <li><a href="#" className="hover:text-black">Accessibility</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-lg mb-6">Follow Us</h4>
          <ul className="space-y-4 text-gray-600">
            <li><a href="#" className="hover:text-black">Instagram</a></li>
            <li><a href="#" className="hover:text-black">LinkedIn</a></li>
            <li><a href="#" className="hover:text-black">Youtube</a></li>
            <li><a href="#" className="hover:text-black">Twitter</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-lg mb-6">Contact</h4>
          <ul className="space-y-4 text-gray-600">
            <li>149Bw Fluton ste, STE<br/>2D Chicgo, IL 63867.</li>
            <li>(123) 456789000</li>
            <li>info@elementum.com</li>
          </ul>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="font-sans text-gray-900">
      <Navbar />
      <Hero />
      <Features />
      <Services />
      <Testimonials />
      <Footer />
    </div>
  );
}
