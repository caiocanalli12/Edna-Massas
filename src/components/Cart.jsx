import React, { useState } from 'react';
import { X, ShoppingBag, Trash2, ArrowLeft, MessageCircle } from 'lucide-react';
import { products } from '../data/products';

export function Cart({ isOpen, onClose, items = [], onRemoveItem }) {
    const [checkoutStep, setCheckoutStep] = useState('cart'); // 'cart' or 'info'
    const [customer, setCustomer] = useState({ name: '', phone: '' });

    if (!isOpen) return null;

    const total = items.reduce((acc, item) => acc + item.totalPrice, 0);

    const getLabel = (productId, optionId, choiceId) => {
        const product = products.find(p => p.id === productId);
        if (!product) return choiceId;
        const option = product.options.find(o => o.id === optionId);
        if (!option) return choiceId;

        if (option.type === 'number') return `${choiceId} ${option.suffix || ''}`;

        const choice = option.choices.find(c => c.id === choiceId);
        return choice ? choice.label : choiceId;
    };

    const formatCurrency = (val) => `R$ ${val.toFixed(2).replace('.', ',')}`;

    const handleSendToWhatsapp = () => {
        if (!customer.name || !customer.phone) {
            alert('Por favor, preencha seu nome e telefone.');
            return;
        }

        const phoneNumber = '5519997214299';

        let message = `*NOVO PEDIDO - EDNA MASSAS*\n\n`;
        message += `*Cliente:* ${customer.name}\n`;
        message += `*Telefone:* ${customer.phone}\n\n`;
        message += `*--------------------------------*\n\n`;

        items.forEach((item, index) => {
            message += `*${index + 1}. ${item.name}* - ${formatCurrency(item.totalPrice)}\n`;

            // Formatting selections
            Object.entries(item.selections).forEach(([key, value]) => {
                const label = getLabel(item.id, key, value);
                // Filter out purely internal IDs if needed, but getLabel handles most.
                let keyLabel = key;
                if (key === 'weight') keyLabel = 'Qtd';
                if (key === 'quantity') keyLabel = 'Qtd';
                if (key === 'filling') keyLabel = 'Recheio';
                if (key === 'sauce') keyLabel = 'Molho';
                if (key === 'type') keyLabel = 'Tipo';
                if (key === 'dough') keyLabel = 'Massa';

                message += `   - ${keyLabel}: ${label}\n`;
            });
            message += `\n`;
        });

        message += `*--------------------------------*\n`;
        message += `*TOTAL: ${formatCurrency(total)}*`;

        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    };

    const resetAndClose = () => {
        setCheckoutStep('cart');
        onClose();
    };

    return (
        <>
            <div
                onClick={resetAndClose}
                style={{
                    position: 'fixed',
                    top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.4)',
                    zIndex: 1002,
                    backdropFilter: 'blur(2px)'
                }}
            />
            <div className="cart-sidebar" style={{
                position: 'fixed',
                top: 0, right: 0, bottom: 0,
                width: '100%',
                maxWidth: '400px',
                backgroundColor: 'var(--color-bg)',
                zIndex: 1003,
                boxShadow: '-4px 0 10px rgba(0,0,0,0.1)',
                display: 'flex',
                flexDirection: 'column',
                animation: 'slideIn 0.3s ease-out'
            }}>
                {/* Header */}
                <div style={{
                    padding: '1.5rem',
                    borderBottom: '1px solid #eee',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: 'white'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        {checkoutStep === 'info' && (
                            <button
                                onClick={() => setCheckoutStep('cart')}
                                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, marginRight: '0.5rem' }}
                            >
                                <ArrowLeft size={24} color="var(--color-primary-dark)" />
                            </button>
                        )}
                        <h2 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.2rem' }}>
                            <ShoppingBag size={20} color="var(--color-primary-dark)" />
                            {checkoutStep === 'cart' ? 'Seu Carrinho' : 'Finalizar Pedido'}
                        </h2>
                    </div>
                    <button onClick={resetAndClose} style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}>
                        <X size={24} />
                    </button>
                </div>

                {/* Content */}
                <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', background: '#f9f9f9' }}>

                    {/* STEP 1: CART LIST */}
                    {checkoutStep === 'cart' && (
                        items.length === 0 ? (
                            <div style={{ textAlign: 'center', marginTop: '3rem', color: '#999' }}>
                                <ShoppingBag size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                                <p>Seu carrinho está vazio.</p>
                                <button
                                    onClick={onClose}
                                    className="btn btn-primary"
                                    style={{ marginTop: '1rem' }}
                                >
                                    Começar a comprar
                                </button>
                            </div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {items.map((item, index) => (
                                    <div key={index} style={{
                                        background: 'white',
                                        padding: '1rem',
                                        borderRadius: 'var(--radius-md)',
                                        boxShadow: 'var(--shadow-sm)',
                                        border: '1px solid #eee'
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                            <h3 style={{ margin: 0, fontSize: '1rem', color: 'var(--color-text-main)' }}>{item.name}</h3>
                                            <button
                                                onClick={() => onRemoveItem && onRemoveItem(index)}
                                                style={{ border: 'none', background: 'transparent', color: '#ff4d4d', cursor: 'pointer' }}
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>

                                        <div style={{ fontSize: '0.85rem', color: '#666', marginBottom: '0.8rem' }}>
                                            {Object.entries(item.selections).map(([key, value]) => (
                                                <div key={key} style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                    <span>{key === 'weight' ? 'Qtd' : (key === 'quantity' ? 'Qtd' : key === 'filling' ? 'Recheio' : key === 'sauce' ? 'Molho' : key === 'type' ? 'Tipo' : key === 'dough' ? 'Massa' : key)}:</span>
                                                    <span style={{ fontWeight: 500 }}>{getLabel(item.id, key, value)}</span>
                                                </div>
                                            ))}
                                        </div>

                                        <div style={{ textAlign: 'right', fontWeight: 'bold', color: 'var(--color-primary-dark)' }}>
                                            {formatCurrency(item.totalPrice)}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )
                    )}

                    {/* STEP 2: CUSTOMER INFO */}
                    {checkoutStep === 'info' && (
                        <div className="animate-fade-in" style={{ padding: '0.5rem' }}>
                            <p style={{ marginBottom: '1.5rem', color: '#666', fontSize: '0.95rem' }}>
                                Para finalizar, precisamos apenas do seu nome e telefone para identificação no WhatsApp.
                            </p>

                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.9rem' }}>Seu Nome</label>
                                <input
                                    type="text"
                                    placeholder="Ex: Maria da Silva"
                                    value={customer.name}
                                    onChange={e => setCustomer({ ...customer, name: e.target.value })}
                                    style={{
                                        width: '100%',
                                        padding: '0.8rem',
                                        borderRadius: '8px',
                                        border: '1px solid #ddd',
                                        fontSize: '1rem'
                                    }}
                                />
                            </div>

                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.9rem' }}>Seu Telefone</label>
                                <input
                                    type="tel"
                                    placeholder="Ex: (19) 99999-9999"
                                    value={customer.phone}
                                    onChange={e => setCustomer({ ...customer, phone: e.target.value })}
                                    style={{
                                        width: '100%',
                                        padding: '0.8rem',
                                        borderRadius: '8px',
                                        border: '1px solid #ddd',
                                        fontSize: '1rem'
                                    }}
                                />
                            </div>
                        </div>
                    )}

                </div>

                {/* Footer */}
                <div style={{ padding: '1.5rem', borderTop: '1px solid #eee', backgroundColor: 'white' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontWeight: 'bold', fontSize: '1.2rem' }}>
                        <span>Total:</span>
                        <span>{formatCurrency(total)}</span>
                    </div>

                    {items.length > 0 && (
                        checkoutStep === 'cart' ? (
                            <button
                                onClick={() => setCheckoutStep('info')}
                                className="btn btn-primary"
                                style={{ width: '100%', padding: '1rem', borderRadius: 'var(--radius-md)' }}
                            >
                                Continuar
                            </button>
                        ) : (
                            <button
                                onClick={handleSendToWhatsapp}
                                className="btn btn-primary"
                                style={{
                                    width: '100%',
                                    padding: '1rem',
                                    borderRadius: 'var(--radius-md)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                                    backgroundColor: '#25D366' /* Whatsapp Color override */
                                }}
                            >
                                <MessageCircle size={20} />
                                Enviar Pedido via WhatsApp
                            </button>
                        )
                    )}
                </div>
            </div>
        </>
    );
}
