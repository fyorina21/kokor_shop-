import React from 'react';

export const FooterSection: React.FC = () => {
  return (
    <footer className="bg-[#2B170E] text-[#D7CCC8] pt-16 pb-8 px-6 md:px-16 border-t border-[#3E2723]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#3E2723]">
        
        {/* Brand */}
        <div className="lg:col-span-4 space-y-5">
          <div className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-9 h-9 rounded-full bg-[#EAA123] text-[#2B170E] font-serif font-bold text-lg">K</div> {/* */}
            <span className="font-serif text-xl font-semibold tracking-wide text-white">Kokor House</span> {/* */}
          </div>
          <p className="text-[#A1887F] text-sm leading-relaxed max-w-sm font-light">
            Freshly made Ethiopian kokor — a warm tradition served daily with tea and coffee.
          </p> {/* */}
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-serif text-lg font-normal text-white tracking-wide">Quick Links</h3> {/* */}
          <ul className="space-y-2.5 text-sm text-[#A1887F]">
            {['Home', 'About', 'Menu', 'Reviews', 'Contact'].map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`} className="hover:text-[#EAA123] transition-colors font-light">{link}</a> {/* */}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="lg:col-span-3 space-y-4">
          <h3 className="font-serif text-lg font-normal text-white tracking-wide">Contact</h3> {/* */}
          <ul className="space-y-3 text-sm text-[#A1887F] font-light">
            <li>+251 911 234 567</li> {/* */}
            <li>hello@kokorhouse.et</li> {/* */}
            <li>Mon–Sat, 7:00 AM – 8:00 PM</li> {/* */}
          </ul>
        </div>

        {/* Location */}
        <div className="lg:col-span-3 space-y-4">
          <h3 className="font-serif text-lg font-normal text-white tracking-wide">Visit Us</h3> {/* */}
          <p className="text-sm text-[#A1887F] leading-relaxed font-light">
            Bole Road, near Friendship Mall <br /> Addis Ababa, Ethiopia
          </p> {/* */}
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8D6E63] font-light">
        <div>&copy; 2026 Kokor House. All rights reserved.</div> {/* */}
        <div>Made with warmth in Addis Ababa.</div> {/* */}
      </div>
    </footer>
  );
};

export default FooterSection;