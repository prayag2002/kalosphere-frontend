import { Search, Sparkles } from 'lucide-react';
import Card from '@/components/ui/Card';
import './Explore.css';

const categories = [
  'Photography', 'Digital Art', 'Traditional Art', 'Music',
  'Writing', 'Film', 'Design', '3D Art', 'Animation',
];

const placeholderItems = Array.from({ length: 9 }, (_, i) => ({
  id: i + 1,
  title: `Artwork ${i + 1}`,
  author: `creator_${i + 1}`,
}));

export default function Explore() {
  return (
    <div className="explore">
      <div className="explore-header">
        <h1>Explore</h1>
        <p>Discover quality-first content from talented creators.</p>
      </div>

      <div className="explore-search">
        <Search size={18} className="explore-search-icon" />
        <input
          type="text"
          placeholder="Search by topic, creator, or medium..."
          className="explore-search-input"
          disabled
        />
      </div>

      <div className="explore-categories">
        {categories.map((cat) => (
          <button key={cat} className="explore-category-chip">
            {cat}
          </button>
        ))}
      </div>

      <div className="explore-grid">
        {placeholderItems.map((item) => (
          <Card key={item.id} className="explore-item" onClick={() => {}}>
            <div className="explore-item-preview">
              <Sparkles size={24} />
            </div>
            <div className="explore-item-info">
              <span className="explore-item-title">{item.title}</span>
              <span className="explore-item-author">@{item.author}</span>
            </div>
          </Card>
        ))}
      </div>

      <Card className="explore-coming-soon">
        <Sparkles size={20} />
        <div>
          <strong>Discovery powered by quality</strong>
          <p>The algorithm service will surface the best content across all categories.</p>
        </div>
      </Card>
    </div>
  );
}
