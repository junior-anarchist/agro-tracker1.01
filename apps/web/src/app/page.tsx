import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-surface-bright">
      {/* Header */}
      <header className="flex justify-between items-center h-16 px-8 border-b border-outline-variant">
        <div className="flex items-center space-x-2">
          <span className="text-primary font-bold text-xl">Agro-Tracker</span>
          <span className="text-secondary text-sm">Precision Intelligence</span>
        </div>
        <div className="flex items-center space-x-4">
          <Link href="/login" className="px-4 py-2 text-primary font-medium hover:bg-surface-container-low rounded-lg transition-colors">
            Sign in
          </Link>
          <Link href="/register" className="px-4 py-2 bg-primary text-white font-medium rounded-lg hover:bg-forest-muted transition-colors">
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center py-24 px-8 text-center">
        <h1 className="text-5xl font-bold text-primary max-w-3xl leading-tight">
          Modern Agriculture,<br />Intelligent Decisions
        </h1>
        <p className="text-xl text-secondary mt-6 max-w-2xl">
          Track market prices, manage your farms, connect with experts, and make data-driven decisions—all in one powerful platform.
        </p>
        <div className="flex space-x-4 mt-10">
          <Link href="/register" className="px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-forest-muted transition-colors text-lg">
            Start Free Trial
          </Link>
          <Link href="/login" className="px-8 py-4 border border-outline text-primary font-semibold rounded-lg hover:bg-surface-container-low transition-colors text-lg">
            View Demo
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-primary text-center mb-12">Everything you need to succeed</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: 'trending_up',
                title: 'Market Intelligence',
                description: 'Real-time prices across 45+ national depots. Historical trends and AI-powered forecasts.',
              },
              {
                icon: 'agriculture',
                title: 'Farm Management',
                description: 'Track fields, crops, harvests, expenses, and revenue in one place.',
              },
              {
                icon: 'forum',
                title: 'Expert Community',
                description: 'Connect with verified agricultural experts. Get answers to your questions.',
              },
              {
                icon: 'analytics',
                title: 'Advanced Analytics',
                description: 'Visualize your farm performance with charts, reports, and insights.',
              },
              {
                icon: 'menu_book',
                title: 'Knowledge Base',
                description: 'Access articles, guides, and best practices from farming experts.',
              },
              {
                icon: 'notifications_active',
                title: 'Smart Alerts',
                description: 'Get notified when prices hit your targets or weather changes.',
              },
            ].map((feature) => (
              <div key={feature.title} className="bento-card p-6">
                <span className="material-symbols-outlined text-primary text-4xl">{feature.icon}</span>
                <h3 className="text-lg font-bold text-primary mt-4">{feature.title}</h3>
                <p className="text-secondary mt-2">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-8 bg-primary text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Ready to transform your farming?</h2>
        <p className="text-primary-fixed text-lg mb-8">Join 10,000+ farmers across Kenya today</p>
        <Link href="/register" className="inline-block px-8 py-4 bg-white text-primary font-semibold rounded-lg hover:bg-primary-fixed transition-colors text-lg">
          Get Started Free
        </Link>
      </section>

      {/* Footer */}
      <footer className="py-8 px-8 border-t border-outline-variant">
        <div className="max-w-6xl mx-auto flex justify-between items-center text-secondary text-sm">
          <span>© 2026 Agro-Tracker. All rights reserved.</span>
          <div className="flex space-x-6">
            <Link href="/privacy" className="hover:text-primary">Privacy</Link>
            <Link href="/terms" className="hover:text-primary">Terms</Link>
            <Link href="/support" className="hover:text-primary">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
