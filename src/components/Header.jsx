import React, { useState, useEffect } from 'react';
import { ShoppingBag } from 'lucide-react';

export function Header({ cartCount, onOpenCart }) {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header style={{
            position: 'sticky',
            top: 0,
            zIndex: 100,
            transition: 'all 0.3s ease',
            backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.9)' : 'transparent',
            backdropFilter: scrolled ? 'blur(10px)' : 'none',
            boxShadow: scrolled ? '0 4px 20px rgba(0,0,0,0.05)' : 'none',
            padding: scrolled ? '0.5rem 0' : '1.5rem 0'
        }}>
            <div className="container header-content">
                <div className="logo" style={{
                    fontSize: '1.8rem',
                    fontFamily: 'var(--font-title)',
                    letterSpacing: '-0.03em',
                    opacity: scrolled ? 1 : 0,
                    transform: scrolled ? 'translateY(0)' : 'translateY(-20px)',
                    transition: 'all 0.3s ease',
                    pointerEvents: scrolled ? 'auto' : 'none'
                }}>
                    <span style={{ color: 'var(--color-primary-dark)' }}>Edna</span>
                    <span style={{ color: 'var(--color-primary-light)', fontWeight: 300 }}>Massas</span>
                </div>

                <button
                    className="cart-btn"
                    onClick={onOpenCart}
                    aria-label="Abrir carrinho"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.5rem 1rem',
                        borderRadius: '50px',
                        backgroundColor: 'var(--color-white)',
                        boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
                    }}
                >
                    <div style={{ position: 'relative' }}>
                        <ShoppingBag size={20} strokeWidth={1.5} />
                        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                    </div>
                    <span style={{ fontSize: '0.9rem', fontWeight: 500, display: scrolled ? 'none' : 'block' }}>Carrinho</span>
                </button>
            </div>
        </header>
    );
}
