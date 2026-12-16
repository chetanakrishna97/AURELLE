import React, { useRef, useState } from 'react';
import './fashion-hero.css';
import { ArrowRight } from 'lucide-react';

type FashionHeroProps = {
  onShopNewIn?: () => void;
  onExplore?: () => void;
};

export function FashionHero({ onShopNewIn, onExplore }: FashionHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <section
      className="fh-hero-container"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      style={{
        '--mouse-x': `${mousePos.x}%`,
        '--mouse-y': `${mousePos.y}%`
      } as React.CSSProperties}
    >
      <div className="fh-bg-wrapper">
        {/* REPLACE: High-quality Unsplash fashion image. Replace with brand lifestyle image. */}
        <img
          src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=2000&auto=format&fit=crop"
          alt="Fashion editorial lifestyle"
          className="fh-bg-image"
        />
        <div className="fh-gradient-overlay" />
        <div className="fh-interactive-light" />
      </div>

      <div className="fh-content">
        <div className="fh-text-content">
          <div className="fh-brand">AURELLE</div>
          <div className="fh-eyebrow">THE NEW SEASON</div>
          <h1 className="fh-heading">Made for the life you’re creating.</h1>
          <p className="fh-description">
            Considered pieces with a softer point of view—designed to move beautifully through every chapter.
          </p>

          <div className="fh-ctas">
            <button className="fh-btn fh-btn-primary" onClick={onShopNewIn}>
              Shop New In
            </button>
            <button className="fh-btn fh-btn-secondary" onClick={onExplore}>
              Explore Collections
            </button>
          </div>
        </div>

        <div className="fh-floating-card" onClick={onExplore} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && onExplore?.()}>
          <div className="fh-card-image-wrapper">
            {/* REPLACE: Secondary fashion detail image. Replace with specific product or editorial detail. */}
            <img
              src="https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=800&auto=format&fit=crop"
              alt="Modern tailoring detail"
              className="fh-card-image"
            />
          </div>
          <div className="fh-card-subtitle">Curated Edit</div>
          <div className="fh-card-title">
            Modern tailoring
            <ArrowRight size={18} className="fh-card-arrow" />
          </div>
        </div>
      </div>
    </section>
  );
}
