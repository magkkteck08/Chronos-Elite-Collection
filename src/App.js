import React, { useState, useEffect } from 'react';

// --- DATA ---
const watches = [
  { id: 1, name: "Royal Gold Automatique", price: 120000, img: "https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 2, name: "Midnight Chronograph", price: 85000, img: "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 3, name: "Silver Oyster Perpetual", price: 95000, img: "https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 4, name: "Emerald Diver", price: 150000, img: "https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 5, name: "Classic Leather Tourbillon", price: 75000, img: "https://images.pexels.com/photos/2113994/pexels-photo-2113994.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 6, name: "Skeleton Mechanical", price: 200000, img: "https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=800" },
];

const reviews = [
  { id: 1, name: "Emeka O.", location: "Lagos", text: "The weight of the gold feels incredible. Delivery to Lekki was same-day. Pure class." },
  { id: 2, name: "Sarah J.", location: "Abuja", text: "I bought the Emerald Diver for my husband. The packaging alone was worth the price." },
  { id: 3, name: "Tunde B.", location: "Port Harcourt", text: "Finally, a Nigerian watch dealer that understands true luxury. 10/10 service." },
];

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const phoneNumber = "2349073754047"; 

  // Cart Functions
  const addToCart = (watch) => {
    setCart([...cart, watch]);
    if (navigator.vibrate) navigator.vibrate(50);
  };

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const checkoutToWhatsApp = () => {
    if (cart.length === 0) return;
    let message = "Hello Chronos, I would like to secure these timepieces:\n\n";
    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.name} - ₦${item.price.toLocaleString()}\n`;
    });
    message += `\n*TOTAL: ₦${total.toLocaleString()}*`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  // Scroll Animation
  useEffect(() => {
    const handleScroll = () => {
      const elements = document.querySelectorAll('.fade-up');
      elements.forEach((el) => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
          el.classList.remove('opacity-0', 'translate-y-20');
          el.classList.add('opacity-100', 'translate-y-0');
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-[#e5e5e5] font-serif selection:bg-[#d4af37] selection:text-black overflow-x-hidden">
      
      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-6 py-5 bg-[#050505]/90 backdrop-blur-md border-b border-white/5">
        <span className="text-xs tracking-[0.3em] font-bold text-[#d4af37]">CHRONOS</span>
        <button 
          onClick={() => setIsCartOpen(!isCartOpen)}
          className="relative text-[9px] tracking-[0.2em] uppercase border border-white/20 px-5 py-2 hover:bg-[#d4af37] hover:text-black transition-all"
        >
          Bag ({cart.length})
        </button>
      </nav>

      {/* --- CART DRAWER --- */}
      <div className={`fixed inset-y-0 right-0 w-full md:w-96 bg-[#0f0f0f] z-[60] transform transition-transform duration-500 shadow-2xl border-l border-white/10 ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-8 h-full flex flex-col">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-lg tracking-[0.2em] uppercase text-[#d4af37]">Selection</h2>
            <button onClick={() => setIsCartOpen(false)} className="text-white/50 hover:text-white">✕</button>
          </div>
          
          <div className="flex-1 overflow-y-auto space-y-6">
            {cart.length === 0 ? (
              <p className="text-white/30 text-center text-xs italic mt-20">Your collection is empty.</p>
            ) : (
              cart.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center border-b border-white/5 pb-4">
                  <div>
                    <p className="text-sm">{item.name}</p>
                    <p className="text-[10px] text-[#d4af37] mt-1">₦{item.price.toLocaleString()}</p>
                  </div>
                  <button onClick={() => removeFromCart(idx)} className="text-[9px] text-red-400 uppercase tracking-widest hover:text-red-300">Remove</button>
                </div>
              ))
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-white/10">
            <div className="flex justify-between items-end mb-6">
              <span className="text-[10px] uppercase tracking-widest text-white/50">Total Estimate</span>
              <span className="text-lg text-[#d4af37]">₦{total.toLocaleString()}</span>
            </div>
            <button 
              onClick={checkoutToWhatsApp}
              className="w-full bg-[#d4af37] text-black py-4 text-[10px] tracking-[0.3em] uppercase font-bold hover:bg-white transition-colors"
            >
              Request via WhatsApp
            </button>
          </div>
        </div>
      </div>

      {/* --- SPLIT LAYOUT --- */}
      <div className="flex flex-col lg:flex-row">
        
        {/* LEFT SIDE (Desktop Sticky) */}
        <div className="hidden lg:flex lg:w-5/12 h-screen sticky top-0 flex-col justify-center px-16 border-r border-white/5 bg-[#050505]">
          <p className="text-[#d4af37] tracking-[0.5em] uppercase text-[10px] mb-8">Official Retailer</p>
          <h1 className="text-8xl font-light tracking-tighter uppercase mb-8 leading-none">
            Timeless <br/> <span className="text-[#d4af37]">Legacy</span>
          </h1>
          <p className="text-white/40 font-sans text-sm leading-loose max-w-sm mb-12">
            Every second counts. Elevate your presence with our curated selection of Swiss-engineered masterpieces.
          </p>
          <div className="flex gap-4">
             <div className="w-12 h-[1px] bg-[#d4af37] mt-3"></div>
             <p className="text-[10px] tracking-[0.3em] uppercase text-white/60">Lagos • Abuja • Port Harcourt</p>
          </div>
        </div>

        {/* RIGHT SIDE (Scrollable Content) */}
        <div className="lg:w-7/12 w-full pt-28 lg:pt-0 bg-[#050505]">
          
          {/* Mobile Hero */}
          <div className="lg:hidden px-6 mb-16 mt-8 text-center">
            <h1 className="text-5xl font-light tracking-tight uppercase mb-2 text-white">
              CHRONOS <span className="text-[#d4af37]">ELITE</span>
            </h1>
            <p className="text-white/40 text-[9px] tracking-[0.4em] uppercase">
              Horology & Excellence
            </p>
          </div>

          {/* WATCH GRID */}
          <div className="px-6 lg:px-16 pb-20 grid grid-cols-1 md:grid-cols-2 gap-y-24 gap-x-8">
            {watches.map((watch) => (
              <div key={watch.id} className="fade-up opacity-0 translate-y-20 transition-all duration-[1s] group">
                <div className="relative overflow-hidden aspect-[4/5] mb-6 bg-[#0a0a0a]">
                  <img 
                    src={watch.img} 
                    alt={watch.name} 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                  />
                  {/* Desktop Hover Button */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button 
                      onClick={() => addToCart(watch)}
                      className="bg-[#d4af37] text-black px-8 py-3 text-[9px] tracking-[0.3em] uppercase font-bold hover:bg-white transition-colors"
                    >
                      Acquire
                    </button>
                  </div>
                  {/* Mobile Add Button */}
                  <button 
                     onClick={() => addToCart(watch)}
                     className="md:hidden absolute bottom-3 right-3 bg-[#d4af37] text-black w-8 h-8 flex items-center justify-center rounded-full shadow-lg text-lg"
                  >
                    +
                  </button>
                </div>
                <div className="text-center">
                  <h3 className="text-xs tracking-[0.2em] uppercase mb-2 text-white">{watch.name}</h3>
                  <p className="text-[10px] text-[#d4af37] font-sans">₦{watch.price.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>

          {/* --- TESTIMONIALS SECTION --- */}
          <section className="py-24 px-6 bg-[#0a0a0a] border-y border-white/5">
            <div className="text-center mb-16">
                <h3 className="text-xs tracking-[0.4em] uppercase text-[#d4af37] mb-4">Clientele</h3>
                <h2 className="text-2xl font-light italic text-white">"Words from the Elite"</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 px-4">
                {reviews.map((review) => (
                    <div key={review.id} className="text-center space-y-4 fade-up">
                        <div className="text-[#d4af37] text-lg">★★★★★</div>
                        <p className="text-white/60 text-sm font-sans italic leading-relaxed">"{review.text}"</p>
                        <div>
                            <p className="text-xs text-white uppercase tracking-widest">{review.name}</p>
                            <p className="text-[9px] text-white/30 uppercase tracking-widest mt-1">{review.location}</p>
                        </div>
                    </div>
                ))}
            </div>
          </section>

          {/* --- LUXURY FOOTER --- */}
          <footer className="py-24 px-6 lg:px-16 bg-[#050505]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20">
                <div className="space-y-6">
                    <h4 className="text-lg tracking-[0.2em] uppercase text-white">Chronos Elite</h4>
                    <p className="text-white/40 text-xs font-sans leading-loose max-w-xs">
                        We are the premier destination for luxury timepieces in West Africa. 
                        Verified authenticity. Insured delivery.
                    </p>
                </div>
                
                <div className="grid grid-cols-2 gap-8 text-[10px] uppercase tracking-[0.2em] text-white/60">
                    <div className="space-y-4 flex flex-col">
                        <span className="text-[#d4af37] mb-2">Socials</span>
                        <a href="https://instagram.com" className="hover:text-white transition-colors">Instagram</a>
                        <a href="https://twitter.com" className="hover:text-white transition-colors">Twitter / X</a>
                        <a href="https://facebook.com" className="hover:text-white transition-colors">Facebook</a>
                    </div>
                    <div className="space-y-4 flex flex-col">
                        <span className="text-[#d4af37] mb-2">Service</span>
                        <a href="#" className="hover:text-white transition-colors">Shipping Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Authenticity</a>
                        <a href={`https://wa.me/${phoneNumber}`} className="hover:text-white transition-colors">Contact Support</a>
                    </div>
                </div>
            </div>

            <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center text-[9px] tracking-[0.3em] text-white/20 uppercase">
                <p>© 2026 CHRONOS ELITE</p>
                <p className="mt-4 md:mt-0">Lagos • Nigeria</p>
            </div>
          </footer>

        </div>
      </div>
    </div>
  );
}

export default App;