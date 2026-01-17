import React, { useState, useEffect } from 'react';
import { X, Check, Info } from 'lucide-react';
import { calculatePrice } from '../data/products';

export function ProductModal({ product, onClose, onAddToCart }) {
    const [selections, setSelections] = useState({});
    const [currentPrice, setCurrentPrice] = useState(0);

    // Initialize defaults
    useEffect(() => {
        if (product) {
            const defaults = {};
            product.options.forEach(opt => {
                if (opt.type === 'number') defaults[opt.id] = 1;
                if (opt.type === 'selection') defaults[opt.id] = opt.choices[0].id;
            });
            setSelections(defaults);
        }
    }, [product]);

    // Recalculate price when selections change
    useEffect(() => {
        if (product) {
            setCurrentPrice(calculatePrice(product, selections));
        }
    }, [selections, product]);

    const handleSelection = (optionId, value) => {
        setSelections(prev => {
            const newSel = { ...prev, [optionId]: value };

            // Auto-fix functionality if constraints exist
            if (product.id === 'nhoque' && optionId === 'type' && value === 'recheado') {
                if (newSel.dough === 'batata_doce_roxa') newSel.dough = 'batata';
            }

            return newSel;
        });
    };

    if (!product) return null;

    return (
        <div
            onClick={onClose}
            style={{
                position: 'fixed',
                top: 0, left: 0, right: 0, bottom: 0,
                backgroundColor: 'rgba(0,0,0,0.6)',
                zIndex: 1000,
                backdropFilter: 'blur(5px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1rem' // Mobile padding
            }}
        >
            <div
                className="product-modal"
                onClick={e => e.stopPropagation()}
                style={{
                    position: 'relative',
                    width: '100%',
                    maxWidth: '800px',
                    backgroundColor: 'var(--color-bg)',
                    borderRadius: 'var(--radius-lg)',
                    boxShadow: 'var(--glass-shadow)',
                    maxHeight: '90vh',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                }}
            >
                {/* Content wrapper for scrolling */}
                <div style={{ overflowY: 'auto', flex: 1 }}>
                    {/* Header Image */}
                    <div style={{
                        height: '250px', /* Bigger header image area */
                        background: 'var(--gradient-primary)',
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'flex-end',
                        padding: '2rem'
                    }}>
                        <h2 style={{ color: 'white', margin: 0, fontSize: '2.5rem', textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>
                            {product.name}
                        </h2>
                        <button
                            onClick={onClose}
                            style={{
                                position: 'absolute',
                                top: '1.5rem', right: '1.5rem',
                                background: 'rgba(255,255,255,0.2)',
                                border: 'none',
                                borderRadius: '50%',
                                width: '40px', height: '40px',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: 'white',
                                cursor: 'pointer',
                                transition: 'background 0.2s'
                            }}
                        >
                            <X size={24} />
                        </button>
                    </div>

                    <div style={{ padding: '2.5rem' }}>
                        <p style={{ color: 'var(--color-text-light)', marginTop: 0, fontSize: '1.1rem' }}>{product.description}</p>

                        <div style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                            {product.options.map(opt => {
                                if (opt.hiddenIf && opt.hiddenIf(selections)) return null;

                                return (
                                    <div key={opt.id}>
                                        <h4 style={{ marginBottom: '1rem', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            {opt.label}
                                            {opt.id === 'filling' && <Info size={16} color="#999" />}
                                        </h4>

                                        {opt.type === 'number' && (
                                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                                {Array.from({ length: opt.max }, (_, i) => i + 1).map(num => (
                                                    <button
                                                        key={num}
                                                        onClick={() => handleSelection(opt.id, num)}
                                                        style={{
                                                            width: '45px', height: '45px',
                                                            borderRadius: '50%',
                                                            border: selections[opt.id] === num ? '2px solid var(--color-primary-dark)' : '1px solid #ddd',
                                                            background: selections[opt.id] === num ? 'var(--color-primary-dark)' : 'white',
                                                            color: selections[opt.id] === num ? 'white' : '#333',
                                                            cursor: 'pointer',
                                                            fontWeight: 'bold',
                                                            transition: 'all 0.2s',
                                                            fontSize: '1rem'
                                                        }}
                                                    >
                                                        {num}
                                                    </button>
                                                ))}
                                                <span style={{ alignSelf: 'center', marginLeft: '0.5rem', color: '#666' }}>{opt.suffix}</span>
                                            </div>
                                        )}

                                        {opt.type === 'selection' && (
                                            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                                                {opt.choices.map(choice => {
                                                    const isSelected = selections[opt.id] === choice.id;
                                                    const isColorSelect = !!choice.color;

                                                    return (
                                                        <button
                                                            key={choice.id}
                                                            onClick={() => handleSelection(opt.id, choice.id)}
                                                            style={{
                                                                padding: isColorSelect ? '0' : '1rem 1.5rem',
                                                                width: isColorSelect ? '50px' : 'auto', // Bigger tap targets
                                                                height: isColorSelect ? '50px' : 'auto',
                                                                borderRadius: isColorSelect ? '50%' : '16px',
                                                                border: isSelected
                                                                    ? `2px solid var(--color-primary-dark)`
                                                                    : '1px solid #eee',
                                                                background: isSelected && !isColorSelect
                                                                    ? 'rgba(15, 62, 40, 0.05)'
                                                                    : (isColorSelect ? choice.color : 'white'),
                                                                color: isSelected && !isColorSelect ? 'var(--color-primary-dark)' : '#333',
                                                                cursor: 'pointer',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center',
                                                                transition: 'all 0.2s',
                                                                boxShadow: isSelected ? '0 4px 10px rgba(0,0,0,0.1)' : 'none',
                                                                position: 'relative',
                                                                fontSize: '0.95rem'
                                                            }}
                                                            title={choice.label}
                                                        >
                                                            {!isColorSelect && <span>{choice.label}</span>}
                                                            {isColorSelect && isSelected && <Check size={20} color="white" strokeWidth={3} style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.5))' }} />}
                                                            {/* Tooltip for colors */}
                                                            {isColorSelect && <span style={{
                                                                position: 'absolute',
                                                                bottom: '-30px',
                                                                left: '50%',
                                                                transform: 'translateX(-50%)',
                                                                fontSize: '0.8rem',
                                                                whiteSpace: 'nowrap',
                                                                opacity: isSelected ? 1 : 0,
                                                                transition: 'opacity 0.2s',
                                                                pointerEvents: 'none',
                                                                color: '#666'
                                                            }}>{choice.label}</span>}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Footer Actions */}
                <div style={{
                    padding: '2rem',
                    borderTop: '1px solid #eee',
                    background: '#fcfcfc',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexShrink: 0
                }}>
                    <div>
                        <span style={{ fontSize: '0.9rem', color: '#666', display: 'block' }}>Total Estimado</span>
                        <span style={{ fontSize: '1.8rem', fontWeight: 'bold', color: 'var(--color-primary-dark)' }}>
                            R$ {currentPrice.toFixed(2).replace('.', ',')}
                        </span>
                    </div>

                    <button
                        onClick={() => onAddToCart({ ...product, selections, totalPrice: currentPrice })}
                        className="btn btn-primary"
                        style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}
                    >
                        Adicionar ao Carrinho
                    </button>
                </div>
            </div>
        </div>
    );
}
