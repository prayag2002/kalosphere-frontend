import { Link } from 'react-router-dom';
import { Sparkles, Shield, TrendingUp, Eye, ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import './Landing.css';

const features = [
  {
    icon: Sparkles,
    title: 'Quality-First Algorithm',
    desc: 'Your work gets visibility based on quality, not clickbait. Peer ratings, expert curation, and technical analysis drive discovery.',
    color: '#7c5cfc',
  },
  {
    icon: Shield,
    title: 'Privacy-First Design',
    desc: 'No AI company gets your training data. Your art stays yours. We check for AI-assist while protecting your privacy.',
    color: '#00d4aa',
  },
  {
    icon: TrendingUp,
    title: 'Learn & Grow',
    desc: 'Get meaningful feedback and quality insights. Improve your craft with actionable guidance, not popularity metrics.',
    color: '#f59e0b',
  },
  {
    icon: Eye,
    title: 'No Popularity Wars',
    desc: 'Scores are private, no follower counts on display. Just pure quality-driven discovery.',
    color: '#3b82f6',
  },
];

export default function Landing() {
  return (
    <div className="landing">
      {/* Nav */}
      <nav className="landing-nav">
        <div className="landing-nav-brand">
          <Sparkles size={24} />
          <span>Kalosphere</span>
        </div>
        <div className="landing-nav-links">
          <Link to="/login">
            <Button variant="ghost" size="sm">Log in</Button>
          </Link>
          <Link to="/register">
            <Button size="sm">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="landing-hero">
        <div className="landing-hero-glow" />
        <span className="landing-badge">✨ The future of creative platforms</span>
        <h1 className="landing-title">
          Where <span className="landing-gradient-text">Quality</span> Speaks Louder
        </h1>
        <p className="landing-subtitle">
          A next-gen social platform for artists and creators.
          Get discovered for the quality of your work — not for going viral.
        </p>
        <div className="landing-cta">
          <Link to="/register">
            <Button size="lg">
              Join Kalosphere <ArrowRight size={18} />
            </Button>
          </Link>
          <Link to="/login">
            <Button variant="secondary" size="lg">Sign In</Button>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="landing-features">
        <h2 className="landing-section-title">Built Different</h2>
        <p className="landing-section-sub">
          Every design decision puts creators and quality first.
        </p>
        <div className="landing-features-grid">
          {features.map((f) => (
            <Card key={f.title} className="landing-feature-card">
              <div className="landing-feature-icon" style={{ color: f.color, background: `${f.color}18` }}>
                <f.icon size={24} />
              </div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="landing-footer-brand">
          <Sparkles size={18} />
          <span>Kalosphere</span>
        </div>
        <p>Quality speaks louder. &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
