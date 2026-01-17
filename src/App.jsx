import React, { useState } from 'react';
import { Header } from './components/Header';
import { Section } from './components/Section';
import { Cart } from './components/Cart';
import { Carousel } from './components/Carousel';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { products } from './data/products';

// Import images dynamically using Vite's glob import
const imageModules = import.meta.glob('./assets/images/*.{png,jpg,jpeg,svg}', { eager: true });
const carouselImages = Object.values(imageModules).map(module => module.default);

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const toggleCart = () => setIsCartOpen(!isCartOpen);

  const scrollToProducts = () => {
    document.getElementById('massas').scrollIntoView({ behavior: 'smooth' });
  };

  const handleAddToCart = (cartItem) => {
    setCartItems(prev => [...prev, cartItem]);
    setSelectedProduct(null);
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (index) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="app-container">
      <Header cartCount={cartItems.length} onOpenCart={toggleCart} />

      <main>
        {/* Helper spacer for fixed header overlay if needed, or just margin */}
        <div style={{
          textAlign: 'center',
          padding: '10rem 1rem 8rem',
          background: 'var(--gradient-primary)',
          color: 'white',
          marginTop: '-100px', /* Pull behind transparent header */
          paddingTop: '200px', /* Compensate */
          clipPath: 'ellipse(150% 100% at 50% 0%)',
          marginBottom: '2rem' /* Reduced margin bottom to sit closer to carousel */
        }}>
          <h1 style={{
            fontSize: 'clamp(3rem, 6vw, 6rem)',
            margin: 0,
            fontWeight: 800,
            textShadow: '0 4px 10px rgba(0,0,0,0.1)',
            background: 'linear-gradient(to right, #6B8E23, #FFFFFF, #8B0000)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            display: 'inline-block'
          }}>
            Edna Massas
          </h1>
          <p style={{
            marginTop: '1.5rem',
            fontSize: '1.2rem',
            opacity: 0.9,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            fontWeight: 400
          }}>
            Porto Ferreira e região
          </p>
          <button
            onClick={scrollToProducts}
            className="btn"
            style={{
              marginTop: '3rem',
              backgroundColor: 'white',
              color: 'var(--color-primary-dark)',
              fontWeight: 700,
              padding: '1rem 2.5rem'
            }}
          >
            Faça seu Pedido
          </button>
        </div>

        {/* Carousel Section */}
        <Carousel images={carouselImages} />

        <Section title="Massas" id="massas">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '2rem'
          }}>
            {products.filter(p => p.category === 'massas').map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => setSelectedProduct(product)}
              />
            ))}
          </div>
        </Section>

        <Section title="Sobremesas" id="sobremesas">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '2rem'
          }}>
            {products.filter(p => p.category === 'sobremesas').map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => setSelectedProduct(product)}
              />
            ))}
          </div>
        </Section>
      </main>

      <footer style={{
        textAlign: 'center',
        padding: '4rem 2rem',
        marginTop: '6rem',
        backgroundColor: '#fff',
        color: 'var(--color-text-light)',
        borderTop: '1px solid #eee'
      }}>
        <p style={{ fontSize: '0.9rem' }}>&copy; {new Date().getFullYear()} Caio Canalli.</p>
      </footer>

      <Cart
        items={cartItems}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onRemoveItem={handleRemoveFromCart}
      />

      {/* Product Customization Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}
    </div>
  );
}

export default App;
