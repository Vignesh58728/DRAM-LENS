import React, { useState } from 'react';
import { 
  Wand2, 
  Sliders, 
  Download, 
  Copy, 
  RotateCcw, 
  Maximize2, 
  Sparkles, 
  Check, 
  RefreshCw, 
  Eye, 
  Monitor, 
  Smartphone, 
  Square
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface DreamStudioProps {
  initialImage?: string;
}

const DEMO_IMAGES = [
  {
    id: 'cyberpunk',
    title: 'Cyberpunk Neon Lens',
    url: '/images/dream_lens_cyberpunk_neon_1785643432974.png',
    prompt: 'Cyberpunk neon futuristic city with glowing holographic lenses, dreamy ethereal reflections, ultra-high resolution digital artwork'
  },
  {
    id: 'nature',
    title: 'Surreal Crystal Islands',
    url: '/images/dream_lens_surreal_nature_1785643456631.png',
    prompt: 'Surreal floating islands with luminescent crystal trees and starry galaxy sky, dreamy photorealistic artistic masterpiece'
  },
  {
    id: 'portrait',
    title: 'Iridescent Glass Aura',
    url: '/images/dream_lens_abstract_portrait_1785643470904.png',
    prompt: 'Futuristic portrait of a woman with glowing dream aura and iridescent glass prism reflections, hyperrealistic 8k art'
  }
];

const PRESET_TAGS = ['Cyberpunk', 'Ethereal', 'Crystal Prism', 'Surrealism', 'Cinematic 8K', 'Neon Raytrace', 'Golden Hour'];

export const DreamStudio: React.FC<DreamStudioProps> = () => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [promptText, setPromptText] = useState(DEMO_IMAGES[0].prompt);
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '1:1' | '9:16' | '4:3'>('16:9');
  const [renderMode, setRenderMode] = useState<'draft' | 'raytrace' | 'ethereal'>('raytrace');
  
  // Realtime Filter Sliders
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(110);
  const [saturation, setSaturation] = useState(120);
  const [hueRotate, setHueRotate] = useState(0);
  const [blur, setBlur] = useState(0);
  const [sepia, setSepia] = useState(0);
  const [vignette, setVignette] = useState(false);

  // States
  const [isRendering, setIsRendering] = useState(false);
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  const currentImage = DEMO_IMAGES[selectedImageIndex];

  // Helper for applying AI prompt enhancement
  const handleEnhancePrompt = () => {
    const enhancements = [
      ', volumetric illumination, cinematic depth of field, 8k resolution octane render, masterwork quality',
      ', ethereal neon reflections, photorealistic refraction, raytraced glass shaders, pristine lighting',
      ', vivid chromatic aberration, unreal engine 5 render, hyper-detailed textures, magical aura'
    ];
    const randomEnhancement = enhancements[Math.floor(Math.random() * enhancements.length)];
    if (!promptText.includes('octane render') && !promptText.includes('volumetric')) {
      setPromptText(prev => prev + randomEnhancement);
    }
  };

  const handleRandomize = () => {
    const nextIdx = (selectedImageIndex + 1) % DEMO_IMAGES.length;
    setSelectedImageIndex(nextIdx);
    setPromptText(DEMO_IMAGES[nextIdx].prompt);
    // Trigger subtle lens shift
    setHueRotate((Math.random() * 60 - 30 + 360) % 360);
  };

  const handleResetFilters = () => {
    setBrightness(100);
    setContrast(110);
    setSaturation(120);
    setHueRotate(0);
    setBlur(0);
    setSepia(0);
    setVignette(false);
  };

  const handleRenderDream = () => {
    setIsRendering(true);
    setTimeout(() => {
      setIsRendering(false);
      try {
        confetti({
          particleCount: 50,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        console.log('Confetti triggered', e);
      }
    }, 800);
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(promptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      // Initiate direct download link
      const link = document.createElement('a');
      link.href = currentImage.url;
      link.download = `dream_lens_${currentImage.id}_artwork.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }, 1200);
  };

  // Compute CSS filter string dynamically
  const computedFilterString = `
    brightness(${brightness}%)
    contrast(${contrast}%)
    saturate(${saturation}%)
    hue-rotate(${hueRotate}deg)
    blur(${blur}px)
    sepia(${sepia}%)
  `.trim();

  // Aspect ratio helper
  const getAspectRatioStyle = () => {
    switch (aspectRatio) {
      case '1:1': return '1 / 1';
      case '9:16': return '9 / 16';
      case '4:3': return '4 / 3';
      case '16:9': default: return '16 / 9';
    }
  };

  return (
    <section className="container" style={{ padding: '2rem 1.5rem 4rem 1.5rem' }}>
      {/* Studio Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '2rem',
        flexWrap: 'wrap',
        gap: '1rem',
      }}>
        <div>
          <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Dream Canvas Studio</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Adjust neural lens controls and realtime shaders to bring your imagination to life.
          </p>
        </div>

        {/* Source Image Selector Pills */}
        <div style={{ display: 'flex', gap: '0.5rem', background: 'var(--bg-glass)', padding: '0.4rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-subtle)' }}>
          {DEMO_IMAGES.map((img, idx) => (
            <button
              key={img.id}
              onClick={() => {
                setSelectedImageIndex(idx);
                setPromptText(img.prompt);
              }}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: 'var(--radius-full)',
                border: 'none',
                background: selectedImageIndex === idx ? 'var(--gradient-primary)' : 'transparent',
                color: selectedImageIndex === idx ? '#fff' : 'var(--text-muted)',
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              {img.title}
            </button>
          ))}
        </div>
      </div>

      {/* Main Studio Workbench Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(320px, 1fr) 360px',
        gap: '2rem',
        alignItems: 'start',
      }}>

        {/* LEFT COLUMN: Canvas & Prompt Control */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Main Visual Display Canvas */}
          <div className="glass-panel" style={{
            position: 'relative',
            overflow: 'hidden',
            padding: '1.25rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            {/* Top Canvas Bar Controls */}
            <div style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1rem',
              fontSize: '0.85rem',
              color: 'var(--text-muted)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, color: 'var(--accent-cyan)' }}>
                <Eye size={16} />
                Live Render Output — {aspectRatio}
              </div>

              {/* Aspect Ratio Switchers */}
              <div style={{ display: 'flex', gap: '0.3rem' }}>
                <button
                  className={`btn-icon ${aspectRatio === '16:9' ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ width: '32px', height: '32px' }}
                  onClick={() => setAspectRatio('16:9')}
                  title="16:9 Widescreen"
                >
                  <Monitor size={14} />
                </button>
                <button
                  className={`btn-icon ${aspectRatio === '1:1' ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ width: '32px', height: '32px' }}
                  onClick={() => setAspectRatio('1:1')}
                  title="1:1 Square"
                >
                  <Square size={14} />
                </button>
                <button
                  className={`btn-icon ${aspectRatio === '9:16' ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ width: '32px', height: '32px' }}
                  onClick={() => setAspectRatio('9:16')}
                  title="9:16 Portrait"
                >
                  <Smartphone size={14} />
                </button>
                <button
                  className={`btn-icon ${fullscreen ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ width: '32px', height: '32px' }}
                  onClick={() => setFullscreen(!fullscreen)}
                  title="Toggle Full View"
                >
                  <Maximize2 size={14} />
                </button>
              </div>
            </div>

            {/* Canvas View Frame */}
            <div style={{
              width: '100%',
              maxWidth: fullscreen ? '100%' : '800px',
              aspectRatio: getAspectRatioStyle(),
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              position: 'relative',
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
              background: '#000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            }}>
              {/* Image element with dynamic CSS filter */}
              <img
                src={currentImage.url}
                alt={currentImage.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: computedFilterString,
                  transition: 'filter 0.15s ease-out, transform 0.4s ease',
                  transform: isRendering ? 'scale(1.04)' : 'scale(1)',
                  opacity: isRendering ? 0.6 : 1,
                }}
              />

              {/* Optional Vignette overlay */}
              {vignette && (
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  pointerEvents: 'none',
                  background: 'radial-gradient(circle, transparent 40%, rgba(0,0,0,0.85) 100%)',
                }} />
              )}

              {/* Rendering indicator overlay */}
              {isRendering && (
                <div style={{
                  position: 'absolute',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.75rem',
                  color: '#fff',
                  background: 'rgba(0,0,0,0.65)',
                  padding: '1.5rem 2.5rem',
                  borderRadius: 'var(--radius-lg)',
                  backdropFilter: 'blur(12px)',
                }}>
                  <RefreshCw className="animate-spin" size={32} color="var(--accent-cyan)" />
                  <div style={{ fontWeight: 700, fontFamily: 'var(--font-heading)' }}>Synthesizing Raytrace Shaders...</div>
                </div>
              )}

              {/* Badge overlay */}
              <div style={{
                position: 'absolute',
                bottom: '1rem',
                left: '1rem',
                background: 'rgba(9, 10, 16, 0.75)',
                backdropFilter: 'blur(10px)',
                padding: '0.4rem 0.8rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.75rem',
                fontWeight: 600,
                color: '#e2e8f0',
                border: '1px solid var(--border-subtle)'
              }}>
                Mode: {renderMode.toUpperCase()} | Lens Filter Active
              </div>
            </div>

            {/* Action Toolbar underneath Canvas */}
            <div style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: '1.25rem',
              flexWrap: 'wrap',
              gap: '0.75rem',
            }}>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button id="render-dream-btn" className="btn btn-primary" onClick={handleRenderDream} disabled={isRendering}>
                  <Sparkles size={16} />
                  {isRendering ? 'Rendering...' : 'Re-render Raytrace'}
                </button>
                <button id="reset-filters-btn" className="btn btn-secondary" onClick={handleResetFilters}>
                  <RotateCcw size={16} />
                  Reset Filters
                </button>
              </div>

              <button id="download-canvas-btn" className="btn btn-secondary" onClick={handleDownload} disabled={downloading}>
                <Download size={16} />
                {downloading ? 'Preparing 8K PNG...' : 'Download Canvas'}
              </button>
            </div>
          </div>

          {/* Prompt Engineering Card */}
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '0.75rem'
            }}>
              <label style={{ fontWeight: 700, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Wand2 size={18} color="var(--accent-purple)" />
                Prompt Engineering & Concept Prompt
              </label>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button className="btn btn-secondary" onClick={handleEnhancePrompt} style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
                  <Sparkles size={14} color="var(--accent-cyan)" />
                  AI Enhance
                </button>
                <button className="btn btn-secondary" onClick={handleRandomize} style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
                  <RefreshCw size={14} />
                  Shuffle Image
                </button>
              </div>
            </div>

            {/* Textarea */}
            <div style={{ position: 'relative', marginBottom: '1rem' }}>
              <textarea
                value={promptText}
                onChange={(e) => setPromptText(e.target.value)}
                rows={3}
                style={{
                  width: '100%',
                  background: 'rgba(0,0,0,0.3)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.85rem',
                  color: 'var(--text-main)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.95rem',
                  resize: 'none',
                  outline: 'none',
                }}
              />
              <button
                onClick={handleCopyPrompt}
                style={{
                  position: 'absolute',
                  right: '10px',
                  bottom: '12px',
                  background: 'rgba(255,255,255,0.1)',
                  border: 'none',
                  borderRadius: '6px',
                  color: 'var(--text-muted)',
                  padding: '0.35rem 0.6rem',
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                }}
              >
                {copied ? <Check size={12} color="#10b981" /> : <Copy size={12} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            {/* Preset Tags */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)', fontWeight: 600 }}>Quick Style Modifiers:</span>
              {PRESET_TAGS.map((tag) => (
                <button
                  key={tag}
                  onClick={() => {
                    if (!promptText.includes(tag)) {
                      setPromptText(prev => prev + `, ${tag.toLowerCase()}`);
                    }
                  }}
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-full)',
                    padding: '0.25rem 0.75rem',
                    fontSize: '0.78rem',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--accent-cyan)')}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border-subtle)')}
                >
                  + {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Realtime Lens Controls Panel */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sliders size={20} color="var(--accent-cyan)" />
              Lens Shaders & Filters
            </h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--accent-purple)', fontWeight: 600 }}>REALTIME</span>
          </div>

          {/* Render Mode Selectors */}
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>
              Raytrace Pipeline Mode
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
              <button
                className={`btn ${renderMode === 'draft' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '0.5rem', fontSize: '0.8rem', justifyContent: 'center' }}
                onClick={() => setRenderMode('draft')}
              >
                Draft
              </button>
              <button
                className={`btn ${renderMode === 'raytrace' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '0.5rem', fontSize: '0.8rem', justifyContent: 'center' }}
                onClick={() => setRenderMode('raytrace')}
              >
                Photoreal
              </button>
              <button
                className={`btn ${renderMode === 'ethereal' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '0.5rem', fontSize: '0.8rem', justifyContent: 'center' }}
                onClick={() => setRenderMode('ethereal')}
              >
                Ethereal
              </button>
            </div>
          </div>

          {/* Slider 1: Brightness */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
              <span style={{ fontWeight: 600 }}>Exposure / Brightness</span>
              <span style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}>{brightness}%</span>
            </div>
            <input
              type="range"
              min="50"
              max="160"
              value={brightness}
              onChange={(e) => setBrightness(Number(e.target.value))}
            />
          </div>

          {/* Slider 2: Contrast */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
              <span style={{ fontWeight: 600 }}>Neural Contrast</span>
              <span style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}>{contrast}%</span>
            </div>
            <input
              type="range"
              min="50"
              max="180"
              value={contrast}
              onChange={(e) => setContrast(Number(e.target.value))}
            />
          </div>

          {/* Slider 3: Saturation */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
              <span style={{ fontWeight: 600 }}>Color Saturation</span>
              <span style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}>{saturation}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="220"
              value={saturation}
              onChange={(e) => setSaturation(Number(e.target.value))}
            />
          </div>

          {/* Slider 4: Prism Hue Shift */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
              <span style={{ fontWeight: 600 }}>Prism Hue Shift</span>
              <span style={{ color: 'var(--accent-purple)', fontFamily: 'var(--font-mono)' }}>{hueRotate}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="360"
              value={hueRotate}
              onChange={(e) => setHueRotate(Number(e.target.value))}
            />
          </div>

          {/* Slider 5: Prism Blur */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
              <span style={{ fontWeight: 600 }}>Dream Prism Blur</span>
              <span style={{ color: 'var(--accent-purple)', fontFamily: 'var(--font-mono)' }}>{blur}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="8"
              step="0.5"
              value={blur}
              onChange={(e) => setBlur(Number(e.target.value))}
            />
          </div>

          {/* Slider 6: Vintage Sepia */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
              <span style={{ fontWeight: 600 }}>Vintage Film Sepia</span>
              <span style={{ color: 'var(--accent-amber)', fontFamily: 'var(--font-mono)' }}>{sepia}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={sepia}
              onChange={(e) => setSepia(Number(e.target.value))}
            />
          </div>

          {/* Vignette Toggle Switch */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '0.5rem',
            borderTop: '1px solid var(--border-subtle)',
          }}>
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>Lens Vignette Effect</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Darkens canvas outer border</div>
            </div>

            <button
              onClick={() => setVignette(!vignette)}
              style={{
                width: '46px',
                height: '24px',
                borderRadius: '12px',
                background: vignette ? 'var(--gradient-primary)' : 'rgba(255,255,255,0.15)',
                border: 'none',
                cursor: 'pointer',
                position: 'relative',
                transition: 'all 0.3s ease',
              }}
            >
              <div style={{
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                background: '#ffffff',
                position: 'absolute',
                top: '3px',
                left: vignette ? '25px' : '3px',
                transition: 'all 0.3s ease',
              }} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
