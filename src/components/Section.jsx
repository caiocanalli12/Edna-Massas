import React from 'react';

export function Section({ title, id, children }) {
    return (
        <section id={id} className="container" style={{ padding: '6rem 1rem' }}>
            <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
                <h2 style={{
                    fontSize: '2.5rem',
                    marginBottom: '0.5rem',
                    display: 'inline-block',
                    position: 'relative',
                    color: 'var(--color-primary-dark)'
                }}>
                    {title}
                </h2>
                <div style={{
                    height: '3px',
                    width: '60px',
                    background: 'var(--gradient-primary)',
                    margin: '0 auto',
                    borderRadius: '2px'
                }}></div>
            </div>

            <div className="section-content animate-fade-in glass-panel" style={{ padding: '3rem' }}>
                {children ? children : (
                    <div style={{
                        textAlign: 'center',
                        color: 'var(--color-text-light)',
                        padding: '4rem 1rem'
                    }}>
                        <p style={{ fontSize: '1.2rem', fontWeight: 300 }}>
                            Nossas deliciosas opções de {title.toLowerCase()} chegarão em breve.
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}
