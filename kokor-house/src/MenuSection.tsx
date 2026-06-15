import React from 'react';

export interface MenuItem {
  id: string;
  name: string;
  price: number; // Changed to number type for calculation accuracy
  description: string;
  imageUrl: string;
  tags: string[];
  isAvailable?: boolean;
}

interface MenuCardProps {
  item: MenuItem;
  onAddToCart: (item: MenuItem) => void; // Expecting the whole object now
}

const MenuCard: React.FC<MenuCardProps> = ({ item, onAddToCart }) => {
  const { name, price, description, imageUrl, tags, isAvailable = true } = item; 

  return (
    <div className="bg-white border border-neutral-100 rounded-[2rem] overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow duration-300">
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-neutral-50">
        <img 
          src={imageUrl} 
          alt={name} 
          className={`w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03] ${
            item.id === 'item-1' ? 'object-left' : 'object-right'
          }`} 
        />
        <div className="absolute top-4 left-4 flex gap-2">
          {tags.map(tag => (
            <span key={tag} className="bg-[#EAA123] text-[#2C1B11] text-[10px] font-bold px-3 py-1 rounded-full uppercase">
              {tag}
            </span>
          ))}
        </div>
        {!isAvailable && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white font-bold">
            Sold Out
          </div>
        )}
      </div>

      <div className="p-6 md:p-8 flex-1 flex flex-col justify-between space-y-6">
        <div className="space-y-3">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-serif text-xl md:text-2xl font-normal text-[#3E2723]">{name}</h3>
            <span className="font-serif text-lg font-medium text-[#A0522D]">{price} ETB</span>
          </div>
          <p className="text-gray-500 text-sm md:text-base font-light">{description}</p>
        </div>

        <button 
          onClick={() => onAddToCart(item)}
          disabled={!isAvailable}
          className={`w-full font-medium py-3 rounded-full transition-colors text-sm ${
            isAvailable ? 'bg-[#8B4513] hover:bg-[#70360f] text-white' : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          {isAvailable ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  );
};

interface MenuSectionProps {
  onAddItem: (item: MenuItem) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onAddItem }) => {
  const menuDatabase: MenuItem[] = [
    {
      id: 'item-1',
      name: 'Kokor with Tikur Azmud',
      price: 90,
      description: 'Our signature kokor infused with aromatic tikur azmud (black cumin) for a warm, earthy flavor.',
      imageUrl: '/menu-classic.jpg',
      tags: ['Popular', 'Classic'],
      isAvailable: true
    },
    {
      id: 'item-2',
      name: 'Kokor without Tikur Azmud',
      price: 80,
      description: 'The classic plain kokor — golden, crisp, and perfect with your favorite tea or coffee.',
      imageUrl: '/menu-2.jpg',
      tags: ['Classic'],
      isAvailable: true
    }
  ];

  return (
    <section id="menu" className="bg-[#FDFBF7] py-16 md:py-24 px-6 md:px-16 text-[#2C1B11]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <h2 className="font-serif text-4xl md:text-5xl font-normal text-[#3E2723]">Our Menu</h2>
          <p className="text-[#8B7355] text-sm font-light">Freshly baked, lovingly served. Choose your favorite below.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {menuDatabase.map((item) => (
            <MenuCard 
              key={item.id} 
              item={item} 
              onAddToCart={onAddItem} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;