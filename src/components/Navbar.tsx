import React from 'react';
import { Sparkles, Compass, Sliders, Image as ImageIcon, Moon, Sun, Layers } from 'lucide-react';

interface NavbarProps {
  activeTab: 'studio' | 'presets' | 'gallery';
  setActiveTab: (tab: 'studio' | 'presets' | 'gallery') => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, theme, toggleTheme }) => {
  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'var(--bg-glass)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--border-subtle)',
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '76px',
      }}>
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('studio')}
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}
          id="brand-logo"
        >
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'var(--gradient-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-glow)',
            position: 'relative',
          }}>
            <Layers size={22} color="#ffffff" />
          </div>
          <div>
            <div style={{ 
              fontFamily: 'var(--font-heading)', 
              fontWeight: 800, 
              fontSize: '1.4rem', 
              letterSpacing: '-0.03em',
              lineHeight: 1.1 
            }}>
              DREAM<span className="gradient-text">LENS</span>
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--accent-cyan)', fontWeight: 600, letterSpacing: '0.1em' }}>
              AI VISUAL CANVAS
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button 
            id="nav-studio-btn"
            className={`btn ${activeTab === 'studio' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('studio')}
            style={{ borderRadius: 'var(--radius-full)', padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}
          >
            <Sliders size={16} />
            Dream Studio
          </button>
          <button 
            id="nav-presets-btn"
            className={`btn ${activeTab === 'presets' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('presets')}
            style={{ borderRadius: 'var(--radius-full)', padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}
          >
            <Compass size={16} />
            Style Lenses
          </button>
          <button 
            id="nav-gallery-btn"
            className={`btn ${activeTab === 'gallery' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('gallery')}
            style={{ borderRadius: 'var(--radius-full)', padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}
          >
            <ImageIcon size={16} />
            Dream Gallery
          </button>
        </nav>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.35rem 0.8rem',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(6, 182, 212, 0.1)',
            border: '1px solid rgba(6, 182, 212, 0.3)',
            fontSize: '0.8rem',
            color: 'var(--accent-cyan)',
            fontWeight: 600
          }}>
            <Sparkles size={14} />
            v2.4 Raytrace Engine
          </div>

          <button 
            id="theme-toggle-btn"
            className="btn btn-secondary btn-icon"
            onClick={toggleTheme}
            title="Toggle Light/Dark Theme"
          >
            {theme === 'dark' ? <Sun size={18} color="#f59e0b" /> : <Moon size={18} color="#9333ea" />}
          </button>
        </div>
      </div>
    </header>
  );
};
