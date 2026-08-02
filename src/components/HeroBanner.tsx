import React from 'react';
import { Sparkles, Wand2, Eye, Zap, ShieldCheck } from 'lucide-react';

interface HeroBannerProps {
  onOpenStudio: () => void;
  onExplorePresets: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onOpenStudio, onExplorePresets }) => {
  return (
    <section style={{
      position: 'relative',
      padding: '4rem 0 2rem 0',
      overflow: 'hidden'
    }}>
      {/* Ambient background glows */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        left: '20%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(124, 58, 237, 0.2) 0%, transparent 70%)',
        filter: 'blur(60px)',
        pointerEvents: 'none',
      }} className="animate-pulse-glow" />
      <div style={{
        position: 'absolute',
        top: '10%',
        right: '15%',
        width: '450px',
        height: '450px',
        background: 'radial-gradient(circle, rgba(6, 182, 212, 0.18) 0%, transparent 70%)',
        filter: 'blur(60px)',
        pointerEvents: 'none',
      }} className="animate-pulse-glow" />

      <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 10 }}>
        {/* Top Tag Pill */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.4rem 1rem',
          borderRadius: 'var(--radius-full)',
          background: 'rgba(124, 58, 237, 0.12)',
          border: '1px solid rgba(124, 58, 237, 0.3)',
          fontSize: '0.85rem',
          fontWeight: 600,
          color: '#c084fc',
          marginBottom: '1.5rem',
        }}>
          <Wand2 size={16} />
          Next-Gen Generative & Visual Filter Engine
        </div>

        {/* Main Headline */}
        <h1 style={{
          fontSize: 'clamp(2.5rem, 5vw, 4.2rem)',
          lineHeight: 1.1,
          marginBottom: '1.2rem',
          fontWeight: 800,
          maxWidth: '900px',
          margin: '0 auto 1.2rem auto',
        }}>
          Visualize the Unseen through <br />
          <span className="gradient-text">Dream Lens Technology</span>
        </h1>

        {/* Subtitle */}
        <p style={{
          fontSize: '1.15rem',
          color: 'var(--text-muted)',
          maxWidth: '680px',
          margin: '0 auto 2.5rem auto',
          lineHeight: 1.6,
        }}>
          Transform creative prompts into photorealistic neural artwork with real-time lens adjustments, dynamic prism shaders, and studio controls.
        </p>

        {/* CTA Buttons */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '3.5rem' }}>
          <button id="hero-open-studio-btn" className="btn btn-primary" onClick={onOpenStudio} style={{ padding: '0.9rem 2rem', fontSize: '1rem' }}>
            <Sparkles size={18} />
            Launch Dream Studio
          </button>
          <button id="hero-explore-presets-btn" className="btn btn-secondary" onClick={onExplorePresets} style={{ padding: '0.9rem 2rem', fontSize: '1rem' }}>
            <Eye size={18} />
            Explore Style Lenses
          </button>
        </div>

        {/* Feature Highlights Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.5rem',
          maxWidth: '1000px',
          margin: '0 auto',
        }}>
          <div className="glass-panel" style={{ padding: '1.25rem', textAlign: 'left', display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(6, 182, 212, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent-cyan)'
            }}>
              <Zap size={22} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Sub-100ms Rendering</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Realtime visual filter synthesis</div>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '1.25rem', textAlign: 'left', display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(147, 51, 234, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent-purple)'
            }}>
              <Sparkles size={22} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>8K Ethereal Precision</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Photorealistic neural texture fidelity</div>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '1.25rem', textAlign: 'left', display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(236, 72, 153, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent-pink)'
            }}>
              <ShieldCheck size={22} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Full License Export</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Commercial & high-res downloads</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
