'use client';

import { useAuth } from '@/hooks/useAuth';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
  const { user } = useAuth();
  const router = useRouter();
  const supabase = createClient();

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  }

  return (
    <div className="space-y-6 max-w-lg">
      <h1 className="text-2xl font-bold">Settings</h1>

      <div className="glass rounded-2xl p-6 space-y-4">
        <div>
          <label className="text-sm font-medium text-muted">Email</label>
          <p className="text-foreground">{user?.email ?? 'Loading...'}</p>
        </div>
        <div>
          <label className="text-sm font-medium text-muted">Name</label>
          <p className="text-foreground">{user?.user_metadata?.full_name ?? 'Not set'}</p>
        </div>
      </div>

      <button
        onClick={handleSignOut}
        className="rounded-xl bg-danger/20 text-danger font-semibold py-3 px-6 hover:bg-danger/30 transition-colors"
      >
        Sign Out
      </button>
    </div>
  );
}
