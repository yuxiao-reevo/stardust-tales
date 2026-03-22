import Link from 'next/link';
import { StarryBackground } from '@/components/layout/StarryBackground';

const features = [
  {
    emoji: '✨',
    title: 'Personalized Stories',
    description: 'Each story features your child as the main character, tailored to their age and interests.',
  },
  {
    emoji: '🎨',
    title: 'Beautiful Illustrations',
    description: 'Every page comes alive with magical illustrations that match the story mood.',
  },
  {
    emoji: '🔊',
    title: 'Read Aloud',
    description: 'Soothing narration brings stories to life with word-by-word highlighting.',
  },
  {
    emoji: '🌙',
    title: 'Sleep-Friendly',
    description: 'Stories are designed to calm and comfort, easing little ones into sweet dreams.',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen relative">
      <StarryBackground />

      {/* Hero */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
        <div className="mb-6 text-7xl sm:text-8xl">🌙</div>
        <h1 className="text-4xl sm:text-6xl font-bold text-gradient mb-4 max-w-3xl">
          Stardust Tales
        </h1>
        <p className="text-lg sm:text-xl text-muted max-w-xl mb-8">
          Magical, personalized bedtime stories crafted with AI for your little dreamers.
        </p>
        <div className="flex gap-4 flex-col sm:flex-row">
          <Link
            href="/signup"
            className="rounded-xl bg-primary hover:bg-primary-dark text-white font-bold py-3.5 px-8 text-lg transition-colors glow"
          >
            Start Dreaming
          </Link>
          <Link
            href="/login"
            className="rounded-xl bg-surface-light hover:bg-surface-light/80 text-foreground font-semibold py-3.5 px-8 text-lg transition-colors"
          >
            Sign In
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 pb-20 -mt-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {features.map((feature) => (
            <div key={feature.title} className="glass rounded-2xl p-6">
              <div className="text-4xl mb-3">{feature.emoji}</div>
              <h3 className="text-lg font-bold mb-1">{feature.title}</h3>
              <p className="text-sm text-muted">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 text-center py-8 text-sm text-muted">
        <p>Made with love for little dreamers everywhere.</p>
      </footer>
    </div>
  );
}
