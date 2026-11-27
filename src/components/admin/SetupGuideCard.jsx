import { CheckCircle2, Database, KeyRound, CloudUpload, ShieldCheck } from 'lucide-react';

const STEPS = [
  {
    icon: Database,
    title: '1. Create a Free Supabase Project',
    detail:
      'Sign in to supabase.com, create a project, and copy your Project URL and anon public key from Project Settings → API.',
  },
  {
    icon: ShieldCheck,
    title: '2. Run the SQL Schema & RLS Policies',
    detail:
      'Open the SQL Editor in Supabase and execute the full contents of supabase/schema.sql. This creates tables, Row Level Security policies, and the public boutique-gallery storage bucket.',
  },
  {
    icon: KeyRound,
    title: '3. Create Your Owner Admin Account',
    detail:
      'In Supabase Dashboard → Authentication → Users, click "Add user" and create the shop owner email and password. Never hardcode passwords in frontend code.',
  },
  {
    icon: CloudUpload,
    title: '4. Add Environment Variables (Local & Netlify)',
    detail:
      'Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local for local dev, and in Netlify → Site Configuration → Environment Variables before deploying.',
  },
];

export default function SetupGuideCard({ isDemoMode }) {
  return (
    <div className="rounded-3xl border border-[#D6A64B]/45 bg-white p-6 sm:p-8 shadow-[0_14px_40px_rgba(74,0,24,0.06)] space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#D6A64B]/25 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#680021]">
            Backend Setup Guide
          </p>
          <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#4A0018]">
            Connect Supabase for Live Cloud Publishing
          </h3>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold ${
            isDemoMode
              ? 'bg-[#F5E6C8] text-[#4A0018] border border-[#D6A64B]/60'
              : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          {isDemoMode ? 'Supabase Env Not Configured' : 'Supabase Connected'}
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
          Required Environment Variables (.env.local / Netlify)
        </p>
        <pre className="leading-relaxed">
{`VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key`}
        </pre>
      </div>
    </div>
  );
}
