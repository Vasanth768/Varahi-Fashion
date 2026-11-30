import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  DEFAULT_SITE_SETTINGS,
  DEFAULT_SERVICES,
  DEFAULT_GALLERY,
  DEFAULT_TESTIMONIALS,
} from '../data/defaultSiteData';

const DEMO_STORAGE_KEY = 'varahi_fashion_demo_state_v1';

const SiteDataContext = createContext(null);

function loadDemoState() {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveDemoState(state) {
  try {
    localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

function isMissingTableError(err) {
  if (!err) return false;
  const code = String(err.code || '');
  const msg = String(err.message || '');
  return (
    code === 'PGRST205' ||
    code === '42P01' ||
    msg.includes('Could not find the table') ||
    msg.includes('does not exist')
  );
}

export function SiteDataProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SITE_SETTINGS);
  const [services, setServices] = useState(DEFAULT_SERVICES);
  const [gallery, setGallery] = useState(DEFAULT_GALLERY);
  const [testimonials, setTestimonials] = useState(DEFAULT_TESTIMONIALS);
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [syncError, setSyncError] = useState(null);
  const [isDatabaseEmpty, setIsDatabaseEmpty] = useState(false);
  const [tablesMissing, setTablesMissing] = useState(false);

  const isDemoMode = !isSupabaseConfigured;

  const fetchSiteData = useCallback(async () => {
    setLoading(true);
    setSyncError(null);

    if (!isSupabaseConfigured || !supabase) {
      const cached = loadDemoState();
      if (cached) {
        const cachedSettings = { ...DEFAULT_SITE_SETTINGS, ...(cached.settings || {}) };
        if (
          !cachedSettings.whatsapp_number ||
          cachedSettings.whatsapp_number.includes('90000') ||
          cachedSettings.whatsapp_number.includes('00000')
        ) {
          cachedSettings.whatsapp_number = DEFAULT_SITE_SETTINGS.whatsapp_number;
          cachedSettings.whatsapp_message = DEFAULT_SITE_SETTINGS.whatsapp_message;
        }
        if (
          !cachedSettings.phone_display ||
          cachedSettings.phone_display.includes('90000') ||
          cachedSettings.phone_display.includes('00000')
        ) {
          cachedSettings.phone_display = DEFAULT_SITE_SETTINGS.phone_display;
        }
        if (
          !cachedSettings.shop_address ||
          cachedSettings.shop_address.includes('[City]') ||
          cachedSettings.shop_address.includes('Placeholder')
        ) {
          cachedSettings.shop_address = DEFAULT_SITE_SETTINGS.shop_address;
          cachedSettings.maps_placeholder_note = DEFAULT_SITE_SETTINGS.maps_placeholder_note;
        }
        setSettings(cachedSettings);
        const oldServiceIds = new Set([
          'svc-designer-blouse',
          'svc-bridal-wear',
          'svc-custom-tailoring',
          'svc-aari-embroidery',
          'svc-chudidar-salwar',
          'svc-alterations',
        ]);
        const hasOldDefaults =
          cached.services?.some((s) => oldServiceIds.has(s.id)) ||
          cached.services?.some((s) => s.image_url?.endsWith('.jpg'));
        setServices(
          cached.services?.length && !hasOldDefaults ? cached.services : DEFAULT_SERVICES
        );
        const hasOldGalleryJpg = cached.gallery?.some((g) => g.image_url?.endsWith('.jpg'));
        setGallery(
          cached.gallery?.length && !hasOldGalleryJpg ? cached.gallery : DEFAULT_GALLERY
        );
        const nonSampleTestimonials = (cached.testimonials || []).filter((t) => !t.is_sample);
        setTestimonials(nonSampleTestimonials);
        setEnquiries(cached.enquiries || []);
      }
      setLoading(false);
      return;
    }

    try {
      const [settingsRes, servicesRes, galleryRes, testimonialsRes] = await Promise.all([
        supabase.from('site_settings').select('*').eq('id', 1).maybeSingle(),
        supabase.from('services').select('*').order('sort_order', { ascending: true }),
        supabase.from('gallery_items').select('*').order('sort_order', { ascending: true }),
        supabase.from('testimonials').select('*').order('sort_order', { ascending: true }),
      ]);

      const firstError =
        settingsRes.error || servicesRes.error || galleryRes.error || testimonialsRes.error;

      if (firstError) {
        if (isMissingTableError(firstError)) {
          setTablesMissing(true);
          setIsDatabaseEmpty(true);
          setLoading(false);
          return;
        }
        throw firstError;
      }

      setTablesMissing(false);

      const hasAnyDbContent =
        Boolean(settingsRes.data) ||
        (servicesRes.data?.length ?? 0) > 0 ||
        (galleryRes.data?.length ?? 0) > 0 ||
        (testimonialsRes.data?.length ?? 0) > 0;

      setIsDatabaseEmpty(!hasAnyDbContent);

      if (settingsRes.data) {
        setSettings({ ...DEFAULT_SITE_SETTINGS, ...settingsRes.data });
      }
      if (servicesRes.data?.length) {
        setServices(servicesRes.data);
      }
      if (galleryRes.data?.length) {
        setGallery(galleryRes.data);
      }
      if (testimonialsRes.data) {
        setTestimonials(testimonialsRes.data);
      }
    } catch (err) {
      setSyncError(err.message || 'Unable to fetch content from Supabase.');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchAdminEnquiries = useCallback(async () => {
    if (isDemoMode || !supabase || tablesMissing) return;
    const { data, error } = await supabase
      .from('appointment_enquiries')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      if (!isMissingTableError(error)) {
        setSyncError(error.message);
      }
      return;
    }
    setEnquiries(data || []);
  }, [isDemoMode, tablesMissing]);

  useEffect(() => {
    fetchSiteData();
  }, [fetchSiteData]);

  const updateSettings = async (updates) => {
    const nextSettings = { ...settings, ...updates, id: 1 };
    setSettings(nextSettings);

    if (isDemoMode) {
      saveDemoState({ settings: nextSettings, services, gallery, testimonials, enquiries });
      return { demo: true };
    }

    const { error } = await supabase
      .from('site_settings')
      .upsert({ ...nextSettings, updated_at: new Date().toISOString() });
    if (error) throw error;
    return { demo: false };
  };

  const upsertService = async (serviceInput) => {
    const isNew = !serviceInput.id || String(serviceInput.id).startsWith('local-');
    const slug =
      serviceInput.slug ||
      serviceInput.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    if (isDemoMode) {
      const item = {
        ...serviceInput,
        slug,
        id: serviceInput.id || `svc-${Date.now()}`,
        sort_order: serviceInput.sort_order ?? services.length + 1,
        is_active: serviceInput.is_active ?? true,
      };
      const nextServices = services.some((s) => s.id === item.id)
        ? services.map((s) => (s.id === item.id ? item : s))
        : [...services, item];
      setServices(nextServices);
      saveDemoState({ settings, services: nextServices, gallery, testimonials, enquiries });
      return { demo: true };
    }

    const payload = {
      title: serviceInput.title,
      slug,
      description: serviceInput.description || '',
      price_label: serviceInput.price_label || 'Custom Quote',
      secondary_price_label: serviceInput.secondary_price_label || '',
      image_url: serviceInput.image_url || '/images/custom-tailoring-boutique-atelier.webp',
      icon_name: serviceInput.icon_name || 'Sparkles',
      sort_order: Number(serviceInput.sort_order ?? services.length + 1),
      is_active: serviceInput.is_active ?? true,
    };

    if (!isNew && /^[0-9a-f-]{36}$/i.test(serviceInput.id)) {
      const { data, error } = await supabase
        .from('services')
        .update(payload)
        .eq('id', serviceInput.id)
        .select()
        .single();
      if (error) throw error;
      setServices((prev) => prev.map((s) => (s.id === data.id ? data : s)));
    } else {
      const { data, error } = await supabase.from('services').insert(payload).select().single();
      if (error) throw error;
      setServices((prev) => [...prev, data]);
    }
    return { demo: false };
  };

  const deleteService = async (id) => {
    if (isDemoMode) {
      const nextServices = services.filter((s) => s.id !== id);
      setServices(nextServices);
      saveDemoState({ settings, services: nextServices, gallery, testimonials, enquiries });
      return { demo: true };
    }

    if (/^[0-9a-f-]{36}$/i.test(id)) {
      const { error } = await supabase.from('services').delete().eq('id', id);
      if (error) throw error;
    }
    setServices((prev) => prev.filter((s) => s.id !== id));
    return { demo: false };
  };

  const upsertGalleryItem = async (itemInput) => {
    const isNew = !itemInput.id || !/^[0-9a-f-]{36}$/i.test(itemInput.id);

    if (isDemoMode) {
      const item = {
        ...itemInput,
        id: itemInput.id || `gal-${Date.now()}`,
        aspect: itemInput.aspect || 'portrait',
        is_active: itemInput.is_active ?? true,
        sort_order: itemInput.sort_order ?? gallery.length + 1,
      };
      const nextGallery = gallery.some((g) => g.id === item.id)
        ? gallery.map((g) => (g.id === item.id ? item : g))
        : [item, ...gallery];
      setGallery(nextGallery);
      saveDemoState({ settings, services, gallery: nextGallery, testimonials, enquiries });
      return { demo: true };
    }

    const payload = {
      title: itemInput.title,
      caption: itemInput.caption || '',
      category: itemInput.category,
      image_url: itemInput.image_url,
      aspect: itemInput.aspect || 'portrait',
      is_active: itemInput.is_active ?? true,
      sort_order: Number(itemInput.sort_order ?? gallery.length + 1),
    };

    if (!isNew) {
      const { data, error } = await supabase
        .from('gallery_items')
        .update(payload)
        .eq('id', itemInput.id)
        .select()
        .single();
      if (error) throw error;
      setGallery((prev) => prev.map((g) => (g.id === data.id ? data : g)));
    } else {
      const { data, error } = await supabase.from('gallery_items').insert(payload).select().single();
      if (error) throw error;
      setGallery((prev) => [data, ...prev]);
    }
    return { demo: false };
  };

  const deleteGalleryItem = async (id) => {
    if (isDemoMode) {
      const nextGallery = gallery.filter((g) => g.id !== id);
      setGallery(nextGallery);
      saveDemoState({ settings, services, gallery: nextGallery, testimonials, enquiries });
      return { demo: true };
    }

    if (/^[0-9a-f-]{36}$/i.test(id)) {
      const { error } = await supabase.from('gallery_items').delete().eq('id', id);
      if (error) throw error;
    }
    setGallery((prev) => prev.filter((g) => g.id !== id));
    return { demo: false };
  };

  const upsertTestimonial = async (itemInput) => {
    const isNew = !itemInput.id || !/^[0-9a-f-]{36}$/i.test(itemInput.id);

    if (isDemoMode) {
      const item = {
        ...itemInput,
        id: itemInput.id || `test-${Date.now()}`,
        rating: Number(itemInput.rating ?? 5),
        is_sample: Boolean(itemInput.is_sample),
        is_approved: Boolean(itemInput.is_approved ?? !itemInput.is_sample),
        sort_order: itemInput.sort_order ?? testimonials.length + 1,
      };
      const nextTestimonials = testimonials.some((t) => t.id === item.id)
        ? testimonials.map((t) => (t.id === item.id ? item : t))
        : [...testimonials, item];
      setTestimonials(nextTestimonials);
      saveDemoState({ settings, services, gallery, testimonials: nextTestimonials, enquiries });
      return { demo: true };
    }

    const payload = {
      author_name: itemInput.author_name,
      occasion: itemInput.occasion,
      quote: itemInput.quote,
      rating: Number(itemInput.rating ?? 5),
      is_sample: Boolean(itemInput.is_sample),
      is_approved: Boolean(itemInput.is_approved),
      sort_order: Number(itemInput.sort_order ?? testimonials.length + 1),
    };

    if (!isNew) {
      const { data, error } = await supabase
        .from('testimonials')
        .update(payload)
        .eq('id', itemInput.id)
        .select()
        .single();
      if (error) throw error;
      setTestimonials((prev) => prev.map((t) => (t.id === data.id ? data : t)));
    } else {
      const { data, error } = await supabase.from('testimonials').insert(payload).select().single();
      if (error) throw error;
      setTestimonials((prev) => [...prev, data]);
    }
    return { demo: false };
  };

  const deleteTestimonial = async (id) => {
    if (isDemoMode) {
      const nextTestimonials = testimonials.filter((t) => t.id !== id);
      setTestimonials(nextTestimonials);
      saveDemoState({ settings, services, gallery, testimonials: nextTestimonials, enquiries });
      return { demo: true };
    }

    if (/^[0-9a-f-]{36}$/i.test(id)) {
      const { error } = await supabase.from('testimonials').delete().eq('id', id);
      if (error) throw error;
    }
    setTestimonials((prev) => prev.filter((t) => t.id !== id));
    return { demo: false };
  };

  const submitAppointmentEnquiry = async (enquiryInput) => {
    const payload = {
      customer_name: enquiryInput.customer_name || 'Guest',
      customer_phone: enquiryInput.customer_phone || '',
      service_name: enquiryInput.service_name || 'Normal Blouse',
      preferred_date: enquiryInput.preferred_date || '',
      notes: enquiryInput.notes || '',
      status: 'pending',
    };

    if (isDemoMode || !supabase || tablesMissing) {
      const localItem = {
        ...payload,
        id: `enq-${Date.now()}`,
        created_at: new Date().toISOString(),
      };
      const next = [localItem, ...enquiries];
      setEnquiries(next);
      if (isDemoMode) {
        saveDemoState({ settings, services, gallery, testimonials, enquiries: next });
      }
      return { savedToSupabase: false };
    }

    const { error } = await supabase.from('appointment_enquiries').insert(payload);
    if (error) {
      return { savedToSupabase: false, error: error.message };
    }
    return { savedToSupabase: true };
  };

  const updateEnquiryStatus = async (id, status) => {
    if (isDemoMode) {
      const next = enquiries.map((e) => (e.id === id ? { ...e, status } : e));
      setEnquiries(next);
      saveDemoState({ settings, services, gallery, testimonials, enquiries: next });
      return;
    }

    const { data, error } = await supabase
      .from('appointment_enquiries')
      .update({ status })
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    setEnquiries((prev) => prev.map((e) => (e.id === data.id ? data : e)));
  };

  const deleteEnquiry = async (id) => {
    if (isDemoMode) {
      const next = enquiries.filter((e) => e.id !== id);
      setEnquiries(next);
      saveDemoState({ settings, services, gallery, testimonials, enquiries: next });
      return;
    }

    const { error } = await supabase.from('appointment_enquiries').delete().eq('id', id);
    if (error) throw error;
    setEnquiries((prev) => prev.filter((e) => e.id !== id));
  };

  const seedDefaultsToSupabase = async () => {
    if (isDemoMode || !supabase) return;

    const { error: settingsErr } = await supabase
      .from('site_settings')
      .upsert({ ...DEFAULT_SITE_SETTINGS, id: 1 });
    if (settingsErr) throw settingsErr;

    const { count: svcCount } = await supabase
      .from('services')
      .select('*', { count: 'exact', head: true });
    if (!svcCount) {
      const { error: svcErr } = await supabase.from('services').insert(
        DEFAULT_SERVICES.map(({ id: _id, ...rest }) => rest)
      );
      if (svcErr) throw svcErr;
    }

    const { count: galCount } = await supabase
      .from('gallery_items')
      .select('*', { count: 'exact', head: true });
    if (!galCount) {
      const { error: galErr } = await supabase.from('gallery_items').insert(
        DEFAULT_GALLERY.map(({ id: _id, ...rest }) => ({ ...rest, is_active: true }))
      );
      if (galErr) throw galErr;
    }

    await fetchSiteData();
  };

  const resetDemoPreview = () => {
    localStorage.removeItem(DEMO_STORAGE_KEY);
    setSettings(DEFAULT_SITE_SETTINGS);
    setServices(DEFAULT_SERVICES);
    setGallery(DEFAULT_GALLERY);
    setTestimonials(DEFAULT_TESTIMONIALS);
    setEnquiries([]);
  };

  return (
    <SiteDataContext.Provider
      value={{
        settings,
        services,
        gallery,
        testimonials,
        enquiries,
        loading,
        syncError,
        isDemoMode,
        isDatabaseEmpty,
        tablesMissing,
        refreshData: fetchSiteData,
        fetchAdminEnquiries,
        updateSettings,
        upsertService,
        deleteService,
        upsertGalleryItem,
        deleteGalleryItem,
        upsertTestimonial,
        deleteTestimonial,
        submitAppointmentEnquiry,
        updateEnquiryStatus,
        deleteEnquiry,
        seedDefaultsToSupabase,
        resetDemoPreview,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider');
  }
  return ctx;
}
