import { StarryBackground } from '@/components/layout/StarryBackground';
import { NavBar } from '@/components/layout/NavBar';
import { MobileNav } from '@/components/layout/MobileNav';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen relative">
      <StarryBackground />
      <NavBar />
      <main className="relative z-10 px-4 pb-24 pt-20 max-w-6xl mx-auto sm:pb-8">
        {children}
      </main>
      <MobileNav />
    </div>
  );
}
