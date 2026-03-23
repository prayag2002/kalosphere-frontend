import { Sparkles, TrendingUp, Clock } from 'lucide-react';
import Card from '@/components/ui/Card';
import { useAuthStore } from '@/stores/authStore';
import './Home.css';

const placeholderPosts = [
  { id: 1, title: 'Sunset Over the Mountains', author: 'artisan_sky', category: 'Photography', timeAgo: '2h ago' },
  { id: 2, title: 'Digital Dreams — Abstract Series', author: 'pixel_crafter', category: 'Digital Art', timeAgo: '4h ago' },
  { id: 3, title: 'Street Music Session', author: 'urban_lens', category: 'Photography', timeAgo: '6h ago' },
  { id: 4, title: 'Watercolor Botanicals', author: 'flora_brush', category: 'Traditional Art', timeAgo: '8h ago' },
];

export default function Home() {
  const { user } = useAuthStore();

  return (
    <div className="home">
      <div className="home-welcome">
        <h1>
          Welcome{user?.username ? `, ${user.username}` : ''}
          <Sparkles size={24} className="home-welcome-icon" />
        </h1>
        <p>Discover quality content curated by the community.</p>
      </div>

      <div className="home-tabs">
        <button className="home-tab home-tab-active">
          <Sparkles size={16} /> For You
        </button>
        <button className="home-tab">
          <TrendingUp size={16} /> Rising
        </button>
        <button className="home-tab">
          <Clock size={16} /> Recent
        </button>
      </div>

      <div className="home-feed">
        {placeholderPosts.map((post) => (
          <Card key={post.id} className="home-post-card">
            <div className="home-post-placeholder">
              <Sparkles size={32} />
              <span>Content Preview</span>
            </div>
            <div className="home-post-info">
              <h3>{post.title}</h3>
              <div className="home-post-meta">
                <span className="home-post-author">@{post.author}</span>
                <span className="home-post-category">{post.category}</span>
                <span className="home-post-time">{post.timeAgo}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="home-coming-soon">
        <Sparkles size={20} />
        <div>
          <strong>Feed service coming soon</strong>
          <p>The quality-first algorithm will power personalized content discovery.</p>
        </div>
      </Card>
    </div>
  );
}
