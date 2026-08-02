import React from 'react';
import { Layers, Globe, Share2, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer style={{
      background: 'rgba(9, 10, 16, 0.95)',
      borderTop: '1px solid var(--border-subtle)',
      padding: '3rem 0 2rem 0',
      marginTop: '4rem',
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2.5rem',
          marginBottom: '2.5rem',
        }}>
          {/* Column 1: Brand Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'var(--gradient-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Layers size={18} color="#ffffff" />
              </div>
              <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.25rem' }}>
                DREAM<span className="gradient-text">LENS</span>
              </div>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              The next-generation AI visual canvas & neural optics studio for artists, designers, and visionaries.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 style={{ fontSize: '0.95rem', marginBottom: '1rem', color: 'var(--text-main)' }}>Platform Capabilities</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              <li>Raytrace Optics Engine</li>
              <li>Neural Shaders & Filters</li>
              <li>Prompt Engineering AI</li>
              <li>8K Photoreal Exports</li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div>
            <h4 style={{ fontSize: '0.95rem', marginBottom: '1rem', color: 'var(--text-main)' }}>Resources & Docs</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              <li>API Integration Docs</li>
              <li>Model Specs & Benchmarks</li>
              <li>Community Presets</li>
              <li>Changelog & Status</li>
            </ul>
          </div>

          {/* Column 4: Socials & Status */}
          <div>
            <h4 style={{ fontSize: '0.95rem', marginBottom: '1rem', color: 'var(--text-main)' }}>Connect</h4>
            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
              <a href="#" className="btn btn-secondary btn-icon" style={{ width: '38px', height: '38px' }} title="Global Network">
                <Globe size={16} />
              </a>
              <a href="#" className="btn btn-secondary btn-icon" style={{ width: '38px', height: '38px' }} title="Share Studio">
                <Share2 size={16} />
              </a>
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', color: 'var(--accent-cyan)' }}>
              <Sparkles size={12} /> System Status: All Systems Operational
            </div>
          </div>
        </div>

        <div style={{
          paddingTop: '1.5rem',
          borderTop: '1px solid var(--border-subtle)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.8rem',
          color: 'var(--text-dim)'
        }}>
          <div>© 2026 Dream Lens AI Studio. All rights reserved.</div>
          <div>Crafted for high-performance React & Vite web applications.</div>
        </div>
      </div>
    </footer>
  );
};
