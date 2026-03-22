import { StarryBackground } from '@/components/layout/StarryBackground';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 relative">
      <StarryBackground />
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gradient mb-2">Stardust Tales</h1>
          <p className="text-muted">Magical bedtime stories for your little ones</p>
        </div>
        <div className="glass rounded-2xl p-8">
          {children}
        </div>
      </div>
    </div>
  );
}
