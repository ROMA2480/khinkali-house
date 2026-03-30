/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Utensils, 
  Calendar, 
  Phone, 
  ShoppingBag, 
  ChevronRight, 
  Star, 
  MapPin, 
  Clock, 
  Instagram, 
  Facebook, 
  Twitter,
  X,
  Plus,
  Minus,
  Globe,
  CheckCircle2
} from 'lucide-react';
import { Language, MenuItem } from './types';
import { MENU_ITEMS, TRANSLATIONS } from './constants';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [cart, setCart] = useState<{ item: MenuItem; quantity: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [reservationSuccess, setReservationSuccess] = useState(false);

  const t = TRANSLATIONS[lang];

  const filteredMenu = useMemo(() => {
    if (activeCategory === 'all') return MENU_ITEMS;
    return MENU_ITEMS.filter(item => item.category === activeCategory);
  }, [activeCategory]);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.item.id === item.id);
      if (existing) {
        return prev.map(i => i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(i => {
      if (i.item.id === id) {
        const newQty = Math.max(1, i.quantity + delta);
        return { ...i, quantity: newQty };
      }
      return i;
    }));
  };

  const cartTotal = cart.reduce((sum, i) => sum + i.item.price * i.quantity, 0);

  const handleReservation = (e: React.FormEvent) => {
    e.preventDefault();
    setReservationSuccess(true);
    setTimeout(() => {
      setReservationSuccess(false);
      setIsReservationOpen(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-secondary/20">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-display text-xl">KH</div>
            <span className="text-2xl font-display font-bold tracking-tighter text-primary">Khinkali House</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 font-medium">
            <a href="#menu" className="hover:text-primary transition-colors">{t.menuBtn}</a>
            <a href="#story" className="hover:text-primary transition-colors">{t.ourStory}</a>
            <a href="#atmosphere" className="hover:text-primary transition-colors">{t.atmosphere}</a>
            <a href="#location" className="hover:text-primary transition-colors">{t.locationTitle}</a>
          </nav>

          <div className="flex items-center gap-4">
            <div className="relative group">
              <button className="flex items-center gap-1 p-2 hover:bg-secondary/20 rounded-lg transition-colors">
                <Globe size={20} />
                <span className="uppercase text-sm font-bold">{lang}</span>
              </button>
              <div className="absolute right-0 top-full mt-2 bg-white shadow-xl rounded-xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all border border-secondary/20">
                {(['en', 'ka', 'ru'] as Language[]).map(l => (
                  <button 
                    key={l} 
                    onClick={() => setLang(l)}
                    className={`block w-full px-6 py-3 text-left hover:bg-primary hover:text-white transition-colors ${lang === l ? 'bg-secondary/20' : ''}`}
                  >
                    {l === 'en' ? 'English' : l === 'ka' ? 'ქართული' : 'Русский'}
                  </button>
                ))}
              </div>
            </div>
            
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 hover:bg-secondary/20 rounded-lg transition-colors"
            >
              <ShoppingBag size={24} />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/georgian-food/1920/1080" 
            alt="Hero" 
            className="w-full h-full object-cover scale-110"
            style={{ filter: 'brightness(0.6)' }}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60" />
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-8xl font-display font-bold mb-6 leading-tight"
          >
            {t.heroTitle}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-2xl mb-10 text-accent/90 font-light max-w-2xl mx-auto"
          >
            {t.heroSubtitle}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button onClick={() => setIsReservationOpen(true)} className="btn-primary w-full sm:w-auto">
              {t.reserveBtn}
            </button>
            <a href="#menu" className="btn-secondary w-full sm:w-auto flex items-center justify-center gap-2">
              {t.menuBtn} <ChevronRight size={20} />
            </a>
          </motion.div>
        </div>

        {/* Steam Animation */}
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-40 h-40">
           <div className="steam" style={{ animationDelay: '0s' }} />
           <div className="steam" style={{ animationDelay: '1s' }} />
           <div className="steam" style={{ animationDelay: '2s' }} />
        </div>
      </section>

      {/* Quick Action Bar */}
      <div className="sticky top-20 z-40 bg-primary text-white py-3 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-around md:justify-center md:gap-16">
          <button onClick={() => setIsReservationOpen(true)} className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider hover:opacity-80">
            <Calendar size={18} /> <span className="hidden sm:inline">{t.reserveBtn}</span>
          </button>
          <div className="w-px h-6 bg-white/20 hidden md:block" />
          <a href="#menu" className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider hover:opacity-80">
            <ShoppingBag size={18} /> <span className="hidden sm:inline">{t.orderBtn}</span>
          </a>
          <div className="w-px h-6 bg-white/20 hidden md:block" />
          <a href="tel:+995555123456" className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider hover:opacity-80">
            <Phone size={18} /> <span className="hidden sm:inline">{t.callBtn}</span>
          </a>
        </div>
      </div>

      {/* Menu Section */}
      <section id="menu" className="py-24 bg-accent khinkali-pattern">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">{t.menuBtn}</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          </div>

          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {['all', 'khinkali', 'khachapuri', 'meat', 'vegetarian', 'drinks'].map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full font-bold transition-all ${
                  activeCategory === cat 
                    ? 'bg-primary text-white shadow-lg' 
                    : 'bg-white text-dark hover:bg-secondary/20'
                }`}
              >
                {t.categories[cat]}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredMenu.map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="glass-card rounded-3xl overflow-hidden group"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name[lang]} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    {item.popular && (
                      <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                        <Star size={12} fill="currentColor" /> POPULAR
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-2xl font-bold">{item.name[lang]}</h3>
                      <span className="text-xl font-display font-bold text-primary">${item.price.toFixed(2)}</span>
                    </div>
                    <p className="text-dark/60 text-sm mb-6 line-clamp-2">{item.description[lang]}</p>
                    <button 
                      onClick={() => addToCart(item)}
                      className="w-full py-3 bg-secondary/20 hover:bg-primary hover:text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                    >
                      <Plus size={18} /> {t.orderBtn}
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Signature Khinkali Section */}
      <section className="py-24 bg-dark text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-8">{t.howToEat}</h2>
            <div className="space-y-8">
              {[
                { step: '01', text: 'Pick it up by the "kudi" (the dough handle) with your hands.' },
                { step: '02', text: 'Take a small bite from the side and sip the delicious broth inside.' },
                { step: '03', text: 'Eat the rest, but leave the handle on your plate to show how many you conquered!' }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <span className="text-4xl font-display font-bold text-secondary opacity-50">{item.step}</span>
                  <p className="text-lg text-accent/80 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
            <button className="mt-12 btn-secondary">{t.reserveBtn}</button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl" />
            <img 
              src="https://picsum.photos/seed/khinkali-detail/800/800" 
              alt="Khinkali Detail" 
              className="relative z-10 w-full aspect-square object-cover rounded-full border-8 border-white/10 shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Atmosphere Gallery */}
      <section id="atmosphere" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">{t.atmosphere}</h2>
            <p className="text-dark/60 max-w-2xl mx-auto">Step into a world of warm wood, soft lighting, and the irresistible aroma of Georgian spices.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <motion.div 
                key={i}
                whileHover={{ scale: 0.98 }}
                className={`relative overflow-hidden rounded-2xl ${i % 3 === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
              >
                <img 
                  src={`https://picsum.photos/seed/interior${i}/800/600`} 
                  alt={`Interior ${i}`} 
                  className="w-full h-full object-cover aspect-square"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-secondary/10">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">{t.testimonials}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Sophie Miller', text: 'The best khinkali I have ever had outside of Georgia. The broth was perfectly spiced!', rating: 5 },
              { name: 'Luka Beridze', text: 'Feels like home. The Adjaruli khachapuri is exactly how my grandmother used to make it.', rating: 5 },
              { name: 'David Chen', text: 'Amazing atmosphere and even better food. A must-visit for anyone in the city.', rating: 5 }
            ].map((rev, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-secondary/20">
                <div className="flex gap-1 text-primary mb-4">
                  {[...Array(rev.rating)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <p className="italic text-dark/80 mb-6">"{rev.text}"</p>
                <p className="font-bold">— {rev.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reservation Section */}
      <section id="reservation" className="py-24 khinkali-pattern">
        <div className="max-w-3xl mx-auto px-4">
          <div className="glass-card p-8 md:p-12 rounded-[3rem]">
            <h2 className="text-4xl font-bold text-center mb-8">{t.reservationTitle}</h2>
            <form onSubmit={handleReservation} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold mb-2 uppercase tracking-wider">Name</label>
                  <input required type="text" className="w-full bg-accent/50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2 uppercase tracking-wider">Phone</label>
                  <input required type="tel" className="w-full bg-accent/50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary outline-none" />
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-bold mb-2 uppercase tracking-wider">Date</label>
                  <input required type="date" className="w-full bg-accent/50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2 uppercase tracking-wider">Time</label>
                  <input required type="time" className="w-full bg-accent/50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2 uppercase tracking-wider">Guests</label>
                  <select className="w-full bg-accent/50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary outline-none">
                    {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n} Guests</option>)}
                  </select>
                </div>
              </div>
              <button type="submit" className="w-full btn-primary">
                {reservationSuccess ? 'Confirmed!' : t.reserveBtn}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section id="location" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl font-bold mb-8">{t.locationTitle}</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <MapPin className="text-primary shrink-0" />
                <div>
                  <p className="font-bold">Address</p>
                  <p className="text-dark/60">123 Rustaveli Ave, Tbilisi, Georgia</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="text-primary shrink-0" />
                <div>
                  <p className="font-bold">Working Hours</p>
                  <p className="text-dark/60">Mon - Sun: 11:00 AM - 11:00 PM</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="text-primary shrink-0" />
                <div>
                  <p className="font-bold">Phone</p>
                  <p className="text-dark/60">+995 555 123 456</p>
                </div>
              </div>
            </div>
            <div className="mt-12 flex gap-4">
              <a href="#" className="p-3 bg-secondary/20 rounded-full hover:bg-primary hover:text-white transition-all"><Instagram /></a>
              <a href="#" className="p-3 bg-secondary/20 rounded-full hover:bg-primary hover:text-white transition-all"><Facebook /></a>
              <a href="#" className="p-3 bg-secondary/20 rounded-full hover:bg-primary hover:text-white transition-all"><Twitter /></a>
            </div>
          </div>
          <div className="h-[400px] bg-accent rounded-3xl overflow-hidden shadow-inner border border-secondary/20">
            {/* Mock Map */}
            <div className="w-full h-full flex items-center justify-center bg-secondary/10 relative">
              <MapPin size={48} className="text-primary animate-bounce" />
              <div className="absolute bottom-4 left-4 right-4 bg-white p-4 rounded-xl shadow-lg text-xs">
                <p className="font-bold">Khinkali House</p>
                <p>123 Rustaveli Ave, Tbilisi</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-primary text-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">{t.joinTable}</h2>
          <p className="mb-8 opacity-80">Subscribe to get a free glass of Saperavi wine on your next visit!</p>
          <form className="flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder={t.emailPlaceholder} 
              className="flex-1 bg-white/10 border border-white/20 rounded-full px-6 py-4 outline-none focus:bg-white/20 transition-all"
            />
            <button className="bg-white text-primary px-8 py-4 rounded-full font-bold hover:bg-accent transition-all">
              {t.subscribe}
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-dark text-white/60 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-display text-sm">KH</div>
            <span className="text-xl font-display font-bold text-white">Khinkali House</span>
          </div>
          <div className="flex gap-8 text-sm font-medium">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Careers</a>
          </div>
          <p className="text-sm">© 2026 Khinkali House. All rights reserved.</p>
        </div>
      </footer>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b flex items-center justify-between">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <ShoppingBag /> Your Order
                </h2>
                <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-accent rounded-full"><X /></button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingBag size={64} className="mx-auto text-secondary/40 mb-4" />
                    <p className="text-dark/40">Your cart is empty</p>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.item.id} className="flex gap-4">
                      <img src={item.item.image} className="w-20 h-20 rounded-xl object-cover" referrerPolicy="no-referrer" />
                      <div className="flex-1">
                        <h4 className="font-bold">{item.item.name[lang]}</h4>
                        <p className="text-primary font-bold">${(item.item.price * item.quantity).toFixed(2)}</p>
                        <div className="flex items-center gap-4 mt-2">
                          <div className="flex items-center gap-2 bg-accent rounded-lg px-2 py-1">
                            <button onClick={() => updateQuantity(item.item.id, -1)} className="p-1 hover:text-primary"><Minus size={14} /></button>
                            <span className="w-6 text-center font-bold">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.item.id, 1)} className="p-1 hover:text-primary"><Plus size={14} /></button>
                          </div>
                          <button onClick={() => removeFromCart(item.item.id)} className="text-xs text-red-500 font-bold uppercase tracking-wider">Remove</button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="p-6 border-t bg-accent/30">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-lg font-bold">Total</span>
                  <span className="text-2xl font-display font-bold text-primary">${cartTotal.toFixed(2)}</span>
                </div>
                <button className="w-full btn-primary disabled:opacity-50" disabled={cart.length === 0}>
                  Checkout
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Reservation Modal */}
      <AnimatePresence>
        {isReservationOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsReservationOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative bg-white w-full max-w-xl rounded-[2rem] overflow-hidden shadow-2xl"
            >
              <button onClick={() => setIsReservationOpen(false)} className="absolute top-6 right-6 p-2 hover:bg-accent rounded-full z-10"><X /></button>
              
              <div className="p-8 md:p-12">
                {reservationSuccess ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 size={40} />
                    </div>
                    <h2 className="text-3xl font-bold mb-4">Reservation Confirmed!</h2>
                    <p className="text-dark/60">We've sent a confirmation to your phone. We look forward to seeing you!</p>
                  </div>
                ) : (
                  <>
                    <h2 className="text-3xl font-bold mb-8">{t.reservationTitle}</h2>
                    <form onSubmit={handleReservation} className="space-y-6">
                      <div className="grid grid-cols-2 gap-4">
                        <input required placeholder="Name" className="w-full bg-accent px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-primary" />
                        <input required placeholder="Phone" className="w-full bg-accent px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-primary" />
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <input required type="date" className="w-full bg-accent px-4 py-3 rounded-xl outline-none" />
                        <input required type="time" className="w-full bg-accent px-4 py-3 rounded-xl outline-none" />
                        <select className="w-full bg-accent px-4 py-3 rounded-xl outline-none">
                          <option>2 Guests</option>
                          <option>4 Guests</option>
                          <option>6+ Guests</option>
                        </select>
                      </div>
                      <button type="submit" className="w-full btn-primary">Book Now</button>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
