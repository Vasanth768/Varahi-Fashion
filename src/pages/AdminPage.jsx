import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  Upload,
  LogOut,
  LockKeyhole,
  AlertTriangle,
  CheckCircle2,
  Database,
  Store,
  Scissors,
  Image as ImageIcon,
  MessageSquareQuote,
  BookOpen,
  RotateCcw,
  Pencil,
} from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import SeoHead from '../components/SeoHead';
import SetupGuideCard from '../components/admin/SetupGuideCard';
import { useSiteData } from '../context/SiteDataContext';
import { supabase, uploadBoutiqueImage } from '../lib/supabase';
import { GALLERY_CATEGORIES } from '../data/defaultSiteData';

const ADMIN_TABS = [
  { id: 'settings', label: 'Shop & Homepage', icon: Store },
  { id: 'services', label: 'Services & Prices', icon: Scissors },
  { id: 'gallery', label: 'Gallery Photos', icon: ImageIcon },
  { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
  { id: 'setup', label: 'Supabase Setup', icon: BookOpen },
];

const SERVICE_ICONS = ['Scissors', 'Crown', 'Ruler', 'Sparkles', 'Gem', 'CheckCircle2'];

export default function AdminPage() {
  const {
    settings,
    services,
    gallery,
    testimonials,
    isDemoMode,
    isDatabaseEmpty,
    updateSettings,
    upsertService,
    deleteService,
    upsertGalleryItem,
    deleteGalleryItem,
    upsertTestimonial,
    deleteTestimonial,
    seedDefaultsToSupabase,
    resetDemoPreview,
  } = useSiteData();

  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(!isDemoMode);
  const [demoAuthorized, setDemoAuthorized] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState('settings');
  const [toast, setToast] = useState(null);
  const [busy, setBusy] = useState(false);

  // Local controlled form states
  const [settingsForm, setSettingsForm] = useState(settings);
  useEffect(() => {
    setSettingsForm(settings);
  }, [settings]);

  // New / Editing Service form
  const [editingServiceId, setEditingServiceId] = useState(null);
  const [serviceForm, setServiceForm] = useState({
    title: '',
    description: '',
    price_label: '',
    image_url: '/images/custom-tailoring-boutique-atelier.webp',
    icon_name: 'Sparkles',
  });

  // New / Editing Gallery form
  const [galleryForm, setGalleryForm] = useState({
    title: '',
    caption: '',
    category: 'Designer Blouse Collections',
    image_url: '',
    aspect: 'portrait',
  });
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  // New Testimonial form
  const [testimonialForm, setTestimonialForm] = useState({
    author_name: '',
    occasion: '',
    quote: '',
    rating: 5,
    is_sample: false,
  });

  useEffect(() => {
    if (isDemoMode || !supabase) {
      setAuthLoading(false);
      return undefined;
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session ?? null);
      setAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => subscription.unsubscribe();
  }, [isDemoMode]);

  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4500);
  };

  const handleSupabaseLogin = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setAuthError('');
    setBusy(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      notify('Signed in to Varahi Fashion Admin.');
    } catch (err) {
      setAuthError(err.message || 'Sign-in failed. Check your email and password.');
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    if (isDemoMode) {
      setDemoAuthorized(false);
      return;
    }
    if (supabase) {
      await supabase.auth.signOut();
      notify('Signed out safely.');
    }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await updateSettings(settingsForm);
      notify(
        res.demo
          ? 'Updated local browser preview (Demo Mode — not saved to a live database).'
          : 'Shop settings and homepage content published to Supabase.'
      );
    } catch (err) {
      notify(err.message || 'Failed to save settings.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveService = async (e) => {
    e.preventDefault();
    if (!serviceForm.title.trim()) return;
    setBusy(true);
    try {
      const res = await upsertService({
        ...(editingServiceId ? { id: editingServiceId } : {}),
        ...serviceForm,
      });
      setEditingServiceId(null);
      setServiceForm({
        title: '',
        description: '',
        price_label: '',
        image_url: '/images/custom-tailoring-boutique-atelier.webp',
        icon_name: 'Sparkles',
      });
      notify(
        res.demo
          ? 'Service updated in local browser preview.'
          : 'Service saved to Supabase.'
      );
    } catch (err) {
      notify(err.message || 'Failed to save service.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handlePhotoFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (isDemoMode) {
      // Read as temporary Data URL only for local browser preview
      const reader = new FileReader();
      reader.onload = () => {
        setGalleryForm((prev) => ({ ...prev, image_url: String(reader.result || '') }));
        notify('Photo loaded into Demo Preview (connect Supabase Storage for permanent hosting).');
      };
      reader.readAsDataURL(file);
      return;
    }

    setUploadingPhoto(true);
    try {
      const publicUrl = await uploadBoutiqueImage(file, 'designs');
      setGalleryForm((prev) => ({ ...prev, image_url: publicUrl }));
      notify('Image uploaded to Supabase Storage!');
    } catch (err) {
      notify(err.message || 'Photo upload failed.', 'error');
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleAddGalleryItem = async (e) => {
    e.preventDefault();
    if (!galleryForm.title.trim() || !galleryForm.image_url.trim()) {
      notify('Please provide a design title and image.', 'error');
      return;
    }
    setBusy(true);
    try {
      const res = await upsertGalleryItem(galleryForm);
      setGalleryForm({
        title: '',
        caption: '',
        category: 'Designer Blouse Collections',
        image_url: '',
        aspect: 'portrait',
      });
      notify(
        res.demo
          ? 'Gallery design added to local browser preview.'
          : 'Gallery design published to Supabase.'
      );
    } catch (err) {
      notify(err.message || 'Failed to add gallery item.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleUpdateGalleryCaption = async (item, nextCaption) => {
    try {
      await upsertGalleryItem({ ...item, caption: nextCaption });
      notify('Caption updated.');
    } catch (err) {
      notify(err.message || 'Could not update caption.', 'error');
    }
  };

  const handleAddTestimonial = async (e) => {
    e.preventDefault();
    if (!testimonialForm.author_name.trim() || !testimonialForm.quote.trim()) return;
    setBusy(true);
    try {
      const res = await upsertTestimonial(testimonialForm);
      setTestimonialForm({
        author_name: '',
        occasion: '',
        quote: '',
        rating: 5,
        is_sample: false,
      });
      notify(
        res.demo
          ? 'Testimonial updated in local browser preview.'
          : 'Testimonial saved to Supabase.'
      );
    } catch (err) {
      notify(err.message || 'Failed to save testimonial.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const isAuthenticated = isDemoMode ? demoAuthorized : Boolean(session);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#FBF6EF] flex items-center justify-center">
        <SeoHead routeKey="admin" includeStructuredData={false} />
        <div className="text-center space-y-3">
          <BrandLogo size="lg" priority />
          <p className="text-sm text-[#4A0018] tracking-widest uppercase">
            Verifying Boutique Session...
          </p>
        </div>
      </div>
    );
  }

  // LOGIN / SETUP GATE
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#FBF6EF] via-[#F5E6C8]/45 to-[#FBF6EF] py-10 px-4 sm:px-6">
        <SeoHead routeKey="admin" includeStructuredData={false} />
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#4A0018] hover:text-[#680021]"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Boutique Website
            </Link>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl overflow-hidden border border-[#D6A64B]/45 bg-white shadow-[0_24px_60px_rgba(74,0,24,0.1)] grid md:grid-cols-12"
          >
            <div className="md:col-span-5 bg-[#4A0018] text-[#F5E6C8] p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <BrandLogo size="lg" priority />
                <p className="text-xs uppercase tracking-[0.24em] text-[#D6A64B] font-semibold">
                  Owner Content Studio
                </p>
                <h1 className="font-editorial text-3xl font-semibold text-[#FBF6EF]">
                  Varahi Fashion Admin
                </h1>
                <p className="text-xs sm:text-sm text-[#F5E6C8]/80 leading-relaxed">
                  Manage gallery collections, service pricing, shop contact details, testimonials, and homepage copy without touching code.
                </p>
              </div>
              <p className="text-[11px] text-[#F5E6C8]/65">
                Protected by Supabase Authentication & Row Level Security. No admin passwords are stored in frontend code.
              </p>
            </div>

            <div className="md:col-span-7 p-8 space-y-6">
              {isDemoMode ? (
                <div className="space-y-5">
                  <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950 space-y-2">
                    <div className="flex items-center gap-2 font-semibold text-sm">
                      <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                      <span>Supabase Credentials Not Configured Yet</span>
                    </div>
                    <p className="text-xs leading-relaxed">
                      Because <code>VITE_SUPABASE_URL</code> and{' '}
                      <code>VITE_SUPABASE_ANON_KEY</code> are not set, live authentication and cloud database storage are offline. You can open{' '}
                      <strong>Safe Demo Mode</strong> to preview editing locally in this browser (changes will not persist to a backend).
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setDemoAuthorized(true)}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#4A0018] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5E6C8] hover:bg-[#680021] transition cursor-pointer"
                  >
                    <LockKeyhole className="w-4 h-4 text-[#D6A64B]" />
                    Enter Safe Demo Preview Mode
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSupabaseLogin} className="space-y-4">
                  <div>
                    <h2 className="font-editorial text-3xl font-semibold text-[#4A0018]">
                      Owner Sign In
                    </h2>
                    <p className="text-xs text-[#24151B]/70 mt-1">
                      Sign in with your Supabase Auth boutique owner account.
                    </p>
                  </div>

                  {authError && (
                    <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-red-800">
                      {authError}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1.5">
                      Admin Email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="owner@varahifashion.com"
                      className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A0018]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1.5">
                      Password
                    </label>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A0018]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full rounded-full bg-[#4A0018] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5E6C8] hover:bg-[#680021] disabled:opacity-60 transition cursor-pointer"
                  >
                    {busy ? 'Signing In...' : 'Sign In to Dashboard'}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

          <SetupGuideCard isDemoMode={isDemoMode} />
        </div>
      </div>
    );
  }

  // AUTHENTICATED ADMIN DASHBOARD
  return (
    <div className="min-h-screen bg-[#FBF6EF] text-[#24151B]">
      <SeoHead routeKey="admin" includeStructuredData={false} />
      {/* Top Admin Header */}
      <header className="bg-[#4A0018] text-[#F5E6C8] border-b border-[#D6A64B]/35 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <BrandLogo size="sm" priority />
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#D6A64B] font-semibold">
                Atelier Content Manager
              </p>
              <h1 className="font-editorial text-xl sm:text-2xl font-semibold text-[#FBF6EF]">
                {settings.shop_name} Admin
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D6A64B]/50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F5E6C8] hover:bg-[#680021] transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              View Website
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#D6A64B] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#24151B] hover:brightness-105 transition cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              {isDemoMode ? 'Exit Demo' : 'Sign Out'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Demo Mode Warning Banner */}
        {isDemoMode && (
          <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-amber-950">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm leading-relaxed">
                <strong>Safe Demo Mode Active:</strong> Supabase is not configured, so edits are previewed locally in this browser only and are <strong>not permanently saved</strong> to a cloud backend. Follow the <em>Supabase Setup</em> tab to enable live cloud saving.
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                resetDemoPreview();
                notify('Demo preview reset to default boutique content.');
              }}
              className="inline-flex items-center gap-1.5 shrink-0 rounded-full border border-amber-400 bg-white px-4 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Preview
            </button>
          </div>
        )}

        {/* Empty Supabase Seed Helper */}
        {!isDemoMode && isDatabaseEmpty && (
          <div className="rounded-2xl border border-[#D6A64B]/60 bg-[#F5E6C8]/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Database className="w-5 h-5 text-[#4A0018] shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-[#24151B]">
                <strong>Connected to Supabase!</strong> Your tables appear empty. Import the default Varahi Fashion services, gallery items, and settings into Supabase with one click.
              </div>
            </div>
            <button
              type="button"
              onClick={async () => {
                setBusy(true);
                try {
                  await seedDefaultsToSupabase();
                  notify('Default boutique content seeded to Supabase!');
                } catch (err) {
                  notify(err.message || 'Seeding failed.', 'error');
                } finally {
                  setBusy(false);
                }
              }}
              className="inline-flex items-center gap-2 shrink-0 rounded-full bg-[#4A0018] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F5E6C8] cursor-pointer"
            >
              Seed Default Content
            </button>
          </div>
        )}

        {/* Toast Notification */}
        {toast && (
          <div
            role="status"
            className={`rounded-xl px-4 py-3 text-sm font-medium flex items-center gap-2 border ${
              toast.type === 'error'
                ? 'bg-red-50 border-red-200 text-red-800'
                : 'bg-emerald-50 border-emerald-200 text-emerald-900'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{toast.message}</span>
          </div>
        )}

        {/* Tab Bar */}
        <div className="flex flex-wrap gap-2 border-b border-[#D6A64B]/30 pb-3">
          {ADMIN_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${
                  active
                    ? 'bg-[#4A0018] text-[#F5E6C8] shadow-md'
                    : 'bg-white border border-[#D6A64B]/35 text-[#4A0018] hover:border-[#D6A64B]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-[#D6A64B]" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: SHOP & HOMEPAGE SETTINGS */}
        {activeTab === 'settings' && (
          <form
            onSubmit={handleSaveSettings}
            className="rounded-3xl bg-white border border-[#D6A64B]/35 p-6 sm:p-8 shadow-sm space-y-6"
          >
            <div className="flex items-center justify-between border-b border-[#D6A64B]/20 pb-4">
              <div>
                <h2 className="font-editorial text-3xl font-semibold text-[#4A0018]">
                  Shop Details & Homepage Content
                </h2>
                <p className="text-xs text-[#24151B]/70">
                  Update boutique branding, hero copy, brand story, contact info, and Google Maps link.
                </p>
              </div>
              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-2 rounded-full bg-[#4A0018] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F5E6C8] hover:bg-[#680021] disabled:opacity-60 cursor-pointer"
              >
                <Save className="w-4 h-4 text-[#D6A64B]" />
                {busy ? 'Saving...' : 'Save Changes'}
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Shop Name
                </label>
                <input
                  type="text"
                  value={settingsForm.shop_name}
                  onChange={(e) => setSettingsForm({ ...settingsForm, shop_name: e.target.value })}
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Tagline
                </label>
                <input
                  type="text"
                  value={settingsForm.tagline}
                  onChange={(e) => setSettingsForm({ ...settingsForm, tagline: e.target.value })}
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Shop Description
                </label>
                <textarea
                  rows={2}
                  value={settingsForm.shop_description}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, shop_description: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Hero Main Heading
                </label>
                <input
                  type="text"
                  value={settingsForm.hero_heading}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, hero_heading: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Hero Supporting Text
                </label>
                <input
                  type="text"
                  value={settingsForm.hero_subheading}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, hero_subheading: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Brand Story Heading
                </label>
                <input
                  type="text"
                  value={settingsForm.story_heading}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, story_heading: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Brand Story Paragraph 1
                </label>
                <textarea
                  rows={3}
                  value={settingsForm.story_body_primary}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, story_body_primary: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Brand Story Paragraph 2
                </label>
                <textarea
                  rows={3}
                  value={settingsForm.story_body_secondary}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, story_body_secondary: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Phone Number (Display)
                </label>
                <input
                  type="text"
                  value={settingsForm.phone_display}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, phone_display: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  WhatsApp Number (with country code, e.g. 916383606847)
                </label>
                <input
                  type="text"
                  value={settingsForm.whatsapp_number}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, whatsapp_number: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Default WhatsApp Enquiry Message
                </label>
                <input
                  type="text"
                  value={settingsForm.whatsapp_message}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, whatsapp_message: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Shop Address
                </label>
                <textarea
                  rows={2}
                  value={settingsForm.shop_address}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, shop_address: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Business Hours
                </label>
                <textarea
                  rows={2}
                  value={settingsForm.business_hours}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, business_hours: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Google Maps Embed URL (Optional — paste iframe src URL when ready)
                </label>
                <input
                  type="url"
                  value={settingsForm.maps_embed_url || ''}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, maps_embed_url: e.target.value })
                  }
                  placeholder="https://www.google.com/maps/embed?pb=..."
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>
          </form>
        )}

        {/* TAB 2: SERVICES & PRICING */}
        {activeTab === 'services' && (
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleSaveService}
              className="lg:col-span-5 rounded-3xl bg-white border border-[#D6A64B]/35 p-6 shadow-sm space-y-4"
            >
              <h2 className="font-editorial text-2xl font-semibold text-[#4A0018]">
                {editingServiceId ? 'Edit Service' : 'Add New Service'}
              </h2>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Service Title
                </label>
                <input
                  type="text"
                  required
                  value={serviceForm.title}
                  onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                  placeholder="e.g. Bridal Zardosi Lehenga"
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                    Price Label
                  </label>
                  <input
                    type="text"
                    value={serviceForm.price_label}
                    onChange={(e) =>
                      setServiceForm({ ...serviceForm, price_label: e.target.value })
                    }
                    placeholder="Starting ₹1,800"
                    className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                    Icon
                  </label>
                  <select
                    value={serviceForm.icon_name}
                    onChange={(e) =>
                      setServiceForm({ ...serviceForm, icon_name: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2 text-sm"
                  >
                    {SERVICE_ICONS.map((icon) => (
                      <option key={icon} value={icon}>
                        {icon}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Image URL
                </label>
                <input
                  type="text"
                  value={serviceForm.image_url}
                  onChange={(e) => setServiceForm({ ...serviceForm, image_url: e.target.value })}
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  required
                  value={serviceForm.description}
                  onChange={(e) =>
                    setServiceForm({ ...serviceForm, description: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2 text-sm"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={busy}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#4A0018] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F5E6C8] cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-[#D6A64B]" />
                  {editingServiceId ? 'Update Service' : 'Add Service'}
                </button>
                {editingServiceId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingServiceId(null);
                      setServiceForm({
                        title: '',
                        description: '',
                        price_label: '',
                        image_url: '/images/custom-tailoring-boutique-atelier.webp',
                        icon_name: 'Sparkles',
                      });
                    }}
                    className="rounded-full border border-[#D6A64B]/40 px-4 py-2 text-xs font-semibold text-[#4A0018]"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {services.map((svc) => (
                <div
                  key={svc.id}
                  className="rounded-2xl bg-white border border-[#D6A64B]/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={svc.image_url}
                      alt={svc.title}
                      className="w-16 h-16 rounded-xl object-cover shrink-0 border border-[#D6A64B]/30"
                    />
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-editorial text-xl font-semibold text-[#4A0018]">
                          {svc.title}
                        </h3>
                        <span className="rounded-full bg-[#F5E6C8] px-2.5 py-0.5 text-[11px] font-semibold text-[#4A0018]">
                          {svc.price_label}
                        </span>
                      </div>
                      <p className="text-xs text-[#24151B]/75 line-clamp-2 mt-1">
                        {svc.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingServiceId(svc.id);
                        setServiceForm({
                          title: svc.title,
                          description: svc.description,
                          price_label: svc.price_label,
                          image_url: svc.image_url,
                          icon_name: svc.icon_name || 'Sparkles',
                        });
                      }}
                      className="inline-flex items-center gap-1 rounded-full border border-[#D6A64B]/45 px-3 py-1.5 text-xs font-semibold text-[#4A0018] hover:bg-[#F5E6C8]/50 cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteService(svc.id)}
                      aria-label={`Delete ${svc.title}`}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-red-200 text-red-700 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: GALLERY PHOTOS & CAPTIONS */}
        {activeTab === 'gallery' && (
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleAddGalleryItem}
              className="lg:col-span-4 rounded-3xl bg-white border border-[#D6A64B]/35 p-6 shadow-sm space-y-4"
            >
              <h2 className="font-editorial text-2xl font-semibold text-[#4A0018]">
                Upload Design Photo
              </h2>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Photo Upload {isDemoMode ? '(Local Preview)' : '(Supabase Storage)'}
                </label>
                <label className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-[#D6A64B] bg-[#FBF6EF] px-4 py-3 text-xs font-semibold text-[#4A0018] cursor-pointer hover:bg-[#F5E6C8]/50">
                  <Upload className="w-4 h-4 text-[#680021]" />
                  <span>{uploadingPhoto ? 'Uploading...' : 'Choose Image File'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Or Image URL
                </label>
                <input
                  type="text"
                  value={galleryForm.image_url}
                  onChange={(e) => setGalleryForm({ ...galleryForm, image_url: e.target.value })}
                  placeholder="https://... or /images/..."
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Design Title
                </label>
                <input
                  type="text"
                  required
                  value={galleryForm.title}
                  onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                  placeholder="e.g. Temple Zari Bridal Blouse"
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Category
                </label>
                <select
                  value={galleryForm.category}
                  onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2 text-sm"
                >
                  {GALLERY_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Caption
                </label>
                <textarea
                  rows={2}
                  required
                  value={galleryForm.caption}
                  onChange={(e) => setGalleryForm({ ...galleryForm, caption: e.target.value })}
                  placeholder="Describe embroidery, silk fabric, or silhouette details..."
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={busy || uploadingPhoto}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#4A0018] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F5E6C8] cursor-pointer"
              >
                <Plus className="w-4 h-4 text-[#D6A64B]" />
                Add to Gallery
              </button>
            </form>

            <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
              {gallery.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl overflow-hidden bg-white border border-[#D6A64B]/30 shadow-sm flex flex-col"
                >
                  <div className="relative aspect-[4/3] bg-[#4A0018]">
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => deleteGalleryItem(item.id)}
                      aria-label={`Delete ${item.title}`}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 text-red-700 flex items-center justify-center shadow hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-4 space-y-2 flex-1">
                    <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#680021]">
                      {item.category}
                    </span>
                    <h3 className="font-editorial text-xl font-semibold text-[#4A0018]">
                      {item.title}
                    </h3>
                    <input
                      type="text"
                      defaultValue={item.caption}
                      onBlur={(e) => {
                        if (e.target.value !== item.caption) {
                          handleUpdateGalleryCaption(item, e.target.value);
                        }
                      }}
                      aria-label={`Edit caption for ${item.title}`}
                      className="w-full rounded-lg border border-[#D6A64B]/30 px-2.5 py-1.5 text-xs text-[#24151B]/80 focus:outline-none focus:border-[#4A0018]"
                    />
                    <p className="text-[11px] text-[#24151B]/55">
                      Edit caption above and click outside to update.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: TESTIMONIALS */}
        {activeTab === 'testimonials' && (
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleAddTestimonial}
              className="lg:col-span-5 rounded-3xl bg-white border border-[#D6A64B]/35 p-6 shadow-sm space-y-4"
            >
              <h2 className="font-editorial text-2xl font-semibold text-[#4A0018]">
                Add Customer Review
              </h2>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Customer Name
                </label>
                <input
                  type="text"
                  required
                  value={testimonialForm.author_name}
                  onChange={(e) =>
                    setTestimonialForm({ ...testimonialForm, author_name: e.target.value })
                  }
                  placeholder="e.g. Meenakshi R."
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Outfit / Occasion
                </label>
                <input
                  type="text"
                  required
                  value={testimonialForm.occasion}
                  onChange={(e) =>
                    setTestimonialForm({ ...testimonialForm, occasion: e.target.value })
                  }
                  placeholder="e.g. Bridal Blouse & Aari Work"
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Review Quote
                </label>
                <textarea
                  rows={3}
                  required
                  value={testimonialForm.quote}
                  onChange={(e) =>
                    setTestimonialForm({ ...testimonialForm, quote: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2 text-sm"
                />
              </div>

              <label className="flex items-center gap-2 text-xs text-[#24151B]">
                <input
                  type="checkbox"
                  checked={testimonialForm.is_sample}
                  onChange={(e) =>
                    setTestimonialForm({ ...testimonialForm, is_sample: e.target.checked })
                  }
                />
                Mark as Sample Preview (uncheck for verified real customer review)
              </label>

              <button
                type="submit"
                disabled={busy}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#4A0018] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F5E6C8] cursor-pointer"
              >
                <Plus className="w-4 h-4 text-[#D6A64B]" />
                Publish Review
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="rounded-2xl bg-white border border-[#D6A64B]/30 p-5 flex items-start justify-between gap-4 shadow-sm"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-sm text-[#4A0018]">{t.author_name}</h3>
                      <span className="text-xs text-[#680021]">• {t.occasion}</span>
                      {t.is_sample && (
                        <span className="rounded-full bg-[#F5E6C8] px-2.5 py-0.5 text-[10px] font-semibold uppercase text-[#680021]">
                          Sample
                        </span>
                      )}
                    </div>
                    <p className="font-editorial text-lg italic text-[#24151B]">“{t.quote}”</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => deleteTestimonial(t.id)}
                    aria-label={`Delete review by ${t.author_name}`}
                    className="w-8 h-8 rounded-full border border-red-200 text-red-700 hover:bg-red-50 flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: SUPABASE SETUP GUIDE */}
        {activeTab === 'setup' && <SetupGuideCard isDemoMode={isDemoMode} />}
      </main>
    </div>
  );
}
