import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function Carousel({ images = [] }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Auto-play
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 4000);
        return () => clearInterval(timer);
    }, [images.length]);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    const goToSlide = (index) => {
        setCurrentIndex(index);
    };

    if (!images.length) return null;

    return (
        <div className="container" style={{ marginBottom: '4rem', marginTop: '-2rem' }}>
            <div
                className="glass-panel"
                style={{
                    position: 'relative',
                    width: '100%',
                    maxWidth: '500px', /* Limit width to keep it looking good */
                    margin: '0 auto',
                    overflow: 'hidden',
                    padding: '1rem'
                }}
            >
                {/* Aspect Ratio Container 4:5 */}
                <div style={{
                    position: 'relative',
                    width: '100%',
                    paddingBottom: '125%', /* 4:5 Height is 125% of Width */
                    overflow: 'hidden',
                    borderRadius: 'var(--radius-md)'
                }}>
                    {images.map((img, index) => (
                        <div
                            key={index}
                            style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                transform: `translateX(${(index - currentIndex) * 100}%)`,
                                transition: 'transform 0.5s ease-in-out',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: '#f0f0f0'
                            }}
                        >
                            <img
                                src={img}
                                alt={`Slide ${index + 1}`}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                }}
                            />
                        </div>
                    ))}
                </div>

                {/* Navigation Arrows */}
                <button
                    onClick={prevSlide}
                    className="carousel-btn prev"
                    aria-label="Anterior"
                >
                    <ChevronLeft size={24} />
                </button>
                <button
                    onClick={nextSlide}
                    className="carousel-btn next"
                    aria-label="Próximo"
                >
                    <ChevronRight size={24} />
                </button>

                {/* Dots */}
                <div style={{
                    position: 'absolute',
                    bottom: '1.5rem',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    gap: '0.5rem',
                    zIndex: 10
                }}>
                    {images.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            style={{
                                width: '10px',
                                height: '10px',
                                borderRadius: '50%',
                                border: 'none',
                                backgroundColor: currentIndex === index ? 'var(--color-primary-dark)' : 'rgba(255,255,255,0.6)',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                                cursor: 'pointer',
                                padding: 0,
                                transition: 'all 0.3s'
                            }}
                        />
                    ))}
                </div>
            </div>

            <style>{`
        .carousel-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(255, 255, 255, 0.8);
          border: none;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          color: var(--color-primary-dark);
          transition: all 0.3s;
          z-index: 5;
        }
        .carousel-btn:hover {
          background: white;
          transform: translateY(-50%) scale(1.1);
        }
        .carousel-btn.prev { left: 1.5rem; }
        .carousel-btn.next { right: 1.5rem; }
      `}</style>
        </div>
    );
}
