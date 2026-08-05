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

export const INITIAL_PORTFOLIO: PortfolioItem[] = [
  {
    id: 'p1',
    category: 'Maternity',
    title: 'Graceful Expectations',
    imageUrl: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=800&q=80',
    gridClass: 'aspect-[3/4] md:col-span-1 md:row-span-2'
  },
  {
    id: 'p2',
    category: 'Family',
    title: 'Heritage Legacy',
    imageUrl: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1200&q=80',
    gridClass: 'aspect-video md:col-span-2'
  },
  {
    id: 'p3',
    category: 'Artistic',
    title: 'The Divine Dance',
    imageUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=80',
    gridClass: 'aspect-video md:col-span-2'
  },
  {
    id: 'p4',
    category: 'Portrait',
    title: 'Festival of Lights',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    gridClass: 'aspect-[3/4] md:col-span-1'
  },
  {
    id: 'p5',
    category: 'Corporate',
    title: 'Executive Presence',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    gridClass: 'aspect-[3/4]'
  },
  {
    id: 'p6',
    category: 'Branding',
    title: 'Modern Professional',
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    gridClass: 'aspect-[3/4]'
  },
  {
    id: 'p7',
    category: 'Family',
    title: 'Generations United',
    imageUrl: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1200&q=80',
    gridClass: 'aspect-video md:col-span-2'
  },
  {
    id: 'p8',
    category: 'Kids',
    title: 'Garden Whimsy',
    imageUrl: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=800&q=80',
    gridClass: 'aspect-[3/4] md:col-span-1'
  },
  {
    id: 'p9',
    category: 'Artistic',
    title: 'Fluid Motion',
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    gridClass: 'aspect-[3/4]'
  }
];

const STORAGE_KEY_PORTFOLIO = 'dreamlenz_portfolio_photos_v1';
const STORAGE_KEY_SERVICES = 'dreamlenz_service_photos_v1';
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
    setIsLoading(false);
  };

  useEffect(() => {
    loadPhotos();

    const handleLocalEvent = () => loadPhotos();
    const handleStorageEvent = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY_PORTFOLIO || e.key === STORAGE_KEY_SERVICES) {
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

  const resetAll = async () => {
    resetPhotosToDefault();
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
    isLoading,
    addPhoto,
    updatePhoto,
    deletePhoto,
    updateServiceCover,
    resetAll
  };
}
