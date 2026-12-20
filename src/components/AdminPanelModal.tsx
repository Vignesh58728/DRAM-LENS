import React, { useState, useRef } from 'react';
import { type PortfolioItem, type ServiceItem, type BlogPostItem, type InquiryItem, verifyAdminPassword, setAdminPassword } from '../services/photoStore';

interface AdminPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  portfolio: PortfolioItem[];
  services: ServiceItem[];
  blogPosts?: BlogPostItem[];
  inquiries?: InquiryItem[];
  onAddPhoto: (photo: Omit<PortfolioItem, 'id'>) => void;
  onUpdatePhoto: (id: string, updatedFields: Partial<PortfolioItem>) => void;
  onDeletePhoto: (id: string) => void;
  onUpdateServiceCover: (serviceId: string, imageUrl: string) => void;
  onUpdateBlogPostCover?: (blogId: string, imageUrl: string) => void;
  onDeleteInquiry?: (id: string) => void;
  onResetAll: () => void;
}

export const AdminPanelModal: React.FC<AdminPanelModalProps> = ({
  isOpen,
  onClose,
  portfolio,
  services,
  blogPosts = [],
  inquiries = [],
  onAddPhoto,
  onUpdatePhoto,
  onDeletePhoto,
  onUpdateServiceCover,
  onUpdateBlogPostCover,
  onDeleteInquiry,
  onResetAll
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'portfolio' | 'services' | 'blogs' | 'inquiries' | 'settings'>('portfolio');

  // Form states for adding photo
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<PortfolioItem['category']>('Wedding');
  const [newGridClass, setNewGridClass] = useState<string>('aspect-[3/4] md:col-span-1');
  const [newImageUrl, setNewImageUrl] = useState<string>('');
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Edit item state
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);

  // New password state
  const [newAdminPass, setNewAdminPass] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const editFileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyAdminPassword(passwordInput)) {
      setIsAuthenticated(true);
      setAuthError('');
      showToast('Admin access granted!');
    } else {
      setAuthError('Incorrect Password! (Default: admin123)');
    }
  };

  const compressImageFile = (file: File, maxDim = 1600, quality = 0.82): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width >= height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(event.target?.result as string);
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL('image/webp', quality);
          resolve(compressed.startsWith('data:image/webp') ? compressed : canvas.toDataURL('image/jpeg', quality));
        };
        img.onerror = () => reject(new Error('Failed to decode image'));
        img.src = event.target?.result as string;
      };
      reader.onerror = () => reject(new Error('Failed to read image file'));
      reader.readAsDataURL(file);
    });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, isEdit: boolean = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 15 * 1024 * 1024) {
      alert('File size is larger than 15MB. Please choose a smaller image.');
      return;
    }

    setIsUploading(true);
    try {
      const dataUrl = await compressImageFile(file);
      if (isEdit && editingItem) {
        setEditingItem({ ...editingItem, imageUrl: dataUrl });
      } else {
        setNewImageUrl(dataUrl);
      }
      showToast('Image compressed & uploaded successfully!');
    } catch {
      alert('Failed to process image file.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleServiceFileUpload = async (serviceId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const dataUrl = await compressImageFile(file, 1200, 0.8);
      onUpdateServiceCover(serviceId, dataUrl);
      showToast('Service cover photo updated!');
    } catch {
      alert('Failed to process service cover image.');
    }
  };

  const handleBlogFileUpload = async (blogId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const dataUrl = await compressImageFile(file, 1000, 0.8);
      if (onUpdateBlogPostCover) {
        onUpdateBlogPostCover(blogId, dataUrl);
        showToast('Blog post photo updated successfully!');
      }
    } catch {
      alert('Failed to process blog post image.');
    }
  };

  const handleCreatePhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      alert('Please enter a photo title');
      return;
    }
    const finalUrl = newImageUrl.trim() || 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1200&q=80';

    onAddPhoto({
      title: newTitle.trim(),
      category: newCategory,
      imageUrl: finalUrl,
      gridClass: newGridClass
    });

    setNewTitle('');
    setNewImageUrl('');
    showToast(`Added "${newTitle}" to ${newCategory} portfolio!`);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;
    onUpdatePhoto(editingItem.id, {
      title: editingItem.title,
      category: editingItem.category,
      imageUrl: editingItem.imageUrl,
      gridClass: editingItem.gridClass
    });
    setEditingItem(null);
    showToast('Photo updated successfully!');
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminPass.trim()) return;
    setAdminPassword(newAdminPass.trim());
    setNewAdminPass('');
    showToast('Admin password updated successfully!');
  };

  const handleExportJSON = () => {
    const dataStr = JSON.stringify({ portfolio, services }, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dreamlenz_photos_backup_${Date.now()}.json`;
    a.click();
    showToast('Photos backup exported!');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-neutral-900 border border-neutral-700 text-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-neutral-800 bg-neutral-950">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <span className="material-symbols-outlined text-2xl">admin_panel_settings</span>
            </div>
            <div>
              <h2 className="text-xl font-bold font-headline-sm tracking-wide">DreamLenz Admin Portal</h2>
              <p className="text-xs text-neutral-400">Update photos live across all active user sessions</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-white rounded-full hover:bg-neutral-800 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        {/* Toast Notification */}
        {toastMsg && (
          <div className="bg-emerald-600 text-white px-4 py-2 text-xs font-semibold text-center animate-bounce">
            ✓ {toastMsg}
          </div>
        )}

        {/* Login Screen if not authenticated */}
        {!isAuthenticated ? (
          <div className="p-8 md:p-12 text-center max-w-md mx-auto my-auto space-y-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <span className="material-symbols-outlined text-4xl">lock</span>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Admin Authentication</h3>
              <p className="text-sm text-neutral-400">Enter your password to access photo update controls.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4 text-left">
              <div>
                <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1">Password</label>
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter password..."
                  className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:outline-none focus:border-amber-500 text-white"
                  autoFocus
                />
              </div>

              {authError && <p className="text-xs text-red-400 font-medium">{authError}</p>}

              <button
                type="submit"
                className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-lg">key</span>
                Unlock Admin Dashboard
              </button>
            </form>
            <p className="text-xs text-neutral-500 italic">Default Passcode: <code className="bg-neutral-800 px-2 py-0.5 rounded text-amber-400">admin123</code></p>
          </div>
        ) : (
          /* Authenticated Dashboard */
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Tabs */}
            <div className="flex border-b border-neutral-800 bg-neutral-950/60 px-6 gap-2">
              <button
                onClick={() => setActiveTab('portfolio')}
                className={`py-3 px-4 font-semibold text-xs uppercase tracking-wider border-b-2 flex items-center gap-2 transition-colors ${
                  activeTab === 'portfolio'
                    ? 'border-amber-500 text-amber-400'
                    : 'border-transparent text-neutral-400 hover:text-white'
                }`}
              >
                <span className="material-symbols-outlined text-lg">collections</span>
                Portfolio Photos ({portfolio.length})
              </button>
              <button
                onClick={() => setActiveTab('services')}
                className={`py-3 px-4 font-semibold text-xs uppercase tracking-wider border-b-2 flex items-center gap-2 transition-colors ${
                  activeTab === 'services'
                    ? 'border-amber-500 text-amber-400'
                    : 'border-transparent text-neutral-400 hover:text-white'
                }`}
              >
                <span className="material-symbols-outlined text-lg">photo_camera</span>
                Service Covers (9)
              </button>
              <button
                onClick={() => setActiveTab('blogs')}
                className={`py-3 px-4 font-semibold text-xs uppercase tracking-wider border-b-2 flex items-center gap-2 transition-colors ${
                  activeTab === 'blogs'
                    ? 'border-amber-500 text-amber-400'
                    : 'border-transparent text-neutral-400 hover:text-white'
                }`}
              >
                <span className="material-symbols-outlined text-lg">newspaper</span>
                Blog Covers (3)
              </button>
              <button
                onClick={() => setActiveTab('inquiries')}
                className={`py-3 px-4 font-semibold text-xs uppercase tracking-wider border-b-2 flex items-center gap-2 transition-colors relative ${
                  activeTab === 'inquiries'
                    ? 'border-amber-500 text-amber-400'
                    : 'border-transparent text-neutral-400 hover:text-white'
                }`}
              >
                <span className="material-symbols-outlined text-lg">inbox</span>
                Customer Queries ({inquiries.length})
                {inquiries.length > 0 && (
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping absolute top-2 right-2"></span>
                )}
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`py-3 px-4 font-semibold text-xs uppercase tracking-wider border-b-2 flex items-center gap-2 transition-colors ${
                  activeTab === 'settings'
                    ? 'border-amber-500 text-amber-400'
                    : 'border-transparent text-neutral-400 hover:text-white'
                }`}
              >
                <span className="material-symbols-outlined text-lg">settings</span>
                Backup & Settings
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6">
              {/* TAB 1: PORTFOLIO PHOTOS */}
              {activeTab === 'portfolio' && (
                <div className="space-y-8">
                  {/* Add New Photo Card */}
                  <div className="bg-neutral-800/80 border border-neutral-700/80 rounded-xl p-6 shadow-lg">
                    <h3 className="text-base font-bold uppercase tracking-wider text-amber-400 mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined">add_a_photo</span>
                      Add New Portfolio Photo
                    </h3>

                    <form onSubmit={handleCreatePhoto} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs text-neutral-400 mb-1">Photo Title *</label>
                          <input
                            type="text"
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            placeholder="e.g. Traditional Wedding Splendor"
                            className="w-full px-3 py-2 bg-neutral-900 border border-neutral-700 rounded-lg text-sm focus:border-amber-500 text-white"
                          />
                        </div>

                        <div>
                          <label className="block text-xs text-neutral-400 mb-1">Category *</label>
                          <select
                            value={newCategory}
                            onChange={(e) => setNewCategory(e.target.value as PortfolioItem['category'])}
                            className="w-full px-3 py-2 bg-neutral-900 border border-neutral-700 rounded-lg text-sm focus:border-amber-500 text-white"
                          >
                            <option value="Wedding">Wedding</option>
                            <option value="Outdoor">Outdoor</option>
                            <option value="Family">Family</option>
                            <option value="Maternity">Maternity</option>
                            <option value="Kids">Kids</option>
                            <option value="Corporate">Corporate</option>
                            <option value="Artistic">Artistic</option>
                            <option value="Portrait">Portrait</option>
                            <option value="Branding">Branding</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs text-neutral-400 mb-1">Display Grid Aspect</label>
                          <select
                            value={newGridClass}
                            onChange={(e) => setNewGridClass(e.target.value)}
                            className="w-full px-3 py-2 bg-neutral-900 border border-neutral-700 rounded-lg text-sm focus:border-amber-500 text-white"
                          >
                            <option value="aspect-[3/4] md:col-span-1">Standard Portrait (3:4)</option>
                            <option value="aspect-video md:col-span-2">Wide Feature Banner (16:9)</option>
                            <option value="aspect-[3/4] md:col-span-1 md:row-span-2">Tall Highlight Frame</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs text-neutral-400 mb-1">Photo Source (Upload or URL)</label>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={newImageUrl}
                              onChange={(e) => setNewImageUrl(e.target.value)}
                              placeholder="Paste https:// image URL or upload file..."
                              className="flex-1 px-3 py-2 bg-neutral-900 border border-neutral-700 rounded-lg text-xs focus:border-amber-500 text-white"
                            />
                            <button
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              className="px-3 py-2 bg-neutral-700 hover:bg-neutral-600 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
                            >
                              <span className="material-symbols-outlined text-sm">upload_file</span>
                              Browse
                            </button>
                            <input
                              ref={fileInputRef}
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleFileUpload(e, false)}
                              className="hidden"
                            />
                          </div>
                        </div>
                      </div>

                      {newImageUrl && (
                        <div className="flex items-center gap-4 bg-neutral-900/60 p-3 rounded-lg border border-neutral-700">
                          <img src={newImageUrl} alt="Preview" className="w-16 h-16 object-cover rounded-md" />
                          <div className="text-xs text-neutral-300">
                            <span className="font-semibold text-emerald-400">✓ Image Preview Loaded</span>
                            <p className="truncate max-w-md text-neutral-400">{newImageUrl}</p>
                          </div>
                        </div>
                      )}

                      <div className="flex justify-end">
                        <button
                          type="submit"
                          disabled={isUploading}
                          className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold uppercase tracking-wider rounded-lg text-xs transition-colors flex items-center gap-2"
                        >
                          <span className="material-symbols-outlined text-base">cloud_upload</span>
                          Publish Photo Live
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Portfolio Grid List */}
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-300 mb-4 flex items-center justify-between">
                      <span>Existing Portfolio Photos ({portfolio.length})</span>
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                      {portfolio.map((item) => (
                        <div key={item.id} className="bg-neutral-800 border border-neutral-700 rounded-xl overflow-hidden group flex flex-col justify-between">
                          <div className="aspect-video relative overflow-hidden bg-neutral-950">
                            {item.imageUrl ? (
                              <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                            ) : (
                              <div className="w-full h-full flex flex-col items-center justify-center text-neutral-500">
                                <span className="material-symbols-outlined text-3xl">photo_camera</span>
                                <span className="text-[10px]">No Image</span>
                              </div>
                            )}
                            <span className="absolute top-2 left-2 bg-black/70 text-amber-400 text-[10px] uppercase font-bold px-2 py-0.5 rounded backdrop-blur">
                              {item.category}
                            </span>
                          </div>

                          <div className="p-3">
                            <h4 className="font-bold text-sm text-white truncate">{item.title}</h4>
                            <div className="flex items-center justify-between mt-3 pt-2 border-t border-neutral-700/60">
                              <button
                                onClick={() => setEditingItem(item)}
                                className="text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1"
                              >
                                <span className="material-symbols-outlined text-sm">edit</span> Edit
                              </button>
                              <button
                                onClick={() => {
                                  if (confirm(`Are you sure you want to delete "${item.title}"?`)) {
                                    onDeletePhoto(item.id);
                                    showToast('Photo removed.');
                                  }
                                }}
                                className="text-xs text-red-400 hover:text-red-300 font-semibold flex items-center gap-1"
                              >
                                <span className="material-symbols-outlined text-sm">delete</span> Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: SPECIALIZED SERVICES COVER PHOTOS */}
              {activeTab === 'services' && (
                <div className="space-y-6">
                  <div className="bg-neutral-800/40 p-4 rounded-lg border border-neutral-700/60 text-xs text-neutral-300">
                    💡 Update cover photos for any of the 9 specialized photography services listed on your website.
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {services.map((srv) => (
                      <div key={srv.id} className="bg-neutral-800 border border-neutral-700 rounded-xl overflow-hidden p-4 flex flex-col justify-between space-y-3">
                        <div className="aspect-video relative rounded-lg overflow-hidden bg-neutral-900 border border-neutral-700">
                          {srv.imageUrl ? (
                            <img src={srv.imageUrl} alt={srv.title} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center text-neutral-500">
                              <span className="material-symbols-outlined text-3xl">photo_camera</span>
                              <span className="text-[10px]">Photo Soon</span>
                            </div>
                          )}
                        </div>

                        <div>
                          <h4 className="font-bold text-sm text-white uppercase tracking-wider">{srv.title}</h4>
                          <p className="text-xs text-neutral-400 line-clamp-2 mt-1">{srv.description}</p>
                        </div>

                        <div className="space-y-2 pt-2 border-t border-neutral-700">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={srv.imageUrl || ''}
                              onChange={(e) => onUpdateServiceCover(srv.id, e.target.value)}
                              placeholder="Image URL..."
                              className="flex-1 px-2.5 py-1.5 bg-neutral-900 border border-neutral-700 rounded text-xs text-white"
                            />
                            <label className="px-2.5 py-1.5 bg-neutral-700 hover:bg-neutral-600 rounded text-xs font-semibold cursor-pointer flex items-center gap-1 transition-colors">
                              <span className="material-symbols-outlined text-sm">file_upload</span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => handleServiceFileUpload(srv.id, e)}
                                className="hidden"
                              />
                            </label>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: BLOG POST COVER PHOTOS */}
              {activeTab === 'blogs' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                      <span className="material-symbols-outlined">newspaper</span> Update Blog Post Cover Photos (3)
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {blogPosts.map((blog) => (
                      <div key={blog.id} className="bg-neutral-800/90 border border-neutral-700 rounded-xl p-4 space-y-3 flex flex-col justify-between">
                        <div className="space-y-2">
                          <div className="aspect-[4/3] rounded-lg overflow-hidden bg-neutral-900 relative">
                            {blog.imageUrl ? (
                              <img src={blog.imageUrl} alt={blog.title} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-xs text-neutral-500">
                                No Cover Image
                              </div>
                            )}
                          </div>
                          <h4 className="font-bold text-sm text-white line-clamp-2">{blog.title}</h4>
                          <p className="text-xs text-neutral-400 line-clamp-2 mt-1">{blog.description}</p>
                        </div>

                        <div className="space-y-2 pt-2 border-t border-neutral-700">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={blog.imageUrl || ''}
                              onChange={(e) => onUpdateBlogPostCover && onUpdateBlogPostCover(blog.id, e.target.value)}
                              placeholder="Image URL..."
                              className="flex-1 px-2.5 py-1.5 bg-neutral-900 border border-neutral-700 rounded text-xs text-white"
                            />
                            <label className="px-2.5 py-1.5 bg-neutral-700 hover:bg-neutral-600 rounded text-xs font-semibold cursor-pointer flex items-center gap-1 transition-colors">
                              <span className="material-symbols-outlined text-sm">file_upload</span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => handleBlogFileUpload(blog.id, e)}
                                className="hidden"
                              />
                            </label>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: CUSTOMER INQUIRIES & MESSAGES */}
              {activeTab === 'inquiries' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                      <span className="material-symbols-outlined">inbox</span> Submitted Customer Queries ({inquiries.length})
                    </h3>
                  </div>

                  {inquiries.length === 0 ? (
                    <div className="bg-neutral-800/60 border border-neutral-700 rounded-xl p-12 text-center text-neutral-400">
                      <span className="material-symbols-outlined text-5xl mb-3 text-neutral-500">mark_email_read</span>
                      <p className="text-sm">No customer queries submitted yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {inquiries.map((inq) => (
                        <div key={inq.id} className="bg-neutral-800/90 border border-neutral-700 rounded-xl p-6 space-y-4 shadow-md">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-700 pb-3">
                            <div>
                              <h4 className="font-bold text-base text-amber-400">
                                {inq.firstName} {inq.lastName}
                              </h4>
                              <p className="text-xs text-neutral-400">
                                Submitted on: {new Date(inq.createdAt).toLocaleString()}
                              </p>
                            </div>
                            {onDeleteInquiry && (
                              <button
                                onClick={() => {
                                  if (confirm('Delete this inquiry record?')) {
                                    onDeleteInquiry(inq.id);
                                    showToast('Inquiry deleted');
                                  }
                                }}
                                className="px-3 py-1.5 bg-red-600/20 text-red-400 hover:bg-red-600 hover:text-white border border-red-500/40 rounded text-xs font-semibold self-start sm:self-auto transition-colors flex items-center gap-1"
                              >
                                <span className="material-symbols-outlined text-sm">delete</span> Delete
                              </button>
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                            <div className="bg-neutral-900/60 p-2.5 rounded border border-neutral-700/60">
                              <span className="block text-neutral-500 font-medium mb-0.5">Phone Number</span>
                              <a href={`tel:${inq.phone}`} className="text-amber-300 font-bold hover:underline">
                                {inq.phone}
                              </a>
                            </div>

                            <div className="bg-neutral-900/60 p-2.5 rounded border border-neutral-700/60">
                              <span className="block text-neutral-500 font-medium mb-0.5">Email Address</span>
                              <a href={`mailto:${inq.email}`} className="text-amber-300 font-bold hover:underline">
                                {inq.email}
                              </a>
                            </div>

                            <div className="bg-neutral-900/60 p-2.5 rounded border border-neutral-700/60">
                              <span className="block text-neutral-500 font-medium mb-0.5">Required Service</span>
                              <span className="text-white font-semibold">{inq.service}</span>
                            </div>

                            <div className="bg-neutral-900/60 p-2.5 rounded border border-neutral-700/60">
                              <span className="block text-neutral-500 font-medium mb-0.5">Event Date</span>
                              <span className="text-white font-semibold">{inq.eventDate || 'Not specified'}</span>
                            </div>
                          </div>

                          {inq.message && (
                            <div className="bg-neutral-900/80 p-3 rounded-lg border border-neutral-700/60 text-xs">
                              <span className="block text-neutral-400 font-semibold mb-1">Customer Message / Requirements:</span>
                              <p className="text-neutral-200 leading-relaxed whitespace-pre-wrap">{inq.message}</p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: BACKUP & SETTINGS */}
              {activeTab === 'settings' && (
                <div className="space-y-8 max-w-xl mx-auto py-4">
                  {/* Backup export */}
                  <div className="bg-neutral-800 border border-neutral-700 p-6 rounded-xl space-y-4">
                    <h3 className="text-base font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                      <span className="material-symbols-outlined">download</span> Export & Import Photo Backup
                    </h3>
                    <p className="text-xs text-neutral-300">
                      Download all photo data as a JSON file to easily backup or deploy across different devices.
                    </p>
                    <div className="flex gap-4">
                      <button
                        onClick={handleExportJSON}
                        className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold uppercase tracking-wider text-xs rounded-lg flex items-center gap-2"
                      >
                        <span className="material-symbols-outlined text-base">download</span> Export Backup JSON
                      </button>
                      <button
                        onClick={() => {
                          if (confirm('Reset all photos back to initial showcase defaults?')) {
                            onResetAll();
                            showToast('Photos reset to default!');
                          }
                        }}
                        className="px-4 py-2.5 bg-red-600/20 border border-red-500/40 text-red-300 hover:bg-red-600/30 text-xs font-bold uppercase tracking-wider rounded-lg flex items-center gap-2"
                      >
                        <span className="material-symbols-outlined text-base">restart_alt</span> Reset Defaults
                      </button>
                    </div>
                  </div>

                  {/* Password Change */}
                  <div className="bg-neutral-800 border border-neutral-700 p-6 rounded-xl space-y-4">
                    <h3 className="text-base font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                      <span className="material-symbols-outlined">lock_reset</span> Change Admin Password
                    </h3>
                    <form onSubmit={handleChangePassword} className="space-y-3">
                      <div>
                        <label className="block text-xs text-neutral-400 mb-1">New Password</label>
                        <input
                          type="password"
                          value={newAdminPass}
                          onChange={(e) => setNewAdminPass(e.target.value)}
                          placeholder="Enter new admin password..."
                          className="w-full px-3 py-2 bg-neutral-900 border border-neutral-700 rounded-lg text-sm text-white focus:border-amber-500"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-neutral-700 hover:bg-neutral-600 text-white font-bold uppercase tracking-wider text-xs rounded-lg"
                      >
                        Save New Password
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Edit Photo Modal Dialog */}
      {editingItem && (
        <div className="fixed inset-0 z-[110] bg-black/90 flex items-center justify-center p-4">
          <div className="bg-neutral-900 border border-amber-500/40 p-6 rounded-2xl w-full max-w-md text-white space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
              <span className="material-symbols-outlined">edit</span> Edit Photo Details
            </h3>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="block text-xs text-neutral-400 mb-1">Title</label>
                <input
                  type="text"
                  value={editingItem.title}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  className="w-full px-3 py-2 bg-neutral-800 border border-neutral-700 rounded-lg text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs text-neutral-400 mb-1">Category</label>
                <select
                  value={editingItem.category}
                  onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value as PortfolioItem['category'] })}
                  className="w-full px-3 py-2 bg-neutral-800 border border-neutral-700 rounded-lg text-sm text-white"
                >
                  <option value="Wedding">Wedding</option>
                  <option value="Outdoor">Outdoor</option>
                  <option value="Family">Family</option>
                  <option value="Maternity">Maternity</option>
                  <option value="Kids">Kids</option>
                  <option value="Corporate">Corporate</option>
                  <option value="Artistic">Artistic</option>
                  <option value="Portrait">Portrait</option>
                  <option value="Branding">Branding</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-neutral-400 mb-1">Image URL or Local Upload</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editingItem.imageUrl || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, imageUrl: e.target.value })}
                    className="flex-1 px-3 py-2 bg-neutral-800 border border-neutral-700 rounded-lg text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={() => editFileInputRef.current?.click()}
                    className="px-3 py-2 bg-neutral-700 hover:bg-neutral-600 rounded text-xs font-semibold"
                  >
                    Upload
                  </button>
                  <input
                    ref={editFileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, true)}
                    className="hidden"
                  />
                </div>
              </div>

              {editingItem.imageUrl && (
                <img src={editingItem.imageUrl} alt="Preview" className="w-full h-32 object-cover rounded-lg border border-neutral-700" />
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-xs font-semibold rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-bold uppercase rounded-lg"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
