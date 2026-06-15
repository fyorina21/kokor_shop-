import React from 'react';

interface NavItem {
  label: string;
  href: string;
}

interface NavbarProps {
  siteName: string;
  logoLetter?: string;
  cartItemsCount: number; // New Prop: Track total count
  onCartToggle: () => void; // New Prop: Action to open sidebar
}

export const Navbar: React.FC<NavbarProps> = ({ 
  siteName, 
  logoLetter = 'K', 
  cartItemsCount, 
  onCartToggle 
}) => {
  const navItems: NavItem[] = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Menu', href: '#menu' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 md:px-16 bg-[#FDFBF7]/90 backdrop-blur-md border-b border-neutral-100/40 shadow-sm">
      
      {/* Brand Identity */}
      <div className="flex items-center space-x-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#A0522D] text-white font-serif font-bold text-lg">
          {logoLetter}
        </div>
        <span className="font-serif text-xl font-semibold tracking-wide text-[#3E2723]">
          {siteName}
        </span>
      </div>

      {/* Navigation Middle Links */}
      <div className="flex items-center space-x-8">
        <ul className="hidden md:flex space-x-6 text-sm font-medium text-[#5D4037]">
          {navItems.map((item) => (
            <li key={item.label}>
              <a href={item.href} className="hover:text-[#A0522D] transition-colors">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Action Button Badges */}
        <div className="flex items-center space-x-4 text-[#5D4037]">
          {/* Shopping Cart Icon Link with Trigger Event */}
          <button 
            onClick={onCartToggle}
            className="p-2 border border-gray-200 rounded-full hover:bg-gray-100 transition-all relative" 
            aria-label="Cart"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.116 60.116 0 0 0-20.706 0l1.293 4.846M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
            </svg>
            {cartItemsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#A0522D] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold animate-pulse">
                {cartItemsCount}
              </span>
            )}
          </button>
        </div>
      </div>

    </nav>
  );
};

export default Navbar;