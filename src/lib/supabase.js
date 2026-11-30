import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim() || '';
const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() ||
  import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ||
  '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseKey &&
    !supabaseUrl.includes('your-project-id') &&
    !supabaseKey.includes('your-supabase-publishable') &&
    !supabaseKey.includes('your-supabase-anon-key')
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseKey)
  : null;

export const GALLERY_BUCKET = 'boutique-gallery';

/**
 * Uploads an image file to Supabase Storage and returns its public URL.
 */
export async function uploadBoutiqueImage(file, folder = 'gallery') {
  if (!supabase) {
    throw new Error('Supabase is not configured. Connect Supabase to upload permanent photos.');
  }

  const fileExt = file.name.split('.').pop()?.toLowerCase() || 'webp';
  const safeName = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${fileExt}`;

  const { error: uploadError } = await supabase.storage
    .from(GALLERY_BUCKET)
    .upload(safeName, file, { cacheControl: '3600', upsert: false });

  if (uploadError) {
    throw uploadError;
  }

  const { data } = supabase.storage.from(GALLERY_BUCKET).getPublicUrl(safeName);
  return data.publicUrl;
}
