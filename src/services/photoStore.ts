import { useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from './supabaseClient';

export interface PortfolioItem {
  id: string;
  category: 'Family' | 'Maternity' | 'Kids' | 'Corporate' | 'Artistic' | 'Portrait' | 'Branding' | 'Wedding' | 'Outdoor' | 'All';
  title: string;
  imageUrl?: string;
  gridClass?: string;
  description?: string;
  createdAt?: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
}

export interface BlogPostItem {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  readMoreUrl?: string;
}

export interface InquiryItem {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  service: string;
  eventDate: string;
  message: string;
  consent: boolean;
  createdAt: number;
}

export const INITIAL_BLOG_POSTS: BlogPostItem[] = [
  {
    id: 'b1',
    title: "Preserving Family Memories That Last Forever",
    description: "Family is the most beautiful part of life, filled with love, emotions, laughter, and unforgettable memories. As children grow, family bonds evolve, and those precious moments become memories that we want to cherish forever. Professional photography helps preserve these emotions and creates timeless photographs that can be enjoyed by future generations.",
    imageUrl: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800&q=80',
    readMoreUrl: '#contact'
  },
  {
    id: 'b2',
    title: "Anusha & Ram's Engagement Photography at The Residency Towers - A Grand Celebration Captured by DreamLenz",
    description: "Engagement ceremonies are filled with excitement, emotion, and beautiful first moments as a couple steps into their wedding journey. Recently, DreamLenz Wedding Saga had the privilege of capturing Anusha & Ram's engagement ceremony at the elegant The Residency Towers, T. Nagar, Chennai.",
    imageUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
    readMoreUrl: '#contact'
  },
  {
    id: 'b3',
    title: "Why Every Family Should Have an Annual Family Portrait Photoshoot",
    description: "Life moves quickly, but the memories you create with your family deserve to last forever. Every year brings new experiences, milestones, and precious moments that shape your family's story. While smartphones make it easy to capture everyday moments, professional family portraits preserve those memories with timeless beauty and exceptional quality.",
    imageUrl: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=800&q=80',
    readMoreUrl: '#contact'
  }
];

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'wedding',
    title: 'WEDDING SHOOT',
    description: 'Cinematic candid & traditional wedding coverage capturing timeless memories.',
    imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'indoor',
    title: 'INDOOR SHOOT',
    description: 'Controlled studio lighting, creative backdrops & modern portrait aesthetics.',
    imageUrl: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'prewedding',
    title: 'PREWEDDING SHOOT',
    description: 'Romantic couples storytelling at breathtaking outdoor and resort locations.',
    imageUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'baby',
    title: 'BABY SHOOT',
    description: 'Cute newborn & milestone portraits crafted with gentle care and soft props.',
    imageUrl: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'videography',
    title: 'VIDEOGRAPHY',
    description: '4K cinematic wedding films, drone aerials & emotional highlight edits.',
    imageUrl: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'outdoor',
    title: 'OUTDOOR SHOOT',
    description: 'Golden hour natural lighting amidst scenic nature landscapes & architecture.',
    imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'passion',
    title: 'PASSION SHOOT',
    description: 'Editorial fashion portfolios, creative artistic themes & model headshots.',
    imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'earpiercing',
    title: 'EAR PIERCING SHOOT',
    description: 'Precious traditional family ceremony portraits & candid cultural rituals.',
    imageUrl: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'birthday',
    title: 'BIRTHDAY SHOOT',
    description: 'Vibrant party celebrations, theme decorations & joyful cake smash memories.',
    imageUrl: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80'
  }
];

export const INITIAL_PORTFOLIO: PortfolioItem[] = [];

const STORAGE_KEY_PORTFOLIO = 'dreamlenz_portfolio_photos_v2';
const STORAGE_KEY_SERVICES = 'dreamlenz_service_photos_v1';
const STORAGE_KEY_BLOGS = 'dreamlenz_blog_posts_v1';
const STORAGE_KEY_INQUIRIES = 'dreamlenz_inquiries_v1';
const STORAGE_KEY_ADMIN_PASS = 'dreamlenz_admin_password_v1';
const CHANNEL_NAME = 'dreamlenz_photos_sync_channel';

let syncChannel: BroadcastChannel | null = null;
if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
  try {
    syncChannel = new BroadcastChannel(CHANNEL_NAME);
  } catch (e) {
    console.warn('BroadcastChannel not supported in this environment', e);
  }
}

export function getStoredPortfolio(): PortfolioItem[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY_PORTFOLIO);
    if (data) {
      return JSON.parse(data);
    }
  } catch (err) {
    console.error('Failed to load portfolio photos from local storage:', err);
  }
  return INITIAL_PORTFOLIO;
}

export function getStoredServices(): ServiceItem[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY_SERVICES);
    if (data) {
      return JSON.parse(data);
    }
  } catch (err) {
    console.error('Failed to load service photos from local storage:', err);
  }
  return INITIAL_SERVICES;
}

export function getStoredBlogPosts(): BlogPostItem[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY_BLOGS);
    if (data) {
      return JSON.parse(data);
    }
  } catch (err) {
    console.error('Failed to load blog posts from local storage:', err);
  }
  return INITIAL_BLOG_POSTS;
}

export function getStoredInquiries(): InquiryItem[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY_INQUIRIES);
    if (data) {
      return JSON.parse(data);
    }
  } catch (err) {
    console.error('Failed to load inquiries from local storage:', err);
  }
  return [];
}

export function saveInquiry(inquiry: Omit<InquiryItem, 'id' | 'createdAt'>): InquiryItem {
  const newItem: InquiryItem = {
    ...inquiry,
    id: 'inq_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
    createdAt: Date.now()
  };
  const list = getStoredInquiries();
  const updated = [newItem, ...list];
  try {
    localStorage.setItem(STORAGE_KEY_INQUIRIES, JSON.stringify(updated));
    notifySync();
  } catch (err) {
    console.error('Failed to save inquiry:', err);
  }
  return newItem;
}

export function deleteInquiry(id: string): void {
  const list = getStoredInquiries();
  const updated = list.filter(i => i.id !== id);
  try {
    localStorage.setItem(STORAGE_KEY_INQUIRIES, JSON.stringify(updated));
    notifySync();
  } catch (err) {
    console.error('Failed to delete inquiry:', err);
  }
}

export function savePortfolio(items: PortfolioItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_PORTFOLIO, JSON.stringify(items));
    notifySync();
  } catch (err) {
    console.error('Failed to save portfolio photos to local storage:', err);
  }
}

export function saveServices(services: ServiceItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_SERVICES, JSON.stringify(services));
    notifySync();
  } catch (err) {
    console.error('Failed to save service photos to local storage:', err);
  }
}

export function saveBlogPosts(blogs: BlogPostItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_BLOGS, JSON.stringify(blogs));
    notifySync();
  } catch (err) {
    console.error('Failed to save blog posts to local storage:', err);
  }
}

function notifySync() {
  if (syncChannel) {
    syncChannel.postMessage({ type: 'PHOTOS_UPDATED', timestamp: Date.now() });
  }
  window.dispatchEvent(new Event('dreamlenz_photos_changed'));
}

export function verifyAdminPassword(pass: string): boolean {
  const stored = localStorage.getItem(STORAGE_KEY_ADMIN_PASS) || 'admin123';
  return pass === stored;
}

export function setAdminPassword(newPass: string): void {
  localStorage.setItem(STORAGE_KEY_ADMIN_PASS, newPass);
}

export function resetPhotosToDefault(): void {
  localStorage.removeItem(STORAGE_KEY_PORTFOLIO);
  localStorage.removeItem(STORAGE_KEY_SERVICES);
  notifySync();
}

// Upload Base64 image to Supabase Storage bucket 'portfolio-photos'
async function processImageUrl(dataUrl?: string, titleName: string = 'photo'): Promise<string> {
  if (!dataUrl) return '';
  if (!isSupabaseConfigured() || !dataUrl.startsWith('data:')) {
    return dataUrl;
  }
  try {
    const res = await fetch(dataUrl);
    const blob = await res.blob();
    const sanitizedTitle = titleName.toLowerCase().replace(/[^a-z0-9]/g, '_');
    const filePath = `uploads/${Date.now()}_${sanitizedTitle}.png`;
    
    const { error: uploadErr } = await supabase.storage
      .from('portfolio-photos')
      .upload(filePath, blob, { contentType: blob.type, upsert: true });

    if (uploadErr) {
      console.warn('Supabase storage upload fallback to dataURL:', uploadErr.message);
      return dataUrl;
    }

    const { data: publicUrlData } = supabase.storage
      .from('portfolio-photos')
      .getPublicUrl(filePath);

    return publicUrlData.publicUrl || dataUrl;
  } catch (err) {
    console.error('Error uploading file to Supabase storage:', err);
    return dataUrl;
  }
}

// React custom hook for live real-time Supabase + Local synchronization
export function usePhotoStore() {
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(getStoredPortfolio());
  const [services, setServices] = useState<ServiceItem[]>(getStoredServices());
  const [blogPosts, setBlogPosts] = useState<BlogPostItem[]>(getStoredBlogPosts());
  const [inquiries, setInquiries] = useState<InquiryItem[]>(getStoredInquiries());
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const loadPhotos = async () => {
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase
          .from('portfolio_items')
          .select('*')
          .order('created_at', { ascending: false });

        if (!error && data && data.length > 0) {
          const supabasePortfolio: PortfolioItem[] = data.map((item: any) => ({
            id: item.id,
            title: item.title,
            category: item.category,
            imageUrl: item.image_url,
            gridClass: item.grid_class,
            description: item.description,
            createdAt: item.created_at ? new Date(item.created_at).getTime() : Date.now()
          }));
          setPortfolio(supabasePortfolio);
          savePortfolio(supabasePortfolio);
          setIsLoading(false);
          return;
        }
      } catch (err) {
        console.warn('Supabase portfolio query failed, using local storage fallback', err);
      }
    }

    // LocalStorage Fallback
    setPortfolio(getStoredPortfolio());
    setServices(getStoredServices());
    setBlogPosts(getStoredBlogPosts());
    setInquiries(getStoredInquiries());
    setIsLoading(false);
  };

  useEffect(() => {
    loadPhotos();

    const handleLocalEvent = () => loadPhotos();
    const handleStorageEvent = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY_PORTFOLIO || e.key === STORAGE_KEY_SERVICES || e.key === STORAGE_KEY_BLOGS || e.key === STORAGE_KEY_INQUIRIES) {
        loadPhotos();
      }
    };

    window.addEventListener('dreamlenz_photos_changed', handleLocalEvent);
    window.addEventListener('storage', handleStorageEvent);

    let supabaseChannel: ReturnType<typeof supabase.channel> | null = null;
    if (isSupabaseConfigured()) {
      supabaseChannel = supabase
        .channel('public:portfolio_items')
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'portfolio_items' },
          () => {
            loadPhotos();
          }
        )
        .subscribe();
    }

    if (syncChannel) {
      const handleChannelMsg = (event: MessageEvent) => {
        if (event.data?.type === 'PHOTOS_UPDATED') {
          loadPhotos();
        }
      };
      syncChannel.addEventListener('message', handleChannelMsg);
      return () => {
        window.removeEventListener('dreamlenz_photos_changed', handleLocalEvent);
        window.removeEventListener('storage', handleStorageEvent);
        syncChannel?.removeEventListener('message', handleChannelMsg);
        if (supabaseChannel) supabase.removeChannel(supabaseChannel);
      };
    }

    return () => {
      window.removeEventListener('dreamlenz_photos_changed', handleLocalEvent);
      window.removeEventListener('storage', handleStorageEvent);
      if (supabaseChannel) supabase.removeChannel(supabaseChannel);
    };
  }, []);

  const addPhoto = async (photo: Omit<PortfolioItem, 'id'>) => {
    const generatedId = 'photo_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7);
    const finalImageUrl = await processImageUrl(photo.imageUrl, photo.title);

    const newItem: PortfolioItem = {
      ...photo,
      id: generatedId,
      imageUrl: finalImageUrl,
      createdAt: Date.now()
    };

    const updated = [newItem, ...portfolio];
    setPortfolio(updated);
    savePortfolio(updated);

    if (isSupabaseConfigured()) {
      try {
        await supabase.from('portfolio_items').insert({
          id: generatedId,
          title: photo.title,
          category: photo.category,
          image_url: finalImageUrl,
          grid_class: photo.gridClass || '',
          description: photo.description || ''
        });
      } catch (e) {
        console.error('Failed inserting photo to Supabase:', e);
      }
    }
  };

  const updatePhoto = async (id: string, updatedFields: Partial<PortfolioItem>) => {
    let finalUrl = updatedFields.imageUrl;
    if (finalUrl && finalUrl.startsWith('data:')) {
      finalUrl = await processImageUrl(finalUrl, updatedFields.title || 'photo');
    }

    const fieldsToSave = { ...updatedFields };
    if (finalUrl) fieldsToSave.imageUrl = finalUrl;

    const updated = portfolio.map((item) => (item.id === id ? { ...item, ...fieldsToSave } : item));
    setPortfolio(updated);
    savePortfolio(updated);

    if (isSupabaseConfigured()) {
      try {
        const payload: any = {};
        if (updatedFields.title) payload.title = updatedFields.title;
        if (updatedFields.category) payload.category = updatedFields.category;
        if (finalUrl) payload.image_url = finalUrl;
        if (updatedFields.gridClass) payload.grid_class = updatedFields.gridClass;

        await supabase.from('portfolio_items').update(payload).eq('id', id);
      } catch (e) {
        console.error('Failed updating photo in Supabase:', e);
      }
    }
  };

  const deletePhoto = async (id: string) => {
    const updated = portfolio.filter((item) => item.id !== id);
    setPortfolio(updated);
    savePortfolio(updated);

    if (isSupabaseConfigured()) {
      try {
        await supabase.from('portfolio_items').delete().eq('id', id);
      } catch (e) {
        console.error('Failed deleting photo from Supabase:', e);
      }
    }
  };

  const updateServiceCover = (serviceId: string, imageUrl: string) => {
    const updated = services.map((srv) => (srv.id === serviceId ? { ...srv, imageUrl } : srv));
    setServices(updated);
    saveServices(updated);
  };

  const updateBlogPostCover = (blogId: string, imageUrl: string) => {
    const updated = blogPosts.map((blog) => (blog.id === blogId ? { ...blog, imageUrl } : blog));
    setBlogPosts(updated);
    saveBlogPosts(updated);
  };

  const addInquiry = (inquiryData: Omit<InquiryItem, 'id' | 'createdAt'>) => {
    const created = saveInquiry(inquiryData);
    setInquiries(getStoredInquiries());
    return created;
  };

  const removeInquiry = (id: string) => {
    deleteInquiry(id);
    setInquiries(getStoredInquiries());
  };

  const resetAll = async () => {
    resetPhotosToDefault();
    localStorage.removeItem(STORAGE_KEY_BLOGS);
    localStorage.removeItem(STORAGE_KEY_INQUIRIES);
    setInquiries([]);
    if (isSupabaseConfigured()) {
      try {
        await supabase.from('portfolio_items').delete().neq('id', '0');
      } catch (e) {
        console.error('Failed resetting Supabase items:', e);
      }
    }
  };

  return {
    portfolio,
    services,
    blogPosts,
    inquiries,
    isLoading,
    addPhoto,
    updatePhoto,
    deletePhoto,
    updateServiceCover,
    updateBlogPostCover,
    addInquiry,
    removeInquiry,
    resetAll
  };
}
