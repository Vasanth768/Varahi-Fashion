import { CheckCircle2, Database, KeyRound, CloudUpload, ShieldCheck } from 'lucide-react';

const STEPS = [
  {
    icon: Database,
    title: '1. Connect Your Supabase Project',
    detail:
      'Copy your Project URL and Publishable (or Anon Public) key from Supabase → Project Settings → API / Connect.',
  },
  {
    icon: ShieldCheck,
    title: '2. Run the SQL Schema & RLS Policies',
    detail:
      'Open the SQL Editor in Supabase and execute supabase/schema.sql. It creates site_settings, services, gallery_items, testimonials, appointment_enquiries, Row Level Security policies, and the boutique-gallery storage bucket.',
  },
  {
    icon: KeyRound,
    title: '3. Create Your Owner Admin Account & Disable Public Signups',
    detail:
      'In Supabase → Authentication → Users, add the shop owner email/password. Under Authentication → Sign In / Providers, disable "Allow new users to sign up" so public visitors cannot register admin accounts.',
  },
  {
    icon: CloudUpload,
    title: '4. Configure Netlify Environment Variables',
    detail:
      'Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in .env.local (local) and Netlify → Site configuration → Environment variables.',
  },
];

export default function SetupGuideCard({ isDemoMode, tablesMissing }) {
  return (
    <div className="rounded-3xl border border-[#D6A64B]/45 bg-white p-6 sm:p-8 shadow-[0_14px_40px_rgba(74,0,24,0.06)] space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#D6A64B]/25 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#680021]">
            Backend Setup Guide
          </p>
          <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#4A0018]">
            Supabase Auth, Database &amp; Storage Setup
          </h3>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold ${
            isDemoMode || tablesMissing
              ? 'bg-[#F5E6C8] text-[#4A0018] border border-[#D6A64B]/60'
              : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          {isDemoMode
            ? 'Supabase Env Not Configured'
            : tablesMissing
            ? 'Connected — Run schema.sql in Supabase'
            : 'Supabase Connected & Ready'}
        </span>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {STEPS.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.title}
              className="rounded-2xl border border-[#D6A64B]/30 bg-[#FBF6EF]/80 p-4 space-y-2"
            >
              <div className="flex items-center gap-2.5 text-[#4A0018] font-semibold text-sm">
                <span className="w-8 h-8 rounded-full bg-[#4A0018] text-[#D6A64B] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </span>
                <span>{step.title}</span>
              </div>
              <p className="text-xs sm:text-sm text-[#24151B]/78 leading-relaxed">
                {step.detail}
              </p>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl bg-[#4A0018] text-[#F5E6C8] p-4 sm:p-5 text-xs font-mono overflow-x-auto">
        <p className="text-[#D6A64B] uppercase tracking-wider font-sans font-semibold mb-2">
          Environment Variables (.env.local / Netlify)
        </p>
        <pre className="leading-relaxed">
{`VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
VITE_SITE_URL=https://varahifashion.netlify.app`}
        </pre>
      </div>
    </div>
  );
}
