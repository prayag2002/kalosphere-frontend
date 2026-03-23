import { useState, type FormEvent } from 'react';
import { Calendar, MapPin, Link as LinkIcon, Edit3, Save, X } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import Avatar from '@/components/ui/Avatar';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import toast from 'react-hot-toast';
import './Profile.css';

export default function Profile() {
  const { user } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [displayName, setDisplayName] = useState(user?.username || '');
  const [bio, setBio] = useState('');
  const [location, setLocation] = useState('');
  const [website, setWebsite] = useState('');

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    // Will connect to profile service when available
    toast.success('Profile updated! (local only — profile service integration pending)');
    setIsEditing(false);
  };

  return (
    <div className="profile">
      {/* Cover */}
      <div className="profile-cover">
        <div className="profile-cover-gradient" />
      </div>

      {/* Header */}
      <div className="profile-header">
        <Avatar
          name={user?.username || '?'}
          size="xl"
          className="profile-avatar"
        />
        <div className="profile-header-info">
          {isEditing ? (
            <form className="profile-edit-form" onSubmit={handleSave}>
              <Input
                label="Display Name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
              />
              <div className="input-group">
                <label className="input-label" htmlFor="bio">Bio</label>
                <textarea
                  id="bio"
                  className="profile-bio-input"
                  placeholder="Tell us about yourself..."
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={3}
                />
              </div>
              <Input
                label="Location"
                placeholder="City, Country"
                icon={<MapPin size={16} />}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
              <Input
                label="Website"
                placeholder="https://yoursite.com"
                icon={<LinkIcon size={16} />}
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
              <div className="profile-edit-actions">
                <Button type="submit" size="sm"><Save size={16} /> Save</Button>
                <Button type="button" variant="ghost" size="sm" onClick={() => setIsEditing(false)}>
                  <X size={16} /> Cancel
                </Button>
              </div>
            </form>
          ) : (
            <>
              <h1 className="profile-name">{displayName || user?.username}</h1>
              <p className="profile-username">@{user?.username}</p>
              {bio && <p className="profile-bio">{bio}</p>}
              <div className="profile-meta">
                {location && (
                  <span><MapPin size={14} /> {location}</span>
                )}
                {website && (
                  <a href={website} target="_blank" rel="noopener noreferrer">
                    <LinkIcon size={14} /> {website}
                  </a>
                )}
                <span><Calendar size={14} /> Joined 2026</span>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setIsEditing(true)}
              >
                <Edit3 size={14} /> Edit Profile
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Content Tabs */}
      <div className="profile-tabs">
        <button className="profile-tab profile-tab-active">Posts</button>
        <button className="profile-tab">Saved</button>
        <button className="profile-tab">Collections</button>
      </div>

      {/* Empty state */}
      <Card className="profile-empty">
        <p>No posts yet. Start creating to build your portfolio!</p>
        <Button variant="secondary" size="sm" onClick={() => window.location.href = '/upload'}>
          Create Your First Post
        </Button>
      </Card>
    </div>
  );
}
