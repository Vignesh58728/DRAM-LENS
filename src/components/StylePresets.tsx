import React from 'react';
import { Sparkles, ArrowRight, Sun, Moon, Eye, Flame, Shield, Compass } from 'lucide-react';

interface StylePresetsProps {
  onSelectPreset: (presetName: string) => void;
}

const PRESETS = [
  {
    id: 'cyberpunk',
    name: 'Cyberpunk Neon',
    tagline: 'Vibrant magenta & cyan neon reflections with high-tech futuristic sheen',
    image: '/images/dream_lens_cyberpunk_neon_1785643432974.png',
    icon: Flame,
    color: 'var(--accent-pink)',
    filters: 'Contrast +40%, Saturation +50%, Hue Shift +30deg'
  },
  {
    id: 'crystal',
    name: 'Crystal Ethereal',
    tagline: 'Luminescent quartz reflections with soft dreamy prism aura',
    image: '/images/dream_lens_surreal_nature_1785643456631.png',
    icon: Sparkles,
    color: 'var(--accent-cyan)',
    filters: 'Brightness +20%, Prism Blur +2px, Saturation +30%'
  },
  {
    id: 'portrait',
    name: 'Prism Aura',
    tagline: 'Iridescent optical diffraction and hyperrealistic portrait highlights',
    image: '/images/dream_lens_abstract_portrait_1785643470904.png',
    icon: Eye,
    color: 'var(--accent-purple)',
    filters: 'Hue Shift +180deg, Saturation +60%, Vignette Enabled'
  },
  {
    id: 'cosmic',
    name: 'Deep Cosmic Raytrace',
    tagline: 'Ultra-deep space gradients with volumetric nebula illumination',
    image: '/images/dream_lens_surreal_nature_1785643456631.png',
    icon: Moon,
    color: '#818cf8',
    filters: 'Contrast +60%, Exposure -10%, Saturation +40%'
  },
  {
    id: 'golden',
    name: 'Golden Hour Prism',
    tagline: 'Warm golden sun flares with cinematic anamorphic light leaks',
    image: '/images/dream_lens_cyberpunk_neon_1785643432974.png',
    icon: Sun,
    color: 'var(--accent-amber)',
    filters: 'Sepia +35%, Exposure +15%, Brightness +10%'
  },
  {
    id: 'noir',
    name: 'Monochrome Noir',
    tagline: 'High-contrast dramatic shadows with silver gelatin grain',
    image: '/images/dream_lens_abstract_portrait_1785643470904.png',
    icon: Shield,
    color: '#94a3b8',
    filters: 'Saturation -100%, Contrast +70%, Sepia +10%'
  }
];

export const StylePresets: React.FC<StylePresetsProps> = ({ onSelectPreset }) => {
  return (
    <section className="container" style={{ padding: '2rem 1.5rem 4rem 1.5rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.4rem 1rem',
          borderRadius: 'var(--radius-full)',
          background: 'rgba(6, 182, 212, 0.1)',
          border: '1px solid rgba(6, 182, 212, 0.3)',
          color: 'var(--accent-cyan)',
          fontWeight: 600,
          fontSize: '0.85rem',
          marginBottom: '1rem',
        }}>
          <Compass size={16} />
          Curated Optics Engine
        </div>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800 }}>Explore Style Lenses</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '600px', margin: '0.5rem auto 0 auto' }}>
          Select pre-engineered optical lens profiles designed for instant visual aesthetic synthesis.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
        gap: '2rem'
      }}>
        {PRESET_LIST.map((preset) => {
          const IconComponent = preset.icon;
          return (
            <div
              key={preset.id}
              className="glass-panel"
              style={{
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                cursor: 'pointer',
                transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
              onClick={() => onSelectPreset(preset.name)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = `0 15px 35px ${preset.color}35`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
              }}
            >
              {/* Card Image Thumbnail */}
              <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                <img
                  src={preset.image}
                  alt={preset.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease',
                  }}
                />
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(9,10,16,0.9) 0%, transparent 60%)',
                }} />
                
                {/* Icon Badge */}
                <div style={{
                  position: 'absolute',
                  top: '1rem',
                  left: '1rem',
                  background: 'rgba(9, 10, 16, 0.75)',
                  backdropFilter: 'blur(10px)',
                  padding: '0.5rem',
                  borderRadius: 'var(--radius-md)',
                  color: preset.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid var(--border-subtle)',
                }}>
                  <IconComponent size={20} />
                </div>
              </div>

              {/* Card Details */}
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ fontSize: '1.3rem', marginBottom: '0.4rem', fontWeight: 700 }}>{preset.name}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '1rem' }}>
                    {preset.tagline}
                  </p>
                </div>

                <div>
                  <div style={{
                    fontSize: '0.75rem',
                    color: 'var(--text-dim)',
                    fontFamily: 'var(--font-mono)',
                    background: 'rgba(255,255,255,0.04)',
                    padding: '0.4rem 0.75rem',
                    borderRadius: 'var(--radius-sm)',
                    marginBottom: '1.2rem',
                    border: '1px solid var(--border-subtle)'
                  }}>
                    {preset.filters}
                  </div>

                  <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
                    Apply Lens Profile
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

const PRESET_LIST = PRESETS;
