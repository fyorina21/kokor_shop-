import { useState } from 'react';
import { Navbar } from './Navbar';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import MenuSection from './MenuSection'; 
import type { MenuItem } from './MenuSection';
import { ReviewsSection } from './ReviewsSection';
import ContactSection from './ContactSection';
import FooterSection from './FooterSection';
import { CartSidebar } from './CartSidebar';
import type { CartItem } from './CartSidebar';

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  const handleAddItem = (item: MenuItem) => {
    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex(i => i.menuItem.id === item.id);
      
      if (existingIndex > -1) {
        return prevItems.map((cartItem, idx) => 
          idx === existingIndex 
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prevItems, { menuItem: item, quantity: 1 }];
    });
    
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (itemId: string, amount: number) => {
    setCartItems((prevItems) => 
      prevItems.map((item) => {
        if (item.menuItem.id === itemId) {
          const newQty = item.quantity + amount;
          return { ...item, quantity: newQty < 1 ? 1 : newQty };
        }
        return item;
      })
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems((prevItems) => prevItems.filter(item => item.menuItem.id !== itemId));
  };

  const handleCheckout = () => {
    const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
    alert(`Thanks! Your order of ${totalItems} item(s) has been received.`); //
    setCartItems([]);
    setIsCartOpen(false);
  };

  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FDFBF7] relative">
      <Navbar 
        siteName="Kokor House" 
        cartItemsCount={totalItemsCount}
        onCartToggle={() => setIsCartOpen(true)}
      />
      
      <HeroSection />
      <AboutSection />
      <MenuSection onAddItem={handleAddItem} />
      <ReviewsSection />
      <ContactSection />
      <FooterSection />

      <CartSidebar 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />
    </div>
  );
}

export default App;