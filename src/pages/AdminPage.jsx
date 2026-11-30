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
  LayoutDashboard,
  Store,
  Scissors,
  Image as ImageIcon,
  MessageSquareQuote,
  CalendarClock,
  BookOpen,
  RotateCcw,
  Pencil,
  Eye,
  EyeOff,
  Check,
  MessageCircle,
  Star,
} from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import SeoHead from '../components/SeoHead';
import SetupGuideCard from '../components/admin/SetupGuideCard';
import ConfirmDialog from '../components/admin/ConfirmDialog';
import { useSiteData } from '../context/SiteDataContext';
import { supabase, uploadBoutiqueImage } from '../lib/supabase';
import { GALLERY_CATEGORIES } from '../data/defaultSiteData';
import { buildWhatsAppUrl } from '../config/whatsapp';

const ADMIN_TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'settings', label: 'Website Content', icon: Store },
  { id: 'services', label: 'Services & Prices', icon: Scissors },
  { id: 'gallery', label: 'Our Designs', icon: ImageIcon },
  { id: 'testimonials', label: 'Customer Reviews', icon: MessageSquareQuote },
  { id: 'enquiries', label: 'Enquiries', icon: CalendarClock },
  { id: 'setup', label: 'Supabase Setup', icon: BookOpen },
];

const SERVICE_ICONS = ['Scissors', 'Crown', 'Ruler', 'Sparkles', 'Gem', 'CheckCircle2'];
const ENQUIRY_STATUSES = ['pending', 'contacted', 'confirmed', 'completed', 'cancelled'];

const EMPTY_SERVICE_FORM = {
  title: '',
  description: '',
  price_label: '',
  secondary_price_label: '',
  image_url: '/images/custom-tailoring-boutique-atelier.webp',
  icon_name: 'Sparkles',
  is_active: true,
};

const EMPTY_GALLERY_FORM = {
  title: '',
  caption: '',
  category: 'Designer Blouse Collections',
  image_url: '',
  aspect: 'portrait',
  is_active: true,
};

const EMPTY_REVIEW_FORM = {
  author_name: '',
  occasion: '',
  quote: '',
  rating: 5,
  is_sample: false,
  is_approved: true,
};

export default function AdminPage() {
  const {
    settings,
    services,
    gallery,
    testimonials,
    enquiries,
    isDemoMode,
    isDatabaseEmpty,
    tablesMissing,
    fetchAdminEnquiries,
    updateSettings,
    upsertService,
    deleteService,
    upsertGalleryItem,
    deleteGalleryItem,
    upsertTestimonial,
    deleteTestimonial,
    updateEnquiryStatus,
    deleteEnquiry,
    seedDefaultsToSupabase,
    resetDemoPreview,
  } = useSiteData();

  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(!isDemoMode);
  const [demoAuthorized, setDemoAuthorized] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState('overview');
  const [toast, setToast] = useState(null);
  const [busy, setBusy] = useState(false);
  const [confirmState, setConfirmState] = useState(null);

  const [settingsForm, setSettingsForm] = useState(settings);
  useEffect(() => {
    setSettingsForm(settings);
  }, [settings]);

  // Services form
  const [editingServiceId, setEditingServiceId] = useState(null);
  const [serviceForm, setServiceForm] = useState(EMPTY_SERVICE_FORM);
  const [uploadingServiceImg, setUploadingServiceImg] = useState(false);

  // Gallery (Our Designs) form
  const [editingGalleryId, setEditingGalleryId] = useState(null);
  const [galleryForm, setGalleryForm] = useState(EMPTY_GALLERY_FORM);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  // Reviews form
  const [editingReviewId, setEditingReviewId] = useState(null);
  const [reviewForm, setReviewForm] = useState(EMPTY_REVIEW_FORM);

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

  useEffect(() => {
    if (session && !isDemoMode && !tablesMissing) {
      fetchAdminEnquiries();
    }
  }, [session, isDemoMode, tablesMissing, fetchAdminEnquiries]);

  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 5000);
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
          ? 'Updated temporary browser preview only (Supabase not connected).'
          : 'Website content and shop settings saved to Supabase.'
      );
    } catch (err) {
      notify(err.message || 'Failed to save settings.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleServiceImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (isDemoMode) {
      notify('Connect Supabase Storage to upload permanent service images.', 'error');
      return;
    }

    setUploadingServiceImg(true);
    try {
      const publicUrl = await uploadBoutiqueImage(file, 'services');
      setServiceForm((prev) => ({ ...prev, image_url: publicUrl }));
      notify('Service image uploaded to Supabase Storage!');
    } catch (err) {
      notify(err.message || 'Service image upload failed.', 'error');
    } finally {
      setUploadingServiceImg(false);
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
      setServiceForm(EMPTY_SERVICE_FORM);
      notify(res.demo ? 'Service updated in temporary preview.' : 'Service saved to Supabase.');
    } catch (err) {
      notify(err.message || 'Failed to save service.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleToggleServiceActive = async (svc) => {
    setBusy(true);
    try {
      await upsertService({ ...svc, is_active: svc.is_active === false });
      notify(`${svc.title} ${svc.is_active === false ? 'enabled' : 'disabled'}.`);
    } catch (err) {
      notify(err.message || 'Could not update service status.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleDesignPhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (isDemoMode) {
      const reader = new FileReader();
      reader.onload = () => {
        setGalleryForm((prev) => ({ ...prev, image_url: String(reader.result || '') }));
        notify('Photo loaded into temporary browser preview.');
      };
      reader.readAsDataURL(file);
      return;
    }

    setUploadingPhoto(true);
    try {
      const publicUrl = await uploadBoutiqueImage(file, 'designs');
      setGalleryForm((prev) => ({ ...prev, image_url: publicUrl }));
      notify('Design image uploaded to Supabase Storage!');
    } catch (err) {
      notify(err.message || 'Photo upload failed.', 'error');
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleSaveGalleryItem = async (e) => {
    e.preventDefault();
    if (!galleryForm.title.trim() || !galleryForm.image_url.trim()) {
      notify('Please provide a design title and unique image.', 'error');
      return;
    }
    setBusy(true);
    try {
      const res = await upsertGalleryItem({
        ...(editingGalleryId ? { id: editingGalleryId } : {}),
        ...galleryForm,
      });
      setEditingGalleryId(null);
      setGalleryForm(EMPTY_GALLERY_FORM);
      notify(
        res.demo
          ? 'Design updated in temporary browser preview.'
          : 'Design saved to Supabase.'
      );
    } catch (err) {
      notify(err.message || 'Failed to save design.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleToggleDesignActive = async (item) => {
    setBusy(true);
    try {
      await upsertGalleryItem({ ...item, is_active: item.is_active === false });
      notify(`${item.title} ${item.is_active === false ? 'enabled' : 'disabled'}.`);
    } catch (err) {
      notify(err.message || 'Could not update design visibility.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveReview = async (e) => {
    e.preventDefault();
    if (!reviewForm.author_name.trim() || !reviewForm.quote.trim()) return;
    setBusy(true);
    try {
      const res = await upsertTestimonial({
        ...(editingReviewId ? { id: editingReviewId } : {}),
        ...reviewForm,
      });
      setEditingReviewId(null);
      setReviewForm(EMPTY_REVIEW_FORM);
      notify(res.demo ? 'Review saved in temporary preview.' : 'Customer review saved to Supabase.');
    } catch (err) {
      notify(err.message || 'Failed to save review.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleToggleReviewApproval = async (review) => {
    setBusy(true);
    try {
      await upsertTestimonial({ ...review, is_approved: !review.is_approved });
      notify(
        !review.is_approved
          ? 'Review approved for public display.'
          : 'Review moved back to pending approval.'
      );
    } catch (err) {
      notify(err.message || 'Could not update review approval.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const executeConfirmedDelete = async () => {
    if (!confirmState) return;
    setBusy(true);
    try {
      if (confirmState.kind === 'service') await deleteService(confirmState.id);
      if (confirmState.kind === 'gallery') await deleteGalleryItem(confirmState.id);
      if (confirmState.kind === 'review') await deleteTestimonial(confirmState.id);
      if (confirmState.kind === 'enquiry') await deleteEnquiry(confirmState.id);
      notify(`${confirmState.label} deleted.`);
    } catch (err) {
      notify(err.message || 'Delete failed.', 'error');
    } finally {
      setBusy(false);
      setConfirmState(null);
    }
  };

  const isAuthenticated = isDemoMode ? demoAuthorized : Boolean(session);

  // Summary metrics
  const activeServicesCount = services.filter((s) => s.is_active !== false).length;
  const activeDesignsCount = gallery.filter((g) => g.is_active !== false).length;
  const approvedGenuineReviewsCount = testimonials.filter(
    (t) => t.is_approved === true && !t.is_sample
  ).length;
  const pendingEnquiriesCount = enquiries.filter((e) => e.status === 'pending').length;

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

  // LOGIN GATE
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
                  Manage services &amp; prices, design gallery photos, customer reviews, appointment enquiries, and website content securely.
                </p>
              </div>
              <p className="text-[11px] text-[#F5E6C8]/65">
                Protected by Supabase Authentication &amp; Row Level Security. Public account registration is disabled.
              </p>
            </div>

            <div className="md:col-span-7 p-8 space-y-6">
              {isDemoMode ? (
                <div className="space-y-5">
                  <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950 space-y-2">
                    <div className="flex items-center gap-2 font-semibold text-sm">
                      <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                      <span>Supabase Environment Variables Not Configured</span>
                    </div>
                    <p className="text-xs leading-relaxed">
                      <code>VITE_SUPABASE_URL</code> and{' '}
                      <code>VITE_SUPABASE_PUBLISHABLE_KEY</code> are missing. Add them to{' '}
                      <code>.env.local</code> and Netlify before using live cloud persistence.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setDemoAuthorized(true)}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#4A0018] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5E6C8] hover:bg-[#680021] transition cursor-pointer"
                  >
                    <LockKeyhole className="w-4 h-4 text-[#D6A64B]" />
                    Preview Admin Interface (Non-Persistent)
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSupabaseLogin} className="space-y-4">
                  <div>
                    <h2 className="font-editorial text-3xl font-semibold text-[#4A0018]">
                      Authorized Admin Login
                    </h2>
                    <p className="text-xs text-[#24151B]/70 mt-1">
                      Sign in with your Supabase Auth boutique owner credentials.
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
                      autoComplete="email"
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
                      autoComplete="current-password"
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

          <SetupGuideCard isDemoMode={isDemoMode} tablesMissing={tablesMissing} />
        </div>
      </div>
    );
  }

  // AUTHENTICATED ADMIN DASHBOARD
  return (
    <div className="min-h-screen bg-[#FBF6EF] text-[#24151B]">
      <SeoHead routeKey="admin" includeStructuredData={false} />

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
              {isDemoMode ? 'Exit Preview' : 'Sign Out'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {isDemoMode && (
          <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-amber-950">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm leading-relaxed">
                <strong>Non-Persistent Preview Mode:</strong> Supabase credentials are not configured, so changes here are temporary browser previews only. Configure Supabase to persist changes for website visitors.
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                resetDemoPreview();
                notify('Preview reset to default boutique content.');
              }}
              className="inline-flex items-center gap-1.5 shrink-0 rounded-full border border-amber-400 bg-white px-4 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Preview
            </button>
          </div>
        )}

        {!isDemoMode && tablesMissing && (
          <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-amber-950">
            <div className="flex items-start gap-3">
              <Database className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm leading-relaxed">
                <strong>Supabase Connected — Tables Not Created Yet:</strong> Please run{' '}
                <code>supabase/schema.sql</code> in your Supabase SQL Editor to create{' '}
                <code>site_settings</code>, <code>services</code>, <code>gallery_items</code>,{' '}
                <code>testimonials</code>, <code>appointment_enquiries</code>, and the{' '}
                <code>boutique-gallery</code> storage bucket.
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('setup')}
              className="shrink-0 rounded-full bg-[#4A0018] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F5E6C8] cursor-pointer"
            >
              Open Setup Guide
            </button>
          </div>
        )}

        {!isDemoMode && !tablesMissing && isDatabaseEmpty && (
          <div className="rounded-2xl border border-[#D6A64B]/60 bg-[#F5E6C8]/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Database className="w-5 h-5 text-[#4A0018] shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-[#24151B]">
                <strong>Connected to Supabase!</strong> Your tables are ready and currently empty. Seed the existing 10 services, 8 designs, and Gudimangalam shop settings into Supabase without overwriting existing data.
              </div>
            </div>
            <button
              type="button"
              disabled={busy}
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
              Seed Initial Content
            </button>
          </div>
        )}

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

        {/* Navigation Tabs */}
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
                {tab.id === 'enquiries' && pendingEnquiriesCount > 0 && (
                  <span className="ml-0.5 rounded-full bg-[#D6A64B] px-1.5 py-0.5 text-[10px] text-[#24151B]">
                    {pendingEnquiriesCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* TAB 0: DASHBOARD OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  label: 'Total Services',
                  value: services.length,
                  sub: `${activeServicesCount} active on website`,
                  tab: 'services',
                  icon: Scissors,
                },
                {
                  label: 'Total Designs',
                  value: gallery.length,
                  sub: `${activeDesignsCount} visible in gallery`,
                  tab: 'gallery',
                  icon: ImageIcon,
                },
                {
                  label: 'Customer Reviews',
                  value: testimonials.length,
                  sub: `${approvedGenuineReviewsCount} approved genuine`,
                  tab: 'testimonials',
                  icon: MessageSquareQuote,
                },
                {
                  label: 'Appointment Enquiries',
                  value: enquiries.length,
                  sub: `${pendingEnquiriesCount} pending follow-up`,
                  tab: 'enquiries',
                  icon: CalendarClock,
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <button
                    key={card.label}
                    type="button"
                    onClick={() => setActiveTab(card.tab)}
                    className="text-left rounded-2xl bg-white border border-[#D6A64B]/35 p-6 shadow-sm hover:border-[#D6A64B] hover:shadow-md transition cursor-pointer space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#680021]">
                        {card.label}
                      </span>
                      <span className="w-9 h-9 rounded-full bg-[#4A0018] text-[#D6A64B] flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </span>
                    </div>
                    <p className="font-editorial text-4xl font-semibold text-[#4A0018]">
                      {card.value}
                    </p>
                    <p className="text-xs text-[#24151B]/70">{card.sub}</p>
                  </button>
                );
              })}
            </div>

            {/* Recent Appointment Enquiries */}
            <div className="rounded-3xl bg-white border border-[#D6A64B]/35 p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-editorial text-2xl font-semibold text-[#4A0018]">
                  Recent Appointment Enquiries
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab('enquiries')}
                  className="text-xs font-semibold uppercase tracking-wider text-[#680021] hover:text-[#4A0018] cursor-pointer"
                >
                  Manage All →
                </button>
              </div>

              {enquiries.length === 0 ? (
                <p className="text-sm text-[#24151B]/70 py-4">
                  No appointment enquiries recorded yet. Submissions from the Book an Appointment modal will appear here once Supabase tables are active.
                </p>
              ) : (
                <div className="divide-y divide-[#D6A64B]/20">
                  {enquiries.slice(0, 5).map((enq) => (
                    <div
                      key={enq.id}
                      className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <p className="font-semibold text-sm text-[#4A0018]">
                          {enq.customer_name} •{' '}
                          <span className="text-[#680021]">{enq.service_name}</span>
                        </p>
                        <p className="text-xs text-[#24151B]/70">
                          {enq.customer_phone}
                          {enq.preferred_date ? ` • Date: ${enq.preferred_date}` : ''}
                        </p>
                      </div>
                      <span className="self-start sm:self-center rounded-full bg-[#F5E6C8] px-3 py-1 text-[11px] font-semibold uppercase text-[#4A0018]">
                        {enq.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 1: WEBSITE CONTENT MANAGEMENT */}
        {activeTab === 'settings' && (
          <form
            onSubmit={handleSaveSettings}
            className="rounded-3xl bg-white border border-[#D6A64B]/35 p-6 sm:p-8 shadow-sm space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D6A64B]/20 pb-4">
              <div>
                <h2 className="font-editorial text-3xl font-semibold text-[#4A0018]">
                  Website Content &amp; Shop Settings
                </h2>
                <p className="text-xs text-[#24151B]/70">
                  Manage Homepage, About section, Contact details, and Footer text.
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
                  Shop Description (Home &amp; Footer)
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
                  Homepage Hero Heading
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
                  Homepage Hero Supporting Text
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
                  About Story Heading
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
                  About Story Paragraph 1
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
                  About Story Paragraph 2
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

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Google Maps Embed URL (Optional)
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

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Footer Copyright Note (Optional override)
                </label>
                <input
                  type="text"
                  value={settingsForm.footer_note || ''}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, footer_note: e.target.value })
                  }
                  placeholder="Leave blank to use default copyright"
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
                {editingServiceId ? 'Edit Service' : 'Add Service'}
              </h2>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Service Name
                </label>
                <input
                  type="text"
                  required
                  value={serviceForm.title}
                  onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                  placeholder="e.g. Normal Blouse"
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                    Primary Price
                  </label>
                  <input
                    type="text"
                    required
                    value={serviceForm.price_label}
                    onChange={(e) =>
                      setServiceForm({ ...serviceForm, price_label: e.target.value })
                    }
                    placeholder="₹170"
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
                  Secondary Charge (Optional, e.g. Stitching Charge — ₹600)
                </label>
                <input
                  type="text"
                  value={serviceForm.secondary_price_label}
                  onChange={(e) =>
                    setServiceForm({ ...serviceForm, secondary_price_label: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Upload Service Image (Supabase Storage)
                </label>
                <label className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-[#D6A64B] bg-[#FBF6EF] px-4 py-2.5 text-xs font-semibold text-[#4A0018] cursor-pointer hover:bg-[#F5E6C8]/50">
                  <Upload className="w-4 h-4 text-[#680021]" />
                  <span>{uploadingServiceImg ? 'Uploading...' : 'Choose Image File'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleServiceImageUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Image URL
                </label>
                <input
                  type="text"
                  required
                  value={serviceForm.image_url}
                  onChange={(e) => setServiceForm({ ...serviceForm, image_url: e.target.value })}
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Notes / Description (Optional)
                </label>
                <textarea
                  rows={2}
                  value={serviceForm.description}
                  onChange={(e) =>
                    setServiceForm({ ...serviceForm, description: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2 text-sm"
                />
              </div>

              <label className="flex items-center gap-2 text-xs font-medium text-[#4A0018]">
                <input
                  type="checkbox"
                  checked={serviceForm.is_active !== false}
                  onChange={(e) =>
                    setServiceForm({ ...serviceForm, is_active: e.target.checked })
                  }
                />
                Enabled on public Services page
              </label>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={busy || uploadingServiceImg}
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
                      setServiceForm(EMPTY_SERVICE_FORM);
                    }}
                    className="rounded-full border border-[#D6A64B]/40 px-4 py-2 text-xs font-semibold text-[#4A0018] cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {services.map((svc) => {
                const isActive = svc.is_active !== false;
                return (
                  <div
                    key={svc.id}
                    className={`rounded-2xl bg-white border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm ${
                      isActive ? 'border-[#D6A64B]/30' : 'border-gray-200 opacity-70'
                    }`}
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
                          {!isActive && (
                            <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-gray-600">
                              Disabled
                            </span>
                          )}
                        </div>
                        {svc.secondary_price_label && (
                          <p className="text-xs font-medium text-[#680021] mt-0.5">
                            {svc.secondary_price_label}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleToggleServiceActive(svc)}
                        title={isActive ? 'Disable service' : 'Enable service'}
                        aria-label={`${isActive ? 'Disable' : 'Enable'} ${svc.title}`}
                        className="inline-flex items-center gap-1 rounded-full border border-[#D6A64B]/45 px-3 py-1.5 text-xs font-semibold text-[#4A0018] hover:bg-[#F5E6C8]/50 cursor-pointer"
                      >
                        {isActive ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                        {isActive ? 'Enabled' : 'Hidden'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingServiceId(svc.id);
                          setServiceForm({
                            title: svc.title,
                            description: svc.description || '',
                            price_label: svc.price_label,
                            secondary_price_label: svc.secondary_price_label || '',
                            image_url: svc.image_url,
                            icon_name: svc.icon_name || 'Sparkles',
                            is_active: svc.is_active !== false,
                          });
                        }}
                        className="inline-flex items-center gap-1 rounded-full border border-[#D6A64B]/45 px-3 py-1.5 text-xs font-semibold text-[#4A0018] hover:bg-[#F5E6C8]/50 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmState({
                            kind: 'service',
                            id: svc.id,
                            label: svc.title,
                            title: 'Delete Service',
                            message: `Delete "${svc.title}" from your Services list?`,
                          })
                        }
                        aria-label={`Delete ${svc.title}`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-red-200 text-red-700 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: OUR DESIGNS */}
        {activeTab === 'gallery' && (
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleSaveGalleryItem}
              className="lg:col-span-4 rounded-3xl bg-white border border-[#D6A64B]/35 p-6 shadow-sm space-y-4"
            >
              <h2 className="font-editorial text-2xl font-semibold text-[#4A0018]">
                {editingGalleryId ? 'Edit Design' : 'Add Design Photo'}
              </h2>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  {editingGalleryId ? 'Replace Image' : 'Upload Image'}{' '}
                  {isDemoMode ? '(Preview)' : '(Supabase Storage)'}
                </label>
                <label className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-[#D6A64B] bg-[#FBF6EF] px-4 py-3 text-xs font-semibold text-[#4A0018] cursor-pointer hover:bg-[#F5E6C8]/50">
                  <Upload className="w-4 h-4 text-[#680021]" />
                  <span>{uploadingPhoto ? 'Uploading...' : 'Choose Image File'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleDesignPhotoUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Image URL
                </label>
                <input
                  type="text"
                  required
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

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                    Category
                  </label>
                  <select
                    value={galleryForm.category}
                    onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}
                    className="w-full rounded-xl border border-[#D6A64B]/40 px-3 py-2 text-sm"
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
                    Frame Aspect
                  </label>
                  <select
                    value={galleryForm.aspect}
                    onChange={(e) => setGalleryForm({ ...galleryForm, aspect: e.target.value })}
                    className="w-full rounded-xl border border-[#D6A64B]/40 px-3 py-2 text-sm"
                  >
                    <option value="portrait">Portrait</option>
                    <option value="square">Square</option>
                    <option value="landscape">Landscape</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Description / Caption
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

              <label className="flex items-center gap-2 text-xs font-medium text-[#4A0018]">
                <input
                  type="checkbox"
                  checked={galleryForm.is_active !== false}
                  onChange={(e) =>
                    setGalleryForm({ ...galleryForm, is_active: e.target.checked })
                  }
                />
                Visible on public Our Designs page
              </label>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={busy || uploadingPhoto}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#4A0018] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F5E6C8] cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-[#D6A64B]" />
                  {editingGalleryId ? 'Update Design' : 'Add to Gallery'}
                </button>
                {editingGalleryId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingGalleryId(null);
                      setGalleryForm(EMPTY_GALLERY_FORM);
                    }}
                    className="rounded-full border border-[#D6A64B]/40 px-4 py-2 text-xs font-semibold text-[#4A0018] cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
              {gallery.map((item) => {
                const isActive = item.is_active !== false;
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl overflow-hidden bg-white border shadow-sm flex flex-col ${
                      isActive ? 'border-[#D6A64B]/30' : 'border-gray-200 opacity-70'
                    }`}
                  >
                    <div className="relative aspect-[4/3] bg-[#4A0018]">
                      <img
                        src={item.image_url}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      <span
                        className={`absolute top-3 left-3 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase ${
                          isActive
                            ? 'bg-[#4A0018]/90 text-[#F5E6C8] border border-[#D6A64B]/50'
                            : 'bg-gray-800/90 text-white'
                        }`}
                      >
                        {isActive ? 'Active' : 'Disabled'}
                      </span>
                    </div>
                    <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#680021]">
                          {item.category}
                        </span>
                        <h3 className="font-editorial text-xl font-semibold text-[#4A0018]">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[#24151B]/75 mt-1">{item.caption}</p>
                      </div>

                      <div className="pt-2 border-t border-[#D6A64B]/20 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => handleToggleDesignActive(item)}
                          className="inline-flex items-center gap-1 rounded-full border border-[#D6A64B]/45 px-3 py-1.5 text-xs font-semibold text-[#4A0018] hover:bg-[#F5E6C8]/50 cursor-pointer"
                        >
                          {isActive ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                          {isActive ? 'Enabled' : 'Hidden'}
                        </button>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingGalleryId(item.id);
                              setGalleryForm({
                                title: item.title,
                                caption: item.caption,
                                category: item.category,
                                image_url: item.image_url,
                                aspect: item.aspect || 'portrait',
                                is_active: item.is_active !== false,
                              });
                            }}
                            className="inline-flex items-center gap-1 rounded-full border border-[#D6A64B]/45 px-3 py-1.5 text-xs font-semibold text-[#4A0018] hover:bg-[#F5E6C8]/50 cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setConfirmState({
                                kind: 'gallery',
                                id: item.id,
                                label: item.title,
                                title: 'Delete Design',
                                message: `Delete "${item.title}" from Our Designs?`,
                              })
                            }
                            aria-label={`Delete ${item.title}`}
                            className="w-8 h-8 rounded-full border border-red-200 text-red-700 hover:bg-red-50 flex items-center justify-center cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 4: CUSTOMER REVIEWS */}
        {activeTab === 'testimonials' && (
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleSaveReview}
              className="lg:col-span-5 rounded-3xl bg-white border border-[#D6A64B]/35 p-6 shadow-sm space-y-4"
            >
              <h2 className="font-editorial text-2xl font-semibold text-[#4A0018]">
                {editingReviewId ? 'Edit Customer Review' : 'Add Genuine Customer Review'}
              </h2>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Customer Name
                </label>
                <input
                  type="text"
                  required
                  value={reviewForm.author_name}
                  onChange={(e) => setReviewForm({ ...reviewForm, author_name: e.target.value })}
                  placeholder="Verified customer name"
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                    Service / Occasion
                  </label>
                  <input
                    type="text"
                    required
                    value={reviewForm.occasion}
                    onChange={(e) => setReviewForm({ ...reviewForm, occasion: e.target.value })}
                    placeholder="e.g. Aari Work Blouse"
                    className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                    Rating (1–5)
                  </label>
                  <select
                    value={reviewForm.rating}
                    onChange={(e) =>
                      setReviewForm({ ...reviewForm, rating: Number(e.target.value) })
                    }
                    className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2 text-sm"
                  >
                    {[5, 4, 3, 2, 1].map((r) => (
                      <option key={r} value={r}>
                        {r} Stars
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A0018] mb-1">
                  Review Quote
                </label>
                <textarea
                  rows={3}
                  required
                  value={reviewForm.quote}
                  onChange={(e) => setReviewForm({ ...reviewForm, quote: e.target.value })}
                  className="w-full rounded-xl border border-[#D6A64B]/40 px-3.5 py-2 text-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-xs text-[#24151B]">
                  <input
                    type="checkbox"
                    checked={reviewForm.is_approved}
                    onChange={(e) =>
                      setReviewForm({ ...reviewForm, is_approved: e.target.checked })
                    }
                  />
                  Approved for public website (only approved genuine reviews appear publicly)
                </label>

                <label className="flex items-center gap-2 text-xs text-[#24151B]">
                  <input
                    type="checkbox"
                    checked={reviewForm.is_sample}
                    onChange={(e) =>
                      setReviewForm({ ...reviewForm, is_sample: e.target.checked })
                    }
                  />
                  Mark as Sample/Demo (never shown on public website)
                </label>
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={busy}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#4A0018] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F5E6C8] cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-[#D6A64B]" />
                  {editingReviewId ? 'Update Review' : 'Save Review'}
                </button>
                {editingReviewId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingReviewId(null);
                      setReviewForm(EMPTY_REVIEW_FORM);
                    }}
                    className="rounded-full border border-[#D6A64B]/40 px-4 py-2 text-xs font-semibold text-[#4A0018] cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {testimonials.length === 0 ? (
                <div className="rounded-2xl bg-white border border-[#D6A64B]/30 p-8 text-center text-sm text-[#24151B]/70">
                  No customer reviews stored yet. Only genuine approved reviews added here will be shown publicly.
                </div>
              ) : (
                testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-2xl bg-white border border-[#D6A64B]/30 p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 shadow-sm"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-sm text-[#4A0018]">{t.author_name}</h3>
                        <span className="text-xs text-[#680021]">• {t.occasion}</span>
                        <span className="inline-flex items-center gap-0.5 text-xs text-[#D6A64B]">
                          <Star className="w-3.5 h-3.5 fill-[#D6A64B]" />
                          {t.rating || 5}
                        </span>
                        {t.is_sample ? (
                          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-amber-900">
                            Sample / Hidden
                          </span>
                        ) : t.is_approved ? (
                          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-emerald-900">
                            Approved Genuine
                          </span>
                        ) : (
                          <span className="rounded-full bg-[#F5E6C8] px-2.5 py-0.5 text-[10px] font-semibold uppercase text-[#680021]">
                            Pending Approval
                          </span>
                        )}
                      </div>
                      <p className="font-editorial text-lg italic text-[#24151B]">“{t.quote}”</p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {!t.is_sample && (
                        <button
                          type="button"
                          onClick={() => handleToggleReviewApproval(t)}
                          className="inline-flex items-center gap-1 rounded-full border border-[#D6A64B]/45 px-3 py-1.5 text-xs font-semibold text-[#4A0018] hover:bg-[#F5E6C8]/50 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          {t.is_approved ? 'Unapprove' : 'Approve'}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setEditingReviewId(t.id);
                          setReviewForm({
                            author_name: t.author_name,
                            occasion: t.occasion,
                            quote: t.quote,
                            rating: t.rating || 5,
                            is_sample: Boolean(t.is_sample),
                            is_approved: Boolean(t.is_approved),
                          });
                        }}
                        className="inline-flex items-center gap-1 rounded-full border border-[#D6A64B]/45 px-3 py-1.5 text-xs font-semibold text-[#4A0018] hover:bg-[#F5E6C8]/50 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmState({
                            kind: 'review',
                            id: t.id,
                            label: t.author_name,
                            title: 'Delete Review',
                            message: `Delete review by "${t.author_name}"?`,
                          })
                        }
                        aria-label={`Delete review by ${t.author_name}`}
                        className="w-8 h-8 rounded-full border border-red-200 text-red-700 hover:bg-red-50 flex items-center justify-center shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 5: APPOINTMENT ENQUIRIES */}
        {activeTab === 'enquiries' && (
          <div className="rounded-3xl bg-white border border-[#D6A64B]/35 p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D6A64B]/20 pb-4">
              <div>
                <h2 className="font-editorial text-3xl font-semibold text-[#4A0018]">
                  Appointment Enquiries
                </h2>
                <p className="text-xs text-[#24151B]/70">
                  Track booking requests, update enquiry status, or follow up via WhatsApp.
                </p>
              </div>
              <a
                href={buildWhatsAppUrl('Hi, checking Varahi Fashion appointment enquiries.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#4A0018] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F5E6C8]"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#D6A64B]" />
                Open Business WhatsApp
              </a>
            </div>

            {enquiries.length === 0 ? (
              <p className="text-sm text-[#24151B]/70 py-8 text-center">
                No appointment enquiries recorded yet.
              </p>
            ) : (
              <div className="space-y-3">
                {enquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="rounded-2xl border border-[#D6A64B]/30 bg-[#FBF6EF]/60 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-base text-[#4A0018]">
                          {enq.customer_name}
                        </h3>
                        <span className="rounded-full bg-[#F5E6C8] px-2.5 py-0.5 text-xs font-semibold text-[#680021]">
                          {enq.service_name}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#24151B]/85">
                        Phone: <strong>{enq.customer_phone}</strong>
                        {enq.preferred_date ? ` • Preferred Date: ${enq.preferred_date}` : ''}
                      </p>
                      {enq.notes && (
                        <p className="text-xs text-[#24151B]/70">Notes: {enq.notes}</p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <select
                        value={enq.status}
                        onChange={async (e) => {
                          try {
                            await updateEnquiryStatus(enq.id, e.target.value);
                            notify(`Enquiry status updated to ${e.target.value}.`);
                          } catch (err) {
                            notify(err.message || 'Status update failed.', 'error');
                          }
                        }}
                        aria-label={`Update status for ${enq.customer_name}`}
                        className="rounded-full border border-[#D6A64B]/50 bg-white px-3 py-1.5 text-xs font-semibold uppercase text-[#4A0018]"
                      >
                        {ENQUIRY_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>

                      <a
                        href={buildWhatsAppUrl(
                          `Hello ${enq.customer_name}, thank you for contacting Varahi Fashion regarding ${enq.service_name}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-1.5 text-xs font-semibold text-white hover:brightness-95"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        WhatsApp
                      </a>

                      <button
                        type="button"
                        onClick={() =>
                          setConfirmState({
                            kind: 'enquiry',
                            id: enq.id,
                            label: enq.customer_name,
                            title: 'Delete Enquiry',
                            message: `Delete appointment enquiry from "${enq.customer_name}"?`,
                          })
                        }
                        aria-label={`Delete enquiry from ${enq.customer_name}`}
                        className="w-8 h-8 rounded-full border border-red-200 text-red-700 hover:bg-red-50 flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 6: SUPABASE SETUP GUIDE */}
        {activeTab === 'setup' && (
          <SetupGuideCard isDemoMode={isDemoMode} tablesMissing={tablesMissing} />
        )}
      </main>

      <ConfirmDialog
        isOpen={Boolean(confirmState)}
        title={confirmState?.title}
        message={confirmState?.message}
        busy={busy}
        onCancel={() => setConfirmState(null)}
        onConfirm={executeConfirmedDelete}
      />
    </div>
  );
}
