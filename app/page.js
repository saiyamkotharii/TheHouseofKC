'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Menu, X, Mail, Phone, MapPin, Instagram, MessageCircle, Gem, Award, PenTool, ShieldCheck, ChevronDown } from 'lucide-react';

const EMAIL = 'contact@thehouseofkc.com';
const PHONE = '+919019345667';
const WHATSAPP = '919019345667';
const FORM = 'https://forms.gle/eCYtvqB3vKrYphBM7';
const INSTA = 'https://www.instagram.com/the.houseofkc/';
const INSTA_HERITAGE = 'https://www.instagram.com/heritage.thehouseofkc/';
const PAGES = ['home', 'heritage', 'contact', 'privacy', 'terms'];
const NAV = [['home', 'Home'], ['heritage', 'Heritage: Antique & Art'], ['contact', 'Contact Us']];
const ext = { target: '_blank', rel: 'noopener noreferrer' };
const whatsapp = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
const mail = (subject) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

/* Fades a section in as it scrolls into view */
function Reveal({ children, className = '' }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) { setShown(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setShown(true); observer.disconnect(); }
    }, { threshold: 0.1 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${shown ? 'shown' : ''} ${className}`}>{children}</div>;
}

function Logo() {
  return (
    <span className="flex items-center justify-center gap-3 whitespace-nowrap">
      <img src="/logo.png" alt="" className="w-10 h-10 object-contain" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
      <span className="tracking-[0.15em] font-medium">TheHouseofKC</span>
    </span>
  );
}

function NavLink({ to, page, onClick, children }) {
  return (
    <a href={`#${to}`} onClick={onClick} aria-current={page === to ? 'page' : undefined} className="py-2">
      {children}
    </a>
  );
}

function Header({ page }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="fixed top-0 w-full z-50 bg-black">
      <div className="relative flex flex-col items-center pt-4 pb-2 px-4">
        <a href="#home" onClick={close}><Logo /></a>
        <nav className="hidden md:flex gap-10 mt-1">
          {NAV.map(([to, label]) => <NavLink key={to} to={to} page={page}>{label}</NavLink>)}
        </nav>
        <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="md:hidden absolute right-4 top-6">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      {open && (
        <nav className="md:hidden flex flex-col items-center pb-4">
          {NAV.map(([to, label]) => <NavLink key={to} to={to} page={page} onClick={close}>{label}</NavLink>)}
        </nav>
      )}
    </header>
  );
}

function Footer({ page }) {
  return (
    <footer className="px-4 pt-12 pb-28 md:pb-12 text-center">
      <Logo />
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 mt-6">
        {NAV.map(([to, label]) => <NavLink key={to} to={to} page={page}>{label}</NavLink>)}
        <NavLink to="privacy" page={page}>Privacy Policy</NavLink>
        <NavLink to="terms" page={page}>Terms &amp; Conditions</NavLink>
      </div>
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 mt-4">
        <a href={INSTA} {...ext} className="inline-flex items-center gap-2"><Instagram className="w-5 h-5" />the.houseofkc</a>
        <a href={INSTA_HERITAGE} {...ext} className="inline-flex items-center gap-2"><Instagram className="w-5 h-5" />heritage.thehouseofkc</a>
      </div>
      <p className="mt-6">&copy; 2026 The House of KC Jewelry. All rights reserved.</p>
    </footer>
  );
}

/* One-tap enquiry: the visitor picks a piece, the message is written for them */
function EnquiryStarter() {
  const [choice, setChoice] = useState('');
  const what = choice && choice !== 'Something else' ? `a bespoke ${choice.toLowerCase()}` : 'a bespoke piece';
  const message = `Hello TheHouseofKC, I would like to enquire about ${what}.`;
  return (
    <section id="start" className="px-4 py-16 text-center scroll-mt-28">
      <Reveal>
        <h2>What would you like to create?</h2>
        <p>Choose one and send us your idea. We reply within 24 hours.</p>
        <div className="flex flex-wrap justify-center gap-3 mt-6 max-w-2xl mx-auto">
          {['Necklace', 'Earrings', 'Ring', 'Bangles', 'Something else'].map((item) => (
            <button key={item} className="chip" aria-pressed={choice === item} onClick={() => setChoice(item)}>{item}</button>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <a href={whatsapp(message)} {...ext} className="btn"><MessageCircle className="w-5 h-5" />WhatsApp Us</a>
          <a href={mail(message)} className="btn"><Mail className="w-5 h-5" />Email Us</a>
        </div>
      </Reveal>
    </section>
  );
}

function ContactStrip() {
  return (
    <section className="px-4 py-16 text-center">
      <Reveal>
        <h2>Have a Query?</h2>
        <p className="max-w-xl mx-auto">We are here to help bring your vision to life. Share your requirements with us, and our team will get back to you within 24 hours.</p>
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          <a href={FORM} {...ext} className="btn">Submit Your Query</a>
          <a href="#contact" className="btn">Contact Us</a>
        </div>
      </Reveal>
    </section>
  );
}

function HomePage() {
  const toStart = () => document.getElementById('start')?.scrollIntoView();
  return (
    <>
      {/* HERO: same photo as before */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-20">
        <div className="hero-image absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/image.png')" }} />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-8">
          <div className="rise max-w-xl">
            <p>Est. in the legacy of Shree Santosh Kumar Ji Choraria</p>
            <h1 className="mt-4">Timeless Heritage.<br />Tailored for You.</h1>
            <p>A tribute to a lifelong passion and artistic mastery, crafted with patience, precision, and integrity.</p>
            <p className="mt-3">Bespoke heirloom treasures, handcrafted in Bangalore, for those who build, protect, and bequeath a legacy.</p>
            <div className="flex flex-wrap gap-3 mt-8">
              <button onClick={toStart} className="btn">Create Your Piece</button>
              <a href="#heritage" className="btn">Explore Antiques &amp; Art</a>
            </div>
          </div>
        </div>
        <button onClick={toStart} aria-label="Scroll down" className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce hidden sm:block">
          <ChevronDown className="w-6 h-6" />
        </button>
      </section>

      <section className="px-4 py-12">
        <Reveal className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto text-center">
          {[
            { Icon: PenTool, title: 'Handcrafted', desc: 'Meticulously crafted by skilled artisans' },
            { Icon: Gem, title: 'Heritage', desc: 'Rooted in a legacy of artistic mastery' },
            { Icon: Award, title: 'Bespoke', desc: 'Tailored designs, exclusively for you' },
            { Icon: ShieldCheck, title: 'Quality', desc: 'Finest materials, timeless craftsmanship' },
          ].map(({ Icon, title, desc }) => (
            <div key={title} className="flex flex-col items-center">
              <Icon className="w-7 h-7 mb-3" strokeWidth={1.2} />
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* OUR PROMISE: same photo as before */}
      <section className="px-4 py-16">
        <Reveal className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto items-center text-center lg:text-left">
          <div className="group overflow-hidden">
            <img src="/polki.jpeg" alt="Craftsmanship at The House of KC" className="feather w-full max-h-[520px] object-contain transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div>
            <p>Our Promise</p>
            <h2>Legacy. Craft. Emotion.</h2>
            <p>At The House of KC, every creation is a tribute to the lifelong passion and artistic mastery of Shree Santosh Kumar Ji Choraria. What began as a deep love for gemstones and design grew into a legacy built on patience, precision, and integrity.</p>
            <p className="mt-4">Each piece reflects his belief that jewelry is not just an accessory but a personal expression of identity and emotion.</p>
          </div>
        </Reveal>
      </section>

      <section className="px-4 py-16 text-center">
        <Reveal>
          <h2>From Your Idea to an Heirloom</h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto mt-8">
            {[
              ['1. Share your vision', 'Tell us your requirements, the occasion and any design you love.'],
              ['2. We connect', 'Our team gets back to you within 24 hours.'],
              ['3. We craft', 'From the careful selection of raw stones to the final handcrafted detailing.'],
            ].map(([title, desc]) => (
              <li key={title}><h3>{title}</h3><p>{desc}</p></li>
            ))}
          </ol>
        </Reveal>
      </section>

      <EnquiryStarter />

      <section className="px-4 py-16 text-center">
        <Reveal className="max-w-2xl mx-auto">
          <blockquote>&ldquo;Jewelry is not just an accessory, it is a personal expression of identity and emotion.&rdquo;</blockquote>
          <p className="mt-4">Shree Santosh Kumar Ji Choraria</p>
        </Reveal>
      </section>

      <section className="px-4 py-16 text-center">
        <Reveal>
          <h2>Heritage: Antique &amp; Art</h2>
          <p>Figures, lamps and vessels, each with its own character.</p>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <a href="#heritage" className="btn">View the Collection</a>
            <a href={INSTA_HERITAGE} {...ext} className="btn"><Instagram className="w-5 h-5" />Follow Heritage</a>
          </div>
        </Reveal>
      </section>

      <ContactStrip />
    </>
  );
}

const PIECES = [
  {
    name: 'Seated Figure with Fan',
    text: 'A figure seated cross-legged on an openwork stool, holding a fan and a small bowl.',
    images: [['figure-front', 'Seated figure, front view'], ['figure-wood', 'Seated figure, angled view']],
  },
  {
    name: 'Bird Oil Lamp',
    text: 'A tall oil lamp with birds around the bowl and stem, finished with coiled and ribbed detail.',
    images: [['peacock-lamp', 'Bird oil lamp on a leather-bound book'], ['peacock-lamp-studio', 'Bird oil lamp, studio view'], ['lamp-top', 'Bird oil lamp seen from above']],
  },
  {
    name: 'Pair of Arched Oil Lamps',
    text: 'Two lamps with tall arched backs, each carrying a seated deity in relief.',
    images: [['lamp-pair', 'Pair of oil lamps with arched backs']],
  },
  {
    name: 'Shell Dish',
    text: 'A scalloped, shell-shaped dish with a ridged, curving crest along one side.',
    images: [['shell-footed', 'Footed shell dish, side view'], ['shell-dish', 'Shell dish seen from above']],
  },
];

function HeritagePage() {
  return (
    <div className="pt-36 text-center">
      <section className="px-4 pb-8 rise">
        <h1>Heritage: Antique &amp; Art</h1>
        <p className="max-w-xl mx-auto">Objects with a past, chosen for their form and detail. Ask us about any piece and we will reply within 24 hours.</p>
        <a href={INSTA_HERITAGE} {...ext} className="btn mt-6"><Instagram className="w-5 h-5" />Follow on Instagram</a>
      </section>

      {PIECES.map(({ name, text, images }) => (
        <article key={name} className="px-4 py-12 max-w-6xl mx-auto">
          <Reveal>
            <div className={`grid gap-1 justify-center ${images.length === 1 ? 'grid-cols-1' : images.length === 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-3'}`}>
              {images.map(([file, alt]) => (
                <img key={file} src={`/heritage/${file}.webp`} alt={alt} loading="lazy" className="w-full max-w-md mx-auto" />
              ))}
            </div>
            <h2 className="mt-4">{name}</h2>
            <p className="max-w-xl mx-auto">{text}</p>
            <div className="flex flex-wrap justify-center gap-3 mt-6">
              <a href={whatsapp(`Hello TheHouseofKC, I would like to know more about the ${name}.`)} {...ext} className="btn"><MessageCircle className="w-5 h-5" />Enquire on WhatsApp</a>
              <a href={mail(`Enquiry: ${name}`)} className="btn"><Mail className="w-5 h-5" />Enquire by Email</a>
            </div>
          </Reveal>
        </article>
      ))}

      <section className="px-4 py-16">
        <h2>Before You Buy</h2>
        <p className="max-w-xl mx-auto">Ask us for dimensions, weight, material, condition, what is known of the piece&apos;s age and origin, and unedited close-up photographs.</p>
      </section>
      <ContactStrip />
    </div>
  );
}

function ContactPage() {
  const cards = [
    { Icon: MapPin, title: 'Location', body: <p>Bangalore, Karnataka<br />India</p> },
    { Icon: Phone, title: 'Call Us', body: <p><a href={`tel:${PHONE}`}>+91 9019345667</a></p> },
    { Icon: Mail, title: 'Email Us', body: <p className="break-all"><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p> },
  ];
  return (
    <div className="min-h-screen pt-36 pb-16 px-4 text-center">
      <h1>Contact Us</h1>
      <p>Connect with The House of KC.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto mt-12">
        {cards.map(({ Icon, title, body }) => (
          <div key={title}>
            <Icon className="w-8 h-8 mx-auto mb-4" strokeWidth={1.2} />
            <h2>{title}</h2>
            {body}
          </div>
        ))}
      </div>
      <p className="mt-14 mb-6">For any queries or custom jewelry requests:</p>
      <div className="flex flex-wrap justify-center gap-3">
        <a href={FORM} {...ext} className="btn">Submit Your Query</a>
        <a href={whatsapp('Hello TheHouseofKC, I have a query.')} {...ext} className="btn"><MessageCircle className="w-5 h-5" />WhatsApp Us</a>
      </div>
    </div>
  );
}

function Legal({ title, updated, children }) {
  return (
    <div className="min-h-screen pt-36 pb-16 px-4">
      <div className="max-w-3xl mx-auto space-y-4">
        <h1>{title}</h1>
        <p>Last updated: {updated}</p>
        {children}
      </div>
    </div>
  );
}

const PrivacyPage = () => (
  <Legal title="Privacy Policy" updated="January 3, 2026">
    <h2>Introduction</h2>
    <p>The House of KC Jewelry (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.</p>
    <h2>Information We Collect</h2>
    <p>We collect information that you provide directly to us, including:</p>
    <ul className="list-disc pl-6">
      <li>Personal identification information (name, email address, phone number)</li>
      <li>Shipping and billing addresses</li>
      <li>Payment information (processed securely through third-party payment processors)</li>
      <li>Order history and preferences</li>
    </ul>
    <h2>How We Use Your Information</h2>
    <p>We use the information we collect to:</p>
    <ul className="list-disc pl-6">
      <li>Process and fulfill your orders</li>
      <li>Communicate with you about your orders and our products</li>
      <li>Improve our website and customer service</li>
      <li>Send promotional communications (with your consent)</li>
      <li>Detect and prevent fraud</li>
    </ul>
    <h2>Data Security</h2>
    <p>We implement appropriate security measures to protect your personal information. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.</p>
    <h2>Your Rights</h2>
    <p>You have the right to:</p>
    <ul className="list-disc pl-6">
      <li>Access the personal information we hold about you</li>
      <li>Request correction of inaccurate information</li>
      <li>Request deletion of your information</li>
      <li>Opt-out of marketing communications</li>
    </ul>
    <h2>Contact Us</h2>
    <p>If you have questions about this Privacy Policy, please contact us at {EMAIL}</p>
  </Legal>
);

const TermsPage = () => (
  <Legal title="Terms & Conditions" updated="December 13, 2026">
    <h2>Agreement to Terms</h2>
    <p>By accessing and using this website, you accept and agree to be bound by the terms and conditions of this agreement. If you do not agree with any part of these terms, you must not use our website.</p>
    <h2>Product Information</h2>
    <p>We strive to provide accurate product descriptions and images. However, we do not warrant that product descriptions, colors, or other content on this site are accurate, complete, reliable, or error-free.</p>
    <h2>Pricing and Payment</h2>
    <p>All prices are listed in Indian Rupees (INR) and are subject to change without notice. We reserve the right to refuse or cancel any order for any reason, including pricing errors.</p>
    <h2>Shipping and Delivery</h2>
    <p>We ship within India. Shipping times may vary based on location and product availability. We are not responsible for delays caused by shipping carriers or unforeseen circumstances.</p>
    <h2>Intellectual Property</h2>
    <p>All content on this website, including text, graphics, logos, and images, is the property of The House of KC Jewelry and protected by copyright laws. You may not reproduce, distribute, or use any content without our written permission.</p>
    <h2>Limitation of Liability</h2>
    <p>The House of KC Jewelry shall not be liable for any indirect, incidental, special, or consequential damages arising out of or in connection with your use of our website or products.</p>
    <h2>Governing Law</h2>
    <p>These terms shall be governed by and construed in accordance with the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Bangalore, Karnataka.</p>
    <h2>Contact Information</h2>
    <p>For questions about these Terms &amp; Conditions, please contact us at {EMAIL}</p>
  </Legal>
);

export default function JewelryWebsite() {
  const [page, setPage] = useState('home');

  /* Each page has its own link, e.g. thehouseofkc.com/#heritage, and Back works */
  useEffect(() => {
    const sync = () => {
      const name = window.location.hash.slice(1);
      setPage(PAGES.includes(name) ? name : 'home');
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  /* Clicked links and buttons stay gold */
  const turnGold = (e) => {
    const el = e.target.closest('a, button:not([aria-pressed])');
    if (el && !el.querySelector('img')) el.classList.add('gold');
  };

  return (
    <div className="kc min-h-screen bg-black text-white" onClick={turnGold}>
      <Header page={page} />
      <main>
        {page === 'home' && <HomePage />}
        {page === 'heritage' && <HeritagePage />}
        {page === 'contact' && <ContactPage />}
        {page === 'privacy' && <PrivacyPage />}
        {page === 'terms' && <TermsPage />}
      </main>
      <Footer page={page} />

      {/* Always-visible enquiry bar on phones */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-black grid grid-cols-3 text-center py-3">
        <a href={`tel:${PHONE}`} className="flex items-center justify-center gap-2"><Phone className="w-4 h-4" />Call</a>
        <a href={whatsapp('Hello TheHouseofKC, I have a query.')} {...ext} className="flex items-center justify-center gap-2"><MessageCircle className="w-4 h-4" />WhatsApp</a>
        <a href={FORM} {...ext} className="flex items-center justify-center gap-2"><Mail className="w-4 h-4" />Enquire</a>
      </div>
    </div>
  );
} 