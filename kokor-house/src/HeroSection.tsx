import React from 'react';

export const HeroSection: React.FC = () => {
  return (
    <div className="relative flex flex-col font-sans bg-[#FDFBF7] text-[#2C1B11]">
      
      {/* --- Main Hero Content Section --- */}
      <main id="home" className="flex-1 relative flex items-center min-h-[calc(100vh-72px)] overflow-hidden">
        {/* Background Image Container */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-kokor.jpg" 
            alt="Freshly made Kokor with traditional tea" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/30 md:bg-black/20" />
        </div>

        {/* Content Box Overlay */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 text-white">
          <div className="max-w-2xl space-y-6">
            
            <div className="inline-block bg-[#D4AF37]/20 border border-[#D4AF37]/40 backdrop-blur-sm px-3 py-1 rounded text-xs font-semibold uppercase tracking-wider text-[#FFD700]">
              Authentic Ethiopian
            </div>

            <h1 className="font-serif text-5xl md:text-7xl font-normal leading-tight tracking-wide drop-shadow-md">
              Freshly Made Kokor <br />
              <span className="italic font-serif text-[#FFD700] tracking-normal font-light">
                for Every Tea Time
              </span>
            </h1>

            <p className="text-gray-100 text-base md:text-lg max-w-md leading-relaxed drop-shadow">
              Enjoy warm, delicious kokor made daily using traditional recipes and served with your favorite tea or coffee.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a 
                href="#menu" 
                className="bg-[#EAA123] hover:bg-[#d68f1a] text-neutral-900 font-semibold px-8 py-3 rounded-full shadow-lg transition-all transform hover:scale-[1.02] text-center inline-block text-sm"
              >
                Order Now
              </a>
              <a 
                href="#menu" 
                className="border border-white/60 bg-black/10 backdrop-blur-sm hover:bg-white/20 text-white font-medium px-8 py-3 rounded-full transition-all text-center inline-block text-sm"
              >
                View Menu
              </a>
            </div>

          </div>
        </div>
      </main>

    </div>
  );
};

export default HeroSection;