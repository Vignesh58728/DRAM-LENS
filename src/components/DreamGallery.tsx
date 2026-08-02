import React, { useState } from 'react';
import { Heart, Download, Copy, Check, Search, X, Sparkles, Filter } from 'lucide-react';

interface GalleryItem {
  id: string;
  title: string;
  category: 'cyberpunk' | 'ethereal' | 'portrait';
  url: string;
  prompt: string;
  likes: number;
  author: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Neon Odyssey Nexus',
    category: 'cyberpunk',
    url: '/images/dream_lens_cyberpunk_neon_1785643432974.png',
    prompt: 'Cyberpunk neon futuristic city with glowing holographic lenses, dreamy ethereal reflections, ultra-high resolution digital artwork',
    likes: 1420,
    author: '@nexus_creator'
  },
  {
    id: 'g2',
    title: 'Celestial Crystal Archipelago',
    category: 'ethereal',
    url: '/images/dream_lens_surreal_nature_1785643456631.png',
    prompt: 'Surreal floating islands with luminescent crystal trees and starry galaxy sky, dreamy photorealistic artistic masterpiece',
    likes: 2190,
    author: '@starlight_dreamer'
  },
  {
    id: 'g3',
    title: 'Chromatic Aura Spectrum',
    category: 'portrait',
    url: '/images/dream_lens_abstract_portrait_1785643470904.png',
    prompt: 'Futuristic portrait of a woman with glowing dream aura and iridescent glass prism reflections, hyperrealistic 8k art',
    likes: 3840,
    author: '@prism_artisan'
  },
  {
    id: 'g4',
    title: 'Ethereal Prism Floating Sanctuary',
    category: 'ethereal',
    url: '/images/dream_lens_surreal_nature_1785643456631.png',
    prompt: 'Volumetric glass trees under cosmic nebula lights, ethereal raytrace rendering, 8k resolution',
    likes: 980,
    author: '@nova_lens'
  },
  {
    id: 'g5',
    title: 'Cyber City Rain Reflections',
    category: 'cyberpunk',
    url: '/images/dream_lens_cyberpunk_neon_1785643432974.png',
    prompt: 'Futuristic skyscraper reflection in wet neon asphalt, anamorphic flare, octane render',
    likes: 1750,
    author: '@cyber_vision'
  },
  {
    id: 'g6',
    title: 'Quantum Iridescent Consciousness',
    category: 'portrait',
    url: '/images/dream_lens_abstract_portrait_1785643470904.png',
    prompt: 'Prismatic light dispersion portrait with neural holographic overlay, hyper-detailed render',
    likes: 2910,
    author: '@ethereal_synth'
  }
];

export const DreamGallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalItem, setActiveModalItem] = useState<GalleryItem | null>(null);
  const [likesMap, setLikesMap] = useState<Record<string, number>>({});
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.prompt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleToggleLike = (id: string, initialLikes: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const newLiked = new Set(likedIds);
    const currentLikes = likesMap[id] ?? initialLikes;

    if (newLiked.has(id)) {
      newLiked.delete(id);
      setLikesMap({ ...likesMap, [id]: currentLikes - 1 });
    } else {
      newLiked.add(id);
      setLikesMap({ ...likesMap, [id]: currentLikes + 1 });
    }
    setLikedIds(newLiked);
  };

  const handleCopyPrompt = (id: string, promptText: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    navigator.clipboard.writeText(promptText);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section className="container" style={{ padding: '2rem 1.5rem 4rem 1.5rem' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800 }}>Dream Showcase Gallery</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '600px', margin: '0.5rem auto 0 auto' }}>
          Explore photorealistic artworks rendered by the Dream Lens community.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel" style={{
        padding: '1rem 1.5rem',
        marginBottom: '2.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
      }}>
        {/* Category Pills */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {['all', 'cyberpunk', 'ethereal', 'portrait'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`btn ${selectedCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
              style={{
                borderRadius: 'var(--radius-full)',
                padding: '0.45rem 1rem',
                fontSize: '0.85rem',
                textTransform: 'capitalize'
              }}
            >
              {cat === 'all' && <Sparkles size={14} />}
              {cat === 'cyberpunk' && <Filter size={14} />}
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div style={{ position: 'relative', width: '100%', maxWidth: '300px' }}>
          <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
          <input
            type="text"
            placeholder="Search prompts or creators..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '0.55rem 1rem 0.55rem 2.4rem',
              borderRadius: 'var(--radius-full)',
              background: 'rgba(0,0,0,0.25)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-main)',
              fontSize: '0.88rem',
              outline: 'none'
            }}
          />
        </div>
      </div>

      {/* Gallery Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '1.75rem',
      }}>
        {filteredItems.map((item) => {
          const isLiked = likedIds.has(item.id);
          const currentLikes = likesMap[item.id] ?? item.likes;

          return (
            <div
              key={item.id}
              className="glass-panel"
              style={{
                overflow: 'hidden',
                borderRadius: 'var(--radius-lg)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              onClick={() => setActiveModalItem(item)}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-4px)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              <div style={{ position: 'relative', height: '240px', overflow: 'hidden' }}>
                <img
                  src={item.url}
                  alt={item.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(9,10,16,0.85) 0%, transparent 60%)',
                }} />

                <div style={{
                  position: 'absolute',
                  top: '0.8rem',
                  right: '0.8rem',
                  background: 'rgba(9,10,16,0.7)',
                  backdropFilter: 'blur(8px)',
                  padding: '0.3rem 0.7rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.75rem',
                  color: 'var(--accent-cyan)',
                  fontWeight: 600
                }}>
                  {item.category.toUpperCase()}
                </div>
              </div>

              <div style={{ padding: '1.25rem' }}>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.3rem' }}>{item.title}</h3>
                <div style={{ fontSize: '0.8rem', color: 'var(--accent-purple)', fontWeight: 600, marginBottom: '0.75rem' }}>
                  {item.author}
                </div>

                <p style={{
                  fontSize: '0.85rem',
                  color: 'var(--text-muted)',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                  marginBottom: '1rem',
                  lineHeight: 1.4
                }}>
                  "{item.prompt}"
                </p>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '0.75rem',
                  borderTop: '1px solid var(--border-subtle)',
                }}>
                  <button
                    onClick={(e) => handleToggleLike(item.id, item.likes, e)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: isLiked ? '#ef4444' : 'var(--text-muted)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    <Heart size={16} fill={isLiked ? '#ef4444' : 'none'} />
                    {currentLikes}
                  </button>

                  <button
                    onClick={(e) => handleCopyPrompt(item.id, item.prompt, e)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--text-muted)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      fontSize: '0.8rem',
                      cursor: 'pointer'
                    }}
                  >
                    {copiedId === item.id ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                    {copiedId === item.id ? 'Copied' : 'Prompt'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {activeModalItem && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 200,
          background: 'rgba(0,0,0,0.85)',
          backdropFilter: 'blur(16px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem',
        }}>
          <div className="glass-panel" style={{
            maxWidth: '900px',
            width: '100%',
            overflow: 'hidden',
            position: 'relative',
            background: 'var(--bg-main)',
            border: '1px solid var(--border-glow)'
          }}>
            <button
              onClick={() => setActiveModalItem(null)}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'rgba(0,0,0,0.6)',
                border: 'none',
                color: '#fff',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 10
              }}
            >
              <X size={20} />
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 0 }}>
              <div style={{ background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img src={activeModalItem.url} alt={activeModalItem.title} style={{ width: '100%', maxHeight: '600px', objectFit: 'contain' }} />
              </div>

              <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)', fontWeight: 600, marginBottom: '0.4rem' }}>
                    {activeModalItem.category.toUpperCase()} ARTWORK
                  </div>
                  <h3 style={{ fontSize: '1.6rem', marginBottom: '0.4rem', fontWeight: 800 }}>{activeModalItem.title}</h3>
                  <div style={{ fontSize: '0.9rem', color: 'var(--accent-purple)', fontWeight: 600, marginBottom: '1.5rem' }}>
                    Created by {activeModalItem.author}
                  </div>

                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>
                      Prompt Signature:
                    </label>
                    <div style={{
                      background: 'rgba(255,255,255,0.05)',
                      padding: '0.85rem',
                      borderRadius: 'var(--radius-md)',
                      fontSize: '0.9rem',
                      lineHeight: 1.5,
                      border: '1px solid var(--border-subtle)'
                    }}>
                      "{activeModalItem.prompt}"
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <button
                    className="btn btn-primary"
                    style={{ justifyContent: 'center' }}
                    onClick={() => {
                      const a = document.createElement('a');
                      a.href = activeModalItem.url;
                      a.download = `${activeModalItem.id}_dreamlens.png`;
                      a.click();
                    }}
                  >
                    <Download size={16} />
                    Download Full 8K Artwork
                  </button>
                  <button
                    className="btn btn-secondary"
                    style={{ justifyContent: 'center' }}
                    onClick={() => handleCopyPrompt(activeModalItem.id, activeModalItem.prompt)}
                  >
                    <Copy size={16} />
                    Copy Concept Prompt
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
