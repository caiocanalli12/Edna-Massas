import React from 'react';
import { Plus } from 'lucide-react';

export function ProductCard({ product, onClick }) {
    return (
        <div
            className="glass-panel"
            style={{
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '100%',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
            }}
            onClick={onClick}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
            <div style={{ flex: 1, marginBottom: '1.5rem' }}>
                <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.5rem' }}>{product.name}</h3>
                <p style={{ color: '#666', fontSize: '0.9rem', lineHeight: '1.5' }}>{product.description}</p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <span style={{ fontSize: '0.9rem', color: '#888' }}>A partir de</span>
                    <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--color-primary-dark)' }}>
                        R$ {product.basePrice.toFixed(2).replace('.', ',')}
                        <span style={{ fontSize: '0.8rem', fontWeight: 'normal' }}> / {product.unit}</span>
                    </div>
                </div>

                <button
                    style={{
                        width: '40px', height: '40px',
                        borderRadius: '50%',
                        background: 'var(--color-primary-dark)',
                        color: 'white',
                        border: 'none',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        cursor: 'pointer'
                    }}
                >
                    <Plus size={20} />
                </button>
            </div>
        </div>
    );
}
