import React from 'react';
import type { MenuItem } from './MenuSection';

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (itemId: string, amount: number) => void;
  onRemoveItem: (itemId: string) => void;
  onCheckout: () => void;
}

export const CartSidebar: React.FC<CartSidebarProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout
}) => {
  const totalCost = cartItems.reduce(
    (sum, item) => sum + item.menuItem.price * item.quantity, 
    0
  );

  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/40 z-50 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
      />

      <div className="fixed right-0 top-0 bottom-0 w-full sm:w-[420px] bg-[#FFFDF9] z-50 shadow-2xl flex flex-col justify-between font-sans text-[#2C1B11] animate-slide-in">
        
        {/* Header Block */}
        <div className="p-6 flex items-center justify-between border-b border-neutral-100">
          <div className="flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-[#3E2723]">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.116 60.116 0 0 0-20.706 0l1.293 4.846M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
            </svg>
            <h2 className="font-serif text-xl font-medium text-[#3E2723]">Your Cart</h2>
          </div>
          <button 
            onClick={onClose} 
            className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 text-gray-500 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Contents Area Container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-6 -mt-16 select-none">
              <div className="text-[#8B7355]/30 mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.2} stroke="currentColor" className="w-16 h-16 mx-auto">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.116 60.116 0 0 0-20.706 0l1.293 4.846M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                </svg>
              </div>
              <p className="text-[#5D4037] text-base font-serif font-light tracking-wide">
                Your cart is empty.
              </p> {/* */}
              <a href="#menu" onClick={onClose} className="mt-3 text-xs text-[#A0522D] font-medium tracking-wide border-b border-[#A0522D]/30 hover:border-[#A0522D] transition-colors">
                Browse Our Menu
              </a>
            </div>
          ) : (
            cartItems.map((item) => (
              <div 
                key={item.menuItem.id}
                className="bg-white border border-neutral-100 rounded-2xl p-4 flex items-center justify-between shadow-xs relative overflow-hidden"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-neutral-100 flex-shrink-0 relative">
                    <img 
                      src={item.menuItem.imageUrl} 
                      alt={item.menuItem.name} 
                      className={`w-full h-full object-cover absolute ${
                        item.menuItem.id === 'item-1' ? 'object-left' : 'object-right'
                      }`} 
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <h4 className="text-sm font-semibold text-[#3E2723] leading-tight max-w-[180px]">
                      {item.menuItem.name}
                    </h4>
                    <p className="text-xs font-serif text-[#A0522D]">
                      {item.menuItem.price} ETB
                    </p> {/* */}
                  </div>
                </div>

                <div className="flex flex-col items-end space-y-3">
                  <button 
                    onClick={() => onRemoveItem(item.menuItem.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                    aria-label="Delete item"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                    </svg>
                  </button>

                  <div className="flex items-center space-x-2.5 border border-gray-100 rounded-full px-2.5 py-1 bg-neutral-50/50">
                    <button onClick={() => onUpdateQuantity(item.menuItem.id, -1)} className="text-xs text-gray-500 font-bold hover:text-[#3E2723] w-4 h-4 flex items-center justify-center">—</button>
                    <span className="text-xs font-semibold w-4 text-center">{item.quantity}</span> {/* */}
                    <button onClick={() => onUpdateQuantity(item.menuItem.id, 1)} className="text-xs text-gray-500 font-bold hover:text-[#3E2723] w-4 h-4 flex items-center justify-center">+</button> {/* */}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary Footer */}
        <div className="p-6 border-t border-neutral-100 bg-[#FAF7F2]/40 space-y-4">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-medium text-gray-500">Total</span>
            <span className="font-serif text-2xl font-semibold text-[#3E2723]">{totalCost} ETB</span> {/* */}
          </div>
          <button 
            disabled={cartItems.length === 0}
            onClick={onCheckout}
            className={`w-full py-4 rounded-full font-medium transition-all text-center tracking-wide shadow-sm text-sm ${
              cartItems.length > 0 
                ? 'bg-[#8B4513] hover:bg-[#70360f] text-white cursor-pointer' 
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            Checkout
          </button> {/* */}
        </div>

      </div>
    </>
  );
};