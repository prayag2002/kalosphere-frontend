import { Upload as UploadIcon, Image, Film, FileText, Sparkles } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import './Upload.css';

const categories = [
  'Photography', 'Digital Art', 'Traditional Art', 'Music', 'Writing', 'Film', 'Design', '3D Art',
];

export default function Upload() {
  return (
    <div className="upload">
      <h1 className="upload-title">Create Post</h1>

      <Card className="upload-dropzone">
        <div className="upload-dropzone-content">
          <div className="upload-dropzone-icon">
            <UploadIcon size={40} />
          </div>
          <h3>Drag & drop your work here</h3>
          <p>or click to browse files</p>
          <div className="upload-formats">
            <span><Image size={14} /> Images</span>
            <span><Film size={14} /> Video</span>
            <span><FileText size={14} /> Documents</span>
          </div>
          <Button variant="secondary" size="sm" disabled>
            Choose File
          </Button>
        </div>
      </Card>

      <Card className="upload-details">
        <Input
          label="Title"
          placeholder="Give your work a title..."
          disabled
        />

        <div className="input-group">
          <label className="input-label">Description</label>
          <textarea
            className="upload-textarea"
            placeholder="Tell the story behind your work..."
            rows={4}
            disabled
          />
        </div>

        <div className="input-group">
          <label className="input-label">Category</label>
          <div className="upload-categories">
            {categories.map((cat) => (
              <button key={cat} className="upload-category-chip" disabled>
                {cat}
              </button>
            ))}
          </div>
        </div>

        <Button disabled>
          <Sparkles size={16} /> Publish
        </Button>
      </Card>

      <Card className="upload-coming-soon">
        <Sparkles size={20} />
        <div>
          <strong>Content service coming soon</strong>
          <p>Upload functionality will be available once the content service is deployed.</p>
        </div>
      </Card>
    </div>
  );
}
